import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Newspaper,
  MapPin,
  Bell,
  Plus,
  FileText,
  AlertCircle,
  TrendingUp,
  Users,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { auth } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";

interface OrgDashboardProps {
  params: Promise<{ slug: string }>;
}

export default async function OrgDashboard({ params }: OrgDashboardProps) {
  const { slug } = await params;
  const session = await auth();

  const organization = await prisma.organization.findUnique({
    where: { slug },
  });

  if (!organization) return null;

  // Get user's member record
  const member = session?.user?.id
    ? await prisma.member.findFirst({
        where: {
          userId: session.user.id,
          organizationId: organization.id,
        },
      })
    : null;

  const canEdit = member && ["OWNER", "ADMIN", "EDITOR"].includes(member.role);
  const canManage = member && ["OWNER", "ADMIN"].includes(member.role);

  // Fetch recent content and stats
  const [recentPosts, upcomingEvents, activeAlerts, stats, places, membersCount] =
    await Promise.all([
      prisma.post.findMany({
        where: {
          organizationId: organization.id,
          status: "PUBLISHED",
        },
        orderBy: { publishedAt: "desc" },
        take: 5,
        include: { author: true },
      }),
      organization.enableEvents
        ? prisma.event.findMany({
            where: {
              organizationId: organization.id,
              startDate: { gte: new Date() },
            },
            orderBy: { startDate: "asc" },
            take: 5,
          })
        : [],
      organization.enableAlerts
        ? prisma.alert.findMany({
            where: {
              organizationId: organization.id,
              isActive: true,
              OR: [{ expiresAt: null }, { expiresAt: { gte: new Date() } }],
            },
            orderBy: { level: "desc" },
            take: 3,
          })
        : [],
      Promise.all([
        prisma.post.count({ where: { organizationId: organization.id, status: "PUBLISHED" } }),
        organization.enableEvents
          ? prisma.event.count({ where: { organizationId: organization.id } })
          : 0,
        organization.enablePlaces
          ? prisma.place.count({ where: { organizationId: organization.id } })
          : 0,
        organization.enableAlerts
          ? prisma.alert.count({ where: { organizationId: organization.id, isActive: true } })
          : 0,
      ]),
      organization.enablePlaces
        ? prisma.place.findMany({
            where: { organizationId: organization.id },
            orderBy: { createdAt: "desc" },
            take: 5,
          })
        : [],
      prisma.member.count({ where: { organizationId: organization.id } }),
    ]);

  const [postsCount, eventsCount, placesCount, alertsCount] = stats;
  const primaryColor = organization.primaryColor || "#3b82f6";

  const levelColors = {
    INFO: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    WARNING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    URGENT: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    CRITICAL: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden rounded-xl shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${organization.secondaryColor || "#8b5cf6"} 100%)`,
        }}
      >
        <div className="p-8 text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            {organization.logo && (
              <img
                src={organization.logo}
                alt={organization.name}
                className="h-20 w-20 rounded-lg bg-white/10 object-contain p-3 backdrop-blur"
              />
            )}
            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-bold md:text-4xl">{organization.name}</h1>
              {organization.description && (
                <p className="text-lg opacity-90">{organization.description}</p>
              )}
            </div>
            {canEdit && (
              <div className="flex gap-2">
                <Button asChild variant="secondary">
                  <Link href={`/o/${slug}/posts/new`}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nouvelle actualité
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-3">
          {activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-lg border-l-4 p-4 ${
                alert.level === "CRITICAL"
                  ? "border-red-500 bg-red-50 dark:bg-red-950"
                  : alert.level === "URGENT"
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-950"
                    : alert.level === "WARNING"
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-950"
                      : "border-blue-500 bg-blue-50 dark:bg-blue-950"
              }`}
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{alert.title}</h3>
                    <Badge className={levelColors[alert.level]}>{alert.level}</Badge>
                  </div>
                  <p className="mt-1 text-sm">{alert.message}</p>
                  {alert.expiresAt && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Expire le {formatDate(alert.expiresAt)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Link href={`/o/${slug}/posts`}>
          <Card className="cursor-pointer transition-shadow hover:shadow-lg">
            <CardContent className="pt-6 text-center">
              <div className="mb-3 inline-block rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                <FileText className="h-6 w-6 text-blue-600 dark:text-blue-300" />
              </div>
              <div className="text-3xl font-bold">{postsCount}</div>
              <p className="text-sm text-muted-foreground">Actualités</p>
            </CardContent>
          </Card>
        </Link>

        {organization.enableEvents && (
          <Link href={`/o/${slug}/events`}>
            <Card className="cursor-pointer transition-shadow hover:shadow-lg">
              <CardContent className="pt-6 text-center">
                <div className="mb-3 inline-block rounded-lg bg-purple-100 p-3 dark:bg-purple-900">
                  <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-300" />
                </div>
                <div className="text-3xl font-bold">{eventsCount}</div>
                <p className="text-sm text-muted-foreground">Événements</p>
              </CardContent>
            </Card>
          </Link>
        )}

        {organization.enablePlaces && (
          <Link href={`/o/${slug}/places`}>
            <Card className="cursor-pointer transition-shadow hover:shadow-lg">
              <CardContent className="pt-6 text-center">
                <div className="mb-3 inline-block rounded-lg bg-green-100 p-3 dark:bg-green-900">
                  <MapPin className="h-6 w-6 text-green-600 dark:text-green-300" />
                </div>
                <div className="text-3xl font-bold">{placesCount}</div>
                <p className="text-sm text-muted-foreground">Annuaire</p>
              </CardContent>
            </Card>
          </Link>
        )}

        <Card className="transition-shadow hover:shadow-lg">
          <CardContent className="pt-6 text-center">
            <div className="mb-3 inline-block rounded-lg bg-orange-100 p-3 dark:bg-orange-900">
              <Users className="h-6 w-6 text-orange-600 dark:text-orange-300" />
            </div>
            <div className="text-3xl font-bold">{membersCount}</div>
            <p className="text-sm text-muted-foreground">Membres</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions for Admins */}
      {canManage && (
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Accès rapide aux fonctionnalités d'administration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
                <Link href={`/o/${slug}/categories`}>
                  <FileText className="h-5 w-5" />
                  <span className="text-sm">Catégories</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
                <Link href={`/o/${slug}/members`}>
                  <Users className="h-5 w-5" />
                  <span className="text-sm">Membres</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
                <Link href={`/o/${slug}/analytics`}>
                  <TrendingUp className="h-5 w-5" />
                  <span className="text-sm">Analytics</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
                <Link href={`/o/${slug}/map`}>
                  <MapPin className="h-5 w-5" />
                  <span className="text-sm">Carte</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Posts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Newspaper className="h-5 w-5" />
                Actualités récentes
              </CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link href={`/o/${slug}/posts`}>Voir tout</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {recentPosts.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Newspaper className="mx-auto mb-2 h-12 w-12 opacity-50" />
                <p>Aucune actualité publiée</p>
                {canEdit && (
                  <Button asChild variant="outline" size="sm" className="mt-3">
                    <Link href={`/o/${slug}/posts/new`}>
                      <Plus className="mr-2 h-4 w-4" />
                      Créer une actualité
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/o/${slug}/posts/${post.slug}`}
                    className="block rounded-lg p-3 transition-colors hover:bg-muted"
                  >
                    <h3 className="line-clamp-1 font-medium">{post.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {post.publishedAt ? formatDate(post.publishedAt) : "Brouillon"}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        {organization.enableEvents && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Événements à venir
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/o/${slug}/events`}>Voir tout</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {upcomingEvents.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  <Calendar className="mx-auto mb-2 h-12 w-12 opacity-50" />
                  <p>Aucun événement à venir</p>
                  {canEdit && (
                    <Button asChild variant="outline" size="sm" className="mt-3">
                      <Link href={`/o/${slug}/events/new`}>
                        <Plus className="mr-2 h-4 w-4" />
                        Créer un événement
                      </Link>
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <Link
                      key={event.id}
                      href={`/o/${slug}/events/${event.slug}`}
                      className="block rounded-lg p-3 transition-colors hover:bg-muted"
                    >
                      <h3 className="line-clamp-1 font-medium">{event.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(event.startDate)}
                        {event.location && ` • ${event.location}`}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Recent Places */}
        {organization.enablePlaces && places.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Annuaire
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/o/${slug}/places`}>Voir tout</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {places.map((place) => (
                  <Link
                    key={place.id}
                    href={`/o/${slug}/places/${place.slug}`}
                    className="block rounded-lg p-3 transition-colors hover:bg-muted"
                  >
                    <h3 className="line-clamp-1 font-medium">{place.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{place.city}</p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
