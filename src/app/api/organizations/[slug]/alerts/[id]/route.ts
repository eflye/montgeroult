import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { hasPermission } from "@/lib/auth-helpers";
import { updateAlertSchema } from "@/lib/validations/alert";

/**
 * GET /api/organizations/[slug]/alerts/[id]
 * Récupère une alerte par son ID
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

    const alert = await prisma.alert.findFirst({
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
      },
    });

    if (!alert) {
      return NextResponse.json({ error: "Alerte non trouvée" }, { status: 404 });
    }

    return NextResponse.json(alert);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'alerte:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération de l'alerte" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/organizations/[slug]/alerts/[id]
 * Met à jour une alerte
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

    const alert = await prisma.alert.findFirst({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!alert) {
      return NextResponse.json({ error: "Alerte non trouvée" }, { status: 404 });
    }

    // Vérifier les permissions (auteur ou EDITOR+)
    const isAuthor = alert.authorId === session.user.id;
    const canEdit = await hasPermission(session.user.id, slug, "EDITOR");

    if (!isAuthor && !canEdit) {
      return NextResponse.json({ error: "Permissions insuffisantes" }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = updateAlertSchema.parse(body);

    const updatedAlert = await prisma.alert.update({
      where: { id },
      data: {
        ...validatedData,
        expiresAt:
          validatedData.expiresAt !== undefined
            ? validatedData.expiresAt
              ? new Date(validatedData.expiresAt)
              : null
            : undefined,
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

    return NextResponse.json(updatedAlert);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour de l'alerte:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de l'alerte" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/organizations/[slug]/alerts/[id]
 * Supprime une alerte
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

    const alert = await prisma.alert.findFirst({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!alert) {
      return NextResponse.json({ error: "Alerte non trouvée" }, { status: 404 });
    }

    // Vérifier les permissions (ADMIN+ pour supprimer)
    const canDelete = await hasPermission(session.user.id, slug, "ADMIN");

    if (!canDelete) {
      return NextResponse.json({ error: "Permissions insuffisantes" }, { status: 403 });
    }

    await prisma.alert.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'alerte:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression de l'alerte" },
      { status: 500 }
    );
  }
}
