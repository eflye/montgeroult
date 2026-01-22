import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { CategoriesList } from "@/components/categories/categories-list";

export default async function CategoriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const { slug } = await params;

  const member = await prisma.member.findFirst({
    where: {
      userId: session.user.id,
      organization: { slug },
    },
    include: {
      organization: true,
    },
  });

  if (!member) {
    notFound();
  }

  const canManage = ["ADMIN", "OWNER"].includes(member.role);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Catégories</h1>
          <p className="mt-2 text-muted-foreground">Organisez vos contenus avec des catégories</p>
        </div>
        {canManage && (
          <Button asChild>
            <Link href={`/o/${slug}/categories/new`}>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle catégorie
            </Link>
          </Button>
        )}
      </div>

      <CategoriesList organizationSlug={slug} canManage={canManage} />
    </div>
  );
}
