import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-helpers";
import { updatePostSchema } from "@/lib/validations/post";

/**
 * GET /api/organizations/[slug]/posts/[id]
 * Récupère un post par son ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const { slug, id } = await params;

    // Récupérer l'organisation
    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    // Récupérer le post
    const post = await prisma.post.findUnique({
      where: {
        id,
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
        attachments: true,
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Post non trouvé" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("Erreur lors de la récupération du post:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * PUT /api/organizations/[slug]/posts/[id]
 * Met à jour un post
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug, id } = await params;

    // Récupérer l'organisation et vérifier les permissions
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

    // Récupérer le post existant
    const existingPost = await prisma.post.findUnique({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!existingPost) {
      return NextResponse.json({ error: "Post non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions
    // L'auteur peut éditer son propre post, ou EDITOR+ peut éditer tous les posts
    const isAuthor = existingPost.authorId === session.user.id;
    const hasEditorPermission = member && hasPermission(member.role, "EDITOR");

    if (!isAuthor && !hasEditorPermission) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Valider les données
    const body = await request.json();
    const validatedData = updatePostSchema.parse(body);

    // Construire les données de mise à jour
    const updateData: any = {};

    if (validatedData.title !== undefined) {
      updateData.title = validatedData.title;
    }

    if (validatedData.content !== undefined) {
      updateData.content = validatedData.content;
    }

    if (validatedData.status !== undefined) {
      updateData.status = validatedData.status;
      // Si on publie le post pour la première fois
      if (validatedData.status === "PUBLISHED" && !existingPost.publishedAt) {
        updateData.publishedAt = new Date();
      }
      // Si on dépublie le post
      if (validatedData.status === "DRAFT") {
        updateData.publishedAt = null;
      }
    }

    // Mettre à jour le post
    const post = await prisma.post.update({
      where: { id },
      data: updateData,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        attachments: true,
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Données invalides", details: error }, { status: 400 });
    }

    console.error("Erreur lors de la mise à jour du post:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * DELETE /api/organizations/[slug]/posts/[id]
 * Supprime un post
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug, id } = await params;

    // Récupérer l'organisation et vérifier les permissions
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

    // Récupérer le post existant
    const existingPost = await prisma.post.findUnique({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!existingPost) {
      return NextResponse.json({ error: "Post non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions
    // L'auteur peut supprimer son propre post, ou ADMIN+ peut supprimer tous les posts
    const isAuthor = existingPost.authorId === session.user.id;
    const hasAdminPermission = member && hasPermission(member.role, "ADMIN");

    if (!isAuthor && !hasAdminPermission) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Supprimer le post (les attachments seront supprimés en cascade)
    await prisma.post.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur lors de la suppression du post:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
