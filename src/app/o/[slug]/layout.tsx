import { ReactNode } from "react";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { OrgHeader } from "@/components/org/org-header";
import { OrgSidebar } from "@/components/org/org-sidebar";

interface OrgLayoutProps {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}

export default async function OrgLayout({ children, params }: OrgLayoutProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const { slug } = await params;

  const member = await prisma.member.findFirst({
    where: {
      userId: session.user.id,
      organization: {
        slug,
      },
    },
    include: {
      organization: true,
    },
  });

  if (!member) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <OrgHeader organization={member.organization} userRole={member.role} />
      <div className="flex">
        <OrgSidebar organization={member.organization} userRole={member.role} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
