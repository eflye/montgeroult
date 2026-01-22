import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { AnalyticsDashboard } from "./analytics-dashboard";

interface AnalyticsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function AnalyticsPage({ params }: AnalyticsPageProps) {
  const session = await auth();
  const { slug } = await params;

  if (!session?.user?.id) {
    notFound();
  }

  const organization = await prisma.organization.findUnique({
    where: { slug },
  });

  if (!organization) {
    notFound();
  }

  // Check if user is admin or owner
  const member = await prisma.member.findFirst({
    where: {
      userId: session.user.id,
      organizationId: organization.id,
      role: { in: ["ADMIN", "OWNER"] },
    },
  });

  if (!member) {
    notFound();
  }

  // Get overview stats
  const [postsCount, eventsCount, placesCount, membersCount] = await Promise.all([
    prisma.post.count({
      where: { organizationId: organization.id },
    }),
    organization.enableEvents
      ? prisma.event.count({ where: { organizationId: organization.id } })
      : 0,
    organization.enablePlaces
      ? prisma.place.count({ where: { organizationId: organization.id } })
      : 0,
    prisma.member.count({
      where: { organizationId: organization.id },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="mt-2 text-muted-foreground">
          Statistiques et métriques de votre organisation
        </p>
      </div>

      <AnalyticsDashboard
        organizationSlug={slug}
        stats={{
          posts: postsCount,
          events: eventsCount,
          places: placesCount,
          members: membersCount,
        }}
      />
    </div>
  );
}
