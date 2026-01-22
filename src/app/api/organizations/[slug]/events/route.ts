import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-helpers";
import { createEventSchema } from "@/lib/validations/event";
import slugify from "slugify";

/**
 * GET /api/organizations/[slug]/events
 * Récupère la liste des événements d'une organisation
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const upcoming = searchParams.get("upcoming") === "true"; // Filtrer les événements à venir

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
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
      ];
    }

    if (upcoming) {
      where.startDate = {
        gte: new Date(),
      };
    }

    // Récupérer les événements
    const [events, total] = await Promise.all([
      prisma.event.findMany({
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
          startDate: "asc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.event.count({ where }),
    ]);

    return NextResponse.json({
      events,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des événements:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/**
 * POST /api/organizations/[slug]/events
 * Crée un nouvel événement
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

    if (!member || !hasPermission(member.role, "EDITOR")) {
      return NextResponse.json({ error: "Permission insuffisante" }, { status: 403 });
    }

    // Valider les données
    const body = await request.json();
    const validatedData = createEventSchema.parse(body);

    // Générer un slug unique
    let eventSlug = slugify(validatedData.title, { lower: true, strict: true });
    let slugSuffix = 0;

    while (true) {
      const testSlug = slugSuffix > 0 ? `${eventSlug}-${slugSuffix}` : eventSlug;
      const existing = await prisma.event.findUnique({
        where: {
          organizationId_slug: {
            organizationId: organization.id,
            slug: testSlug,
          },
        },
      });

      if (!existing) {
        eventSlug = testSlug;
        break;
      }
      slugSuffix++;
    }

    // Créer l'événement
    const event = await prisma.event.create({
      data: {
        title: validatedData.title,
        slug: eventSlug,
        description: validatedData.description,
        startDate: new Date(validatedData.startDate),
        endDate: validatedData.endDate ? new Date(validatedData.endDate) : null,
        allDay: validatedData.allDay ?? false,
        location: validatedData.location,
        address: validatedData.address,
        lat: validatedData.lat,
        lng: validatedData.lng,
        featuredImage: validatedData.featuredImage,
        maxAttendees: validatedData.maxAttendees,
        requiresRSVP: validatedData.requiresRSVP ?? false,
        rsvpDeadline: validatedData.rsvpDeadline ? new Date(validatedData.rsvpDeadline) : null,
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
        attachments: true,
      },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Données invalides", details: error }, { status: 400 });
    }

    console.error("Erreur lors de la création de l'événement:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
