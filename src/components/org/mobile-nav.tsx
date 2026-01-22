"use client";

import { useState } from "react";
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
  Menu,
  X,
  Map,
  FolderKanban,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface MobileNavProps {
  organization: Organization;
  userRole: Role;
}

export function MobileNav({ organization, userRole }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const baseUrl = `/o/${organization.slug}`;

  const canEdit = ["EDITOR", "ADMIN", "OWNER"].includes(userRole);
  const canManage = ["ADMIN", "OWNER"].includes(userRole);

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
      href: `${baseUrl}/map`,
      label: "Carte",
      icon: Map,
      show: organization.enableEvents || organization.enablePlaces,
    },
    {
      href: `${baseUrl}/categories`,
      label: "Catégories",
      icon: FolderKanban,
      show: canManage,
    },
    {
      href: `${baseUrl}/members`,
      label: "Membres",
      icon: Users,
      show: canManage,
    },
    {
      href: `${baseUrl}/analytics`,
      label: "Analytics",
      icon: BarChart3,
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
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu de navigation">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle>{organization.name}</SheetTitle>
        </SheetHeader>
        <nav className="space-y-1 p-4">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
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
      </SheetContent>
    </Sheet>
  );
}
