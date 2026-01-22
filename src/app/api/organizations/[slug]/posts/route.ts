import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-helpers";
import { createPostSchema } from "@/lib/validations/post";
import { slugify } from "@/lib/utils";

/**
 * GET /api/organizations/[slug]/posts
 * Liste les posts d'une organisation
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    // Récupérer l'organisation
    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    // Paramètres de pagination et filtres
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const categoryId = searchParams.get("categoryId");
    const published = searchParams.get("published");
    const search = searchParams.get("search");

    const skip = (page - 1) * limit;

    // Construire les filtres
    const where: any = {
      organizationId: organization.id,
    };

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (published !== null && published !== undefined) {
      where.status = published === "true" ? "PUBLISHED" : "DRAFT";
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    // Récupérer les posts
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
          _count: {
            select: {
              attachments: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: limit,
      }),
      prisma.post.count({ where }),
    ]);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des posts:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * POST /api/organizations/[slug]/posts
 * Crée un nouveau post
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug } = await params;

    // Récupérer l'organisation
    const organization = await prisma.organization.findUnique({
      where: { slug },
      include: {
        members: {
          where: {
            userId: session.user.id,
          },
        },
      },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    const member = organization.members[0];

    // Vérifier les permissions (EDITOR ou supérieur)
    if (!member || !hasPermission(member.role, "EDITOR")) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Valider les données
    const body = await request.json();
    const validatedData = createPostSchema.parse(body);

    // Générer un slug unique
    const baseSlug = slugify(validatedData.title);
    let finalSlug = baseSlug;
    let counter = 1;

    // Vérifier si le slug existe déjà
    while (
      await prisma.post.findFirst({
        where: {
          organizationId: organization.id,
          slug: finalSlug,
        },
      })
    ) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Créer le post
    const post = await prisma.post.create({
      data: {
        title: validatedData.title,
        slug: finalSlug,
        content: validatedData.content,
        status: validatedData.status,
        publishedAt: validatedData.status === "PUBLISHED" ? new Date() : null,
        authorId: session.user.id,
        organizationId: organization.id,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Données invalides", details: error }, { status: 400 });
    }

    console.error("Erreur lors de la création du post:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
