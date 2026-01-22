import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-helpers";
import { updateEventSchema } from "@/lib/validations/event";

/**
 * GET /api/organizations/[slug]/events/[id]
 * Récupère un événement par son ID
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

    // Récupérer l'événement
    const event = await prisma.event.findUnique({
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

    if (!event) {
      return NextResponse.json({ error: "Événement non trouvé" }, { status: 404 });
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'événement:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * PUT /api/organizations/[slug]/events/[id]
 * Met à jour un événement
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

    // Récupérer l'événement existant
    const existingEvent = await prisma.event.findUnique({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!existingEvent) {
      return NextResponse.json({ error: "Événement non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions
    // L'auteur peut éditer son propre événement, ou EDITOR+ peut éditer tous les événements
    const isAuthor = existingEvent.authorId === session.user.id;
    const hasEditorPermission = member && hasPermission(member.role, "EDITOR");

    if (!isAuthor && !hasEditorPermission) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Valider les données
    const body = await request.json();
    const validatedData = updateEventSchema.parse(body);

    // Construire les données de mise à jour
    const updateData: any = {};

    if (validatedData.title !== undefined) updateData.title = validatedData.title;
    if (validatedData.description !== undefined) updateData.description = validatedData.description;
    if (validatedData.startDate !== undefined)
      updateData.startDate = new Date(validatedData.startDate);
    if (validatedData.endDate !== undefined) {
      updateData.endDate = validatedData.endDate ? new Date(validatedData.endDate) : null;
    }
    if (validatedData.allDay !== undefined) updateData.allDay = validatedData.allDay;
    if (validatedData.location !== undefined) updateData.location = validatedData.location;
    if (validatedData.address !== undefined) updateData.address = validatedData.address;
    if (validatedData.lat !== undefined) updateData.lat = validatedData.lat;
    if (validatedData.lng !== undefined) updateData.lng = validatedData.lng;
    if (validatedData.featuredImage !== undefined)
      updateData.featuredImage = validatedData.featuredImage;
    if (validatedData.maxAttendees !== undefined)
      updateData.maxAttendees = validatedData.maxAttendees;
    if (validatedData.requiresRSVP !== undefined)
      updateData.requiresRSVP = validatedData.requiresRSVP;
    if (validatedData.rsvpDeadline !== undefined) {
      updateData.rsvpDeadline = validatedData.rsvpDeadline
        ? new Date(validatedData.rsvpDeadline)
        : null;
    }

    // Mettre à jour l'événement
    const event = await prisma.event.update({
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

    return NextResponse.json(event);
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Données invalides", details: error }, { status: 400 });
    }

    console.error("Erreur lors de la mise à jour de l'événement:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * DELETE /api/organizations/[slug]/events/[id]
 * Supprime un événement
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

    // Récupérer l'événement existant
    const existingEvent = await prisma.event.findUnique({
      where: {
        id,
        organizationId: organization.id,
      },
    });

    if (!existingEvent) {
      return NextResponse.json({ error: "Événement non trouvé" }, { status: 404 });
    }

    // Vérifier les permissions
    // Seuls les ADMIN+ peuvent supprimer
    if (!member || !hasPermission(member.role, "ADMIN")) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Supprimer l'événement
    await prisma.event.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'événement:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
