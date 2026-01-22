import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { hasPermission } from "@/lib/auth-helpers";
import { createPlaceSchema } from "@/lib/validations/place";
import slugify from "slugify";

/**
 * GET /api/organizations/[slug]/places
 * Récupère la liste des lieux d'une organisation
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const city = searchParams.get("city") || "";

    // Récupérer l'organisation
    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    // Construire les conditions de filtrage
    const where: any = {
      organizationId: organization.id,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { address: { contains: search, mode: "insensitive" } },
        { city: { contains: search, mode: "insensitive" } },
      ];
    }

    if (city) {
      where.city = { contains: city, mode: "insensitive" };
    }

    // Récupérer les lieux
    const [places, total] = await Promise.all([
      prisma.place.findMany({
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
              images: true,
            },
          },
        },
        orderBy: {
          name: "asc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.place.count({ where }),
    ]);

    return NextResponse.json({
      places,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des lieux:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des lieux" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/organizations/[slug]/places
 * Crée un nouveau lieu
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug } = await params;

    // Vérifier les permissions
    const canCreate = await hasPermission(session.user.id, slug, "EDITOR");
    if (!canCreate) {
      return NextResponse.json({ error: "Permissions insuffisantes" }, { status: 403 });
    }

    // Récupérer l'organisation
    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    // Valider les données
    const body = await request.json();
    const validatedData = createPlaceSchema.parse(body);

    // Générer un slug unique
    let placeSlug = slugify(validatedData.name, { lower: true, strict: true });
    let slugCounter = 1;

    while (true) {
      const existing = await prisma.place.findUnique({
        where: {
          organizationId_slug: {
            organizationId: organization.id,
            slug: placeSlug,
          },
        },
      });

      if (!existing) break;

      placeSlug = `${slugify(validatedData.name, { lower: true, strict: true })}-${slugCounter}`;
      slugCounter++;
    }

    // Créer le lieu
    const place = await prisma.place.create({
      data: {
        ...validatedData,
        slug: placeSlug,
        organizationId: organization.id,
        authorId: session.user.id,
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

    return NextResponse.json(place, { status: 201 });
  } catch (error: any) {
    console.error("Erreur lors de la création du lieu:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Erreur lors de la création du lieu" }, { status: 500 });
  }
}
