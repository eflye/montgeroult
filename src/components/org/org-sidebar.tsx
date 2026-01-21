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
} from "lucide-react";

interface OrgSidebarProps {
  organization: Organization;
  userRole: Role;
}

export function OrgSidebar({ organization, userRole }: OrgSidebarProps) {
  const pathname = usePathname();
  const baseUrl = `/o/${organization.slug}`;

  const canEdit = ["OWNER", "ADMIN", "EDITOR"].includes(userRole);
  const canManage = ["OWNER", "ADMIN"].includes(userRole);

  const navItems = [
    {
      href: baseUrl,
      label: "Tableau de bord",
      icon: LayoutDashboard,
      show: true,
    },
    {
      href: `${baseUrl}/posts`,
      label: "Actualités",
      icon: Newspaper,
      show: true,
    },
    {
      href: `${baseUrl}/events`,
      label: "Événements",
      icon: Calendar,
      show: organization.enableEvents,
    },
    {
      href: `${baseUrl}/places`,
      label: "Annuaire",
      icon: MapPin,
      show: organization.enablePlaces,
    },
    {
      href: `${baseUrl}/alerts`,
      label: "Alertes",
      icon: Bell,
      show: organization.enableAlerts,
    },
    {
      href: `${baseUrl}/members`,
      label: "Membres",
      icon: Users,
      show: canManage,
    },
    {
      href: `${baseUrl}/settings`,
      label: "Paramètres",
      icon: Settings,
      show: canManage,
    },
  ];

  return (
    <aside className="hidden w-64 border-r bg-muted/10 lg:block">
      <nav className="space-y-1 p-4">
        {navItems
          .filter((item) => item.show)
          .map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
      </nav>
    </aside>
  );
}
