import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug } = await params;

    // Vérifier que l'utilisateur est membre de l'organisation
    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
      include: {
        organization: true,
      },
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Récupérer les compteurs en parallèle
    const [postsCount, eventsCount, placesCount, alertsCount, categoriesCount] = await Promise.all([
      prisma.post.count({
        where: {
          organizationId: member.organizationId,
          status: "PUBLISHED",
        },
      }),
      member.organization.enableEvents
        ? prisma.event.count({
            where: {
              organizationId: member.organizationId,
              endDate: {
                gte: new Date(),
              },
            },
          })
        : 0,
      member.organization.enablePlaces
        ? prisma.place.count({
            where: {
              organizationId: member.organizationId,
            },
          })
        : 0,
      member.organization.enableAlerts
        ? prisma.alert.count({
            where: {
              organizationId: member.organizationId,
              isActive: true,
              OR: [{ expiresAt: null }, { expiresAt: { gte: new Date() } }],
            },
          })
        : 0,
      prisma.category.count({
        where: {
          organizationId: member.organizationId,
        },
      }),
    ]);

    return NextResponse.json({
      posts: postsCount,
      events: eventsCount,
      places: placesCount,
      alerts: alertsCount,
      categories: categoriesCount,
    });
  } catch (error) {
    console.error("Error fetching nav counts:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
