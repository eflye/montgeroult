import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Plus } from "lucide-react";

export default async function OrganizationsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const memberships = await prisma.member.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      organization: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Mes organisations</h1>
            <p className="mt-2 text-muted-foreground">
              Sélectionnez une organisation ou créez-en une nouvelle
            </p>
          </div>
          <Button asChild>
            <Link href="/organizations/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle organisation
            </Link>
          </Button>
        </div>

        {memberships.length === 0 ? (
          <Card className="py-12">
            <CardHeader className="text-center">
              <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
              <CardTitle className="mt-4">Aucune organisation</CardTitle>
              <CardDescription>
                Vous n'êtes membre d'aucune organisation. Créez-en une pour commencer.
              </CardDescription>
              <div className="mt-6">
                <Button asChild>
                  <Link href="/organizations/new">Créer une organisation</Link>
                </Button>
              </div>
            </CardHeader>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {memberships.map((membership) => (
              <Link
                key={membership.id}
                href={`/o/${membership.organization.slug}`}
                className="group"
              >
                <Card className="transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 flex items-center justify-between">
                      <Building2 className="h-10 w-10 text-primary" />
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {membership.role}
                      </span>
                    </div>
                    <CardTitle className="group-hover:text-primary">
                      {membership.organization.name}
                    </CardTitle>
                    <CardDescription>{membership.organization.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
