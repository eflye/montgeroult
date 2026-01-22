"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Organization, Role } from "@prisma/client";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Newspaper,
  Calendar,
  MapPin,
  Bell,
  Users,
  Settings,
  Plus,
  Map,
  FolderKanban,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavCounts } from "@/hooks/use-nav-counts";
import { Badge } from "@/components/ui/badge";

interface OrgSidebarProps {
  organization: Organization;
  userRole: Role;
}

export function OrgSidebar({ organization, userRole }: OrgSidebarProps) {
  const pathname = usePathname();
  const baseUrl = `/o/${organization.slug}`;
  const { data: counts } = useNavCounts(organization.slug);

  const canEdit = ["OWNER", "ADMIN", "EDITOR"].includes(userRole);
  const canManage = ["OWNER", "ADMIN"].includes(userRole);

  const navItems = [
    {
      href: baseUrl,
      label: "Tableau de bord",
      icon: LayoutDashboard,
      show: true,
      createHref: null,
      count: null,
    },
    {
      href: `${baseUrl}/posts`,
      label: "Actualités",
      icon: Newspaper,
      show: true,
      createHref: canEdit ? `${baseUrl}/posts/new` : null,
      count: counts?.posts,
    },
    {
      href: `${baseUrl}/events`,
      label: "Événements",
      icon: Calendar,
      show: organization.enableEvents,
      createHref: canEdit ? `${baseUrl}/events/new` : null,
      count: counts?.events,
    },
    {
      href: `${baseUrl}/places`,
      label: "Annuaire",
      icon: MapPin,
      show: organization.enablePlaces,
      createHref: canEdit ? `${baseUrl}/places/new` : null,
      count: counts?.places,
    },
    {
      href: `${baseUrl}/alerts`,
      label: "Alertes",
      icon: Bell,
      show: organization.enableAlerts,
      createHref: canEdit ? `${baseUrl}/alerts/new` : null,
      count: counts?.alerts,
    },
    {
      href: `${baseUrl}/map`,
      label: "Carte",
      icon: Map,
      show: organization.enableEvents || organization.enablePlaces,
      createHref: null,
      count: null,
    },
    {
      href: `${baseUrl}/categories`,
      label: "Catégories",
      icon: FolderKanban,
      show: canManage,
      createHref: canManage ? `${baseUrl}/categories/new` : null,
      count: counts?.categories,
    },
    {
      href: `${baseUrl}/members`,
      label: "Membres",
      icon: Users,
      show: canManage,
      createHref: null,
      count: null,
    },
    {
      href: `${baseUrl}/analytics`,
      label: "Analytics",
      icon: BarChart3,
      show: canManage,
      createHref: null,
      count: null,
    },
    {
      href: `${baseUrl}/settings`,
      label: "Paramètres",
      icon: Settings,
      show: canManage,
      createHref: null,
      count: null,
    },
  ];

  return (
    <aside className="hidden w-64 border-r bg-muted/10 lg:block">
      <nav className="space-y-1 p-4">
        {navItems
          .filter((item) => item.show)
          .map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");

            return (
              <div key={item.href} className="group">
                <div className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex flex-1 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="flex-1">{item.label}</span>
                    {item.count !== null && item.count !== undefined && item.count > 0 && (
                      <Badge
                        variant={isActive ? "secondary" : "outline"}
                        className="ml-auto h-5 min-w-[1.25rem] px-1"
                      >
                        {item.count}
                      </Badge>
                    )}
                  </Link>
                  {item.createHref && (
                    <Link
                      href={item.createHref}
                      className={cn(
                        "rounded-lg p-2 opacity-0 transition-opacity group-hover:opacity-100",
                        "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                      title={`Créer ${item.label.toLowerCase()}`}
                    >
                      <Plus className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
      </nav>
    </aside>
  );
}
