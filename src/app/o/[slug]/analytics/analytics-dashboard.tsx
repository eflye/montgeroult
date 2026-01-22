"use client";

import { useState } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, FileText, Calendar, MapPin, Users, TrendingUp, Loader2 } from "lucide-react";
import Link from "next/link";

interface AnalyticsDashboardProps {
  organizationSlug: string;
  stats: {
    posts: number;
    events: number;
    places: number;
    members: number;
  };
}

export function AnalyticsDashboard({ organizationSlug, stats }: AnalyticsDashboardProps) {
  const [days, setDays] = useState(30);
  const { data: analytics, isLoading } = useAnalytics(organizationSlug, days);

  const contentTypeLabels: Record<string, string> = {
    POST: "Actualités",
    EVENT: "Événements",
    PLACE: "Annuaire",
    ALERT: "Alertes",
  };

  const contentTypeIcons: Record<string, any> = {
    POST: FileText,
    EVENT: Calendar,
    PLACE: MapPin,
    ALERT: Eye,
  };

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="flex justify-end">
        <Select value={days.toString()} onValueChange={(value) => setDays(parseInt(value))}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">7 derniers jours</SelectItem>
            <SelectItem value="30">30 derniers jours</SelectItem>
            <SelectItem value="90">90 derniers jours</SelectItem>
            <SelectItem value="365">1 an</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
              <FileText className="h-6 w-6 text-blue-600 dark:text-blue-300" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Actualités</p>
              <p className="text-2xl font-bold">{stats.posts}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900">
              <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-300" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Événements</p>
              <p className="text-2xl font-bold">{stats.events}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900">
              <MapPin className="h-6 w-6 text-green-600 dark:text-green-300" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Annuaire</p>
              <p className="text-2xl font-bold">{stats.places}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-orange-100 p-3 dark:bg-orange-900">
              <Users className="h-6 w-6 text-orange-600 dark:text-orange-300" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Membres</p>
              <p className="text-2xl font-bold">{stats.members}</p>
            </div>
          </div>
        </Card>
      </div>

      {isLoading ? (
        <Card className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </Card>
      ) : analytics ? (
        <>
          {/* Total Views */}
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900">
                <Eye className="h-6 w-6 text-blue-600 dark:text-blue-300" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Vues totales</p>
                <p className="text-3xl font-bold">{analytics.totalViews}</p>
              </div>
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </Card>

          {/* Views by Content Type */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {analytics.viewsByContentType.map((item) => {
              const Icon = contentTypeIcons[item.contentType] || Eye;
              return (
                <Card key={item.contentType} className="p-6">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {contentTypeLabels[item.contentType]}
                      </p>
                      <p className="text-2xl font-bold">{item._count.id}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Daily Views Chart */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Vues par jour</h3>
            <div className="space-y-2">
              {analytics.viewsByDay.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Aucune donnée pour cette période
                </p>
              ) : (
                <div className="space-y-1">
                  {analytics.viewsByDay.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 text-sm">
                      <div className="w-24 text-muted-foreground">
                        {new Date(item.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                        })}
                      </div>
                      <div className="h-6 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{
                            width: `${Math.min(
                              (item.count / Math.max(...analytics.viewsByDay.map((d) => d.count))) *
                                100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                      <div className="w-12 text-right font-medium">{item.count}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Top Posts */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Actualités les plus vues</h3>
            <div className="space-y-3">
              {analytics.topPosts.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  Aucune actualité publiée
                </p>
              ) : (
                analytics.topPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/o/${organizationSlug}/posts/${post.slug}`}
                    className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-muted"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <FileText className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                      <span className="truncate font-medium">{post.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span className="font-medium">{post.views}</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </Card>
        </>
      ) : null}
    </div>
  );
}
