import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function withAuth(
  handler: (req: NextRequest) => Promise<NextResponse>,
  options?: {
    roles?: Role[];
  }
) {
  return async (req: NextRequest) => {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // If roles are specified, check user role in organization
    if (options?.roles) {
      const orgSlug = req.nextUrl.pathname.split("/")[2]; // Assumes /o/[slug]/...

      if (!orgSlug) {
        return NextResponse.json({ error: "Organization not found" }, { status: 404 });
      }

      const member = await prisma.member.findFirst({
        where: {
          userId: session.user.id,
          organization: {
            slug: orgSlug,
          },
        },
      });

      if (!member || !options.roles.includes(member.role)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    return handler(req);
  };
}

export async function checkOrgAccess(
  userId: string,
  orgSlug: string,
  minimumRole: Role = "VIEWER"
): Promise<boolean> {
  const member = await prisma.member.findFirst({
    where: {
      userId,
      organization: {
        slug: orgSlug,
      },
    },
  });

  if (!member) return false;

  const roleHierarchy: Record<Role, number> = {
    VIEWER: 1,
    EDITOR: 2,
    ADMIN: 3,
    OWNER: 4,
  };

  return roleHierarchy[member.role] >= roleHierarchy[minimumRole];
}

/**
 * Vérifie si un rôle a la permission requise
 */
export function hasPermission(userRole: Role, minimumRole: Role): boolean {
  const roleHierarchy: Record<Role, number> = {
    VIEWER: 1,
    EDITOR: 2,
    ADMIN: 3,
    OWNER: 4,
  };

  return roleHierarchy[userRole] >= roleHierarchy[minimumRole];
}
