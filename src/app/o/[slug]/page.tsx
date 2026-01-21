import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Newspaper, MapPin, Bell, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface OrgDashboardProps {
  params: { slug: string };
}

export default async function OrgDashboard({ params }: OrgDashboardProps) {
  const organization = await prisma.organization.findUnique({
    where: { slug: params.slug },
  });

  if (!organization) return null;

  // Fetch recent content
  const [recentPosts, upcomingEvents, activeAlerts] = await Promise.all([
    prisma.post.findMany({
      where: {
        organizationId: organization.id,
        status: "PUBLISHED",
      },
      orderBy: { publishedAt: "desc" },
      take: 5,
      include: { author: true },
    }),
    prisma.event.findMany({
      where: {
        organizationId: organization.id,
        startDate: { gte: new Date() },
      },
      orderBy: { startDate: "asc" },
      take: 5,
    }),
    prisma.alert.findMany({
      where: {
        organizationId: organization.id,
        isActive: true,
      },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{organization.name}</h1>
        <p className="mt-2 text-muted-foreground">{organization.description}</p>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Alertes actives</h2>
          {activeAlerts.map((alert) => (
            <Card
              key={alert.id}
              className={
                alert.level === "CRITICAL"
                  ? "border-red-500 bg-red-50 dark:bg-red-950"
                  : alert.level === "URGENT"
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-950"
                    : "border-yellow-500 bg-yellow-50 dark:bg-yellow-950"
              }
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {alert.title}
                </CardTitle>
                <CardDescription>{alert.message}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Posts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Actualités récentes</CardTitle>
              <CardDescription>Dernières publications</CardDescription>
            </div>
            <Button size="sm" asChild>
              <Link href={`/o/${params.slug}/posts`}>
                <Newspaper className="mr-2 h-4 w-4" />
                Voir tout
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucune actualité</p>
            ) : (
              <ul className="space-y-3">
                {recentPosts.map((post) => (
                  <li key={post.id}>
                    <Link
                      href={`/o/${params.slug}/posts/${post.slug}`}
                      className="block hover:text-primary"
                    >
                      <p className="font-medium">{post.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(post.publishedAt!)} • {post.author.name}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Événements à venir</CardTitle>
              <CardDescription>Prochaines manifestations</CardDescription>
            </div>
            <Button size="sm" asChild>
              <Link href={`/o/${params.slug}/events`}>
                <Calendar className="mr-2 h-4 w-4" />
                Voir tout
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucun événement prévu</p>
            ) : (
              <ul className="space-y-3">
                {upcomingEvents.map((event) => (
                  <li key={event.id}>
                    <Link
                      href={`/o/${params.slug}/events/${event.slug}`}
                      className="block hover:text-primary"
                    >
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-muted-foreground">{formatDate(event.startDate)}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
