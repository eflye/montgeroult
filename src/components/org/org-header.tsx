"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Organization, Role } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Building2, Menu, User, LogOut, Settings } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import { GlobalSearch } from "@/components/search/global-search";

interface OrgHeaderProps {
  organization: Organization;
  userRole: Role;
}

export function OrgHeader({ organization, userRole }: OrgHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-6">
        <MobileNav organization={organization} userRole={userRole} />

        <Link href={`/o/${organization.slug}`} className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">{organization.name}</span>
        </Link>

        <div className="ml-auto flex items-center gap-4">
          <div className="hidden w-80 md:block">
            <GlobalSearch organizationSlug={organization.slug} />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/organizations">Mes organisations</Link>
              </DropdownMenuItem>
              {(userRole === "OWNER" || userRole === "ADMIN") && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/o/${organization.slug}/settings`}>
                      <Settings className="mr-2 h-4 w-4" />
                      Paramètres
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
                <LogOut className="mr-2 h-4 w-4" />
                Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
