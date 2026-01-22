import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { MembersContent } from "./members-content";

export default async function MembersPage({ params }: { params: Promise<{ slug: string }> }) {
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
    <MembersContent organizationSlug={slug} canManage={canManage} currentUserId={session.user.id} />
  );
}
