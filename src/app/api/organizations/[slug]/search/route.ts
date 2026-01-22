import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const session = await auth();
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";

    if (query.length < 2) {
      return NextResponse.json({
        posts: [],
        events: [],
        places: [],
        alerts: [],
      });
    }

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return new NextResponse("Organization not found", { status: 404 });
    }

    // Check if user is member or if public view is allowed
    let isMember = false;
    if (session?.user?.id) {
      const member = await prisma.member.findFirst({
        where: {
          userId: session.user.id,
          organizationId: organization.id,
        },
      });
      isMember = !!member;
    }

    const searchConditions = {
      organizationId: organization.id,
      OR: [
        { title: { contains: query, mode: "insensitive" as const } },
        { description: { contains: query, mode: "insensitive" as const } },
        { content: { contains: query, mode: "insensitive" as const } },
      ],
    };

    const [posts, events, places, alerts] = await Promise.all([
      // Posts
      prisma.post.findMany({
        where: {
          ...searchConditions,
          status: isMember ? undefined : "PUBLISHED",
        },
        select: {
          id: true,
          title: true,
          excerpt: true,
          slug: true,
          status: true,
          publishedAt: true,
          createdAt: true,
        },
        take: 10,
        orderBy: { createdAt: "desc" },
      }),

      // Events
      organization.enableEvents
        ? prisma.event.findMany({
            where: searchConditions,
            select: {
              id: true,
              title: true,
              description: true,
              slug: true,
              startDate: true,
              endDate: true,
              location: true,
            },
            take: 10,
            orderBy: { startDate: "desc" },
          })
        : [],

      // Places
      organization.enablePlaces
        ? prisma.place.findMany({
            where: {
              organizationId: organization.id,
              OR: [
                { name: { contains: query, mode: "insensitive" as const } },
                { description: { contains: query, mode: "insensitive" as const } },
                { city: { contains: query, mode: "insensitive" as const } },
              ],
            },
            select: {
              id: true,
              name: true,
              description: true,
              slug: true,
              city: true,
              address: true,
            },
            take: 10,
            orderBy: { name: "asc" },
          })
        : [],

      // Alerts
      organization.enableAlerts && isMember
        ? prisma.alert.findMany({
            where: {
              organizationId: organization.id,
              OR: [
                { title: { contains: query, mode: "insensitive" as const } },
                { message: { contains: query, mode: "insensitive" as const } },
              ],
              isActive: true,
            },
            select: {
              id: true,
              title: true,
              message: true,
              level: true,
              expiresAt: true,
            },
            take: 10,
            orderBy: { createdAt: "desc" },
          })
        : [],
    ]);

    return NextResponse.json({
      posts,
      events,
      places,
      alerts,
      total: posts.length + events.length + places.length + alerts.length,
    });
  } catch (error) {
    console.error("Error searching:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
