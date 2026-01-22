import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { hasPermission } from "@/lib/auth-helpers";
import { createAlertSchema } from "@/lib/validations/alert";

/**
 * GET /api/organizations/[slug]/alerts
 * Récupère la liste des alertes d'une organisation
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const activeOnly = searchParams.get("active") === "true";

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

    if (activeOnly) {
      where.isActive = true;
      where.OR = [{ expiresAt: null }, { expiresAt: { gte: new Date() } }];
    }

    // Récupérer les alertes
    const [alerts, total] = await Promise.all([
      prisma.alert.findMany({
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
        },
        orderBy: [
          { level: "desc" }, // CRITICAL > URGENT > WARNING > INFO
          { createdAt: "desc" },
        ],
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.alert.count({ where }),
    ]);

    return NextResponse.json({
      alerts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des alertes:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des alertes" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/organizations/[slug]/alerts
 * Crée une nouvelle alerte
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

    // Vérifier les permissions (EDITOR+ pour créer des alertes)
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
    const validatedData = createAlertSchema.parse(body);

    // Créer l'alerte
    const alert = await prisma.alert.create({
      data: {
        ...validatedData,
        expiresAt: validatedData.expiresAt ? new Date(validatedData.expiresAt) : null,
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

    return NextResponse.json(alert, { status: 201 });
  } catch (error: any) {
    console.error("Erreur lors de la création de l'alerte:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Erreur lors de la création de l'alerte" }, { status: 500 });
  }
}
