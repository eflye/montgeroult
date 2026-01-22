import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

/**
 * GET /api/organizations/[slug]/stats
 * Récupère les statistiques publiques d'une organisation
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return NextResponse.json({ error: "Organisation non trouvée" }, { status: 404 });
    }

    // Compter les contenus publics
    const [posts, events, places, alerts] = await Promise.all([
      prisma.post.count({
        where: {
          organizationId: organization.id,
          status: "PUBLISHED",
        },
      }),
      prisma.event.count({
        where: {
          organizationId: organization.id,
        },
      }),
      prisma.place.count({
        where: {
          organizationId: organization.id,
        },
      }),
      prisma.alert.count({
        where: {
          organizationId: organization.id,
          isActive: true,
        },
      }),
    ]);

    return NextResponse.json({
      posts,
      events,
      places,
      alerts,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des statistiques:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des statistiques" },
      { status: 500 }
    );
  }
}
