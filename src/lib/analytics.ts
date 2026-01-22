import { prisma } from "@/lib/prisma";

export async function trackView(params: {
  contentType: "POST" | "EVENT" | "PLACE" | "ALERT";
  contentId: string;
  organizationId: string;
  userId?: string;
  ipAddress?: string;
  userAgent?: string;
}) {
  try {
    await prisma.viewHistory.create({
      data: params,
    });
  } catch (error) {
    console.error("Error tracking view:", error);
  }
}

export async function incrementViewCount(
  contentType: "POST" | "EVENT" | "PLACE" | "ALERT",
  contentId: string
) {
  try {
    if (contentType === "POST") {
      await prisma.post.update({
        where: { id: contentId },
        data: { views: { increment: 1 } },
      });
    }
    // Can extend for other content types if they have a views field
  } catch (error) {
    console.error("Error incrementing view count:", error);
  }
}

export async function getAnalytics(organizationId: string, days: number = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const viewsData = await prisma.viewHistory.groupBy({
    by: ["contentType"],
    where: {
      organizationId,
      viewedAt: { gte: startDate },
    },
    _count: {
      id: true,
    },
  });

  const viewsByDay = await prisma.$queryRaw<{ date: Date; count: bigint }[]>`
    SELECT DATE(viewed_at) as date, COUNT(*)::bigint as count
    FROM "ViewHistory"
    WHERE organization_id = ${organizationId}
      AND viewed_at >= ${startDate}
    GROUP BY DATE(viewed_at)
    ORDER BY date ASC
  `;

  const topPosts = await prisma.post.findMany({
    where: {
      organizationId,
      status: "PUBLISHED",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      views: true,
    },
    orderBy: { views: "desc" },
    take: 10,
  });

  const totalViews = await prisma.viewHistory.count({
    where: {
      organizationId,
      viewedAt: { gte: startDate },
    },
  });

  return {
    totalViews,
    viewsByContentType: viewsData,
    viewsByDay: viewsByDay.map((item) => ({
      date: item.date,
      count: Number(item.count),
    })),
    topPosts,
  };
}
