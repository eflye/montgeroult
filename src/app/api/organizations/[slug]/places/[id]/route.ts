import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { hasPermission } from "@/lib/auth-helpers";
import { updatePlaceSchema } from "@/lib/validations/place";

/**
 * GET /api/organizations/[slug]/places/[id]
 * Récupère un lieu par son ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const { slug, id } = await params;

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    const place = await prisma.place.findFirst({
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
        _count: {
          select: {
            images: true,
          },
        },
      },
    });

    if (!place) {
      return NextResponse.json({ error: "Lieu non trouvé" }, { status: 404 });
    }

    return NextResponse.json(place);
  } catch (error) {
    console.error("Erreur lors de la récupération du lieu:", error);
    return NextResponse.json({ error: "Erreur lors de la récupération du lieu" }, { status: 500 });
  }
}

/**
 * PUT /api/organizations/[slug]/places/[id]
 * Met à jour un lieu
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug, id } = await params;

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    const place = await prisma.place.findFirst({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!place) {
      return NextResponse.json({ error: "Lieu non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions (auteur ou EDITOR+)
    const isAuthor = place.authorId === session.user.id;
    const canEdit = await hasPermission(session.user.id, slug, "EDITOR");

    if (!isAuthor && !canEdit) {
      return NextResponse.json({ error: "Permissions insuffisantes" }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = updatePlaceSchema.parse(body);

    const updatedPlace = await prisma.place.update({
      where: { id },
      data: validatedData,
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

    return NextResponse.json(updatedPlace);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour du lieu:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Erreur lors de la mise à jour du lieu" }, { status: 500 });
  }
}

/**
 * DELETE /api/organizations/[slug]/places/[id]
 * Supprime un lieu
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { slug, id } = await params;

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    const place = await prisma.place.findFirst({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!place) {
      return NextResponse.json({ error: "Lieu non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions (ADMIN+ pour supprimer)
    const canDelete = await hasPermission(session.user.id, slug, "ADMIN");

    if (!canDelete) {
      return NextResponse.json({ error: "Permissions insuffisantes" }, { status: 403 });
    }

    await prisma.place.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur lors de la suppression du lieu:", error);
    return NextResponse.json({ error: "Erreur lors de la suppression du lieu" }, { status: 500 });
  }
}
