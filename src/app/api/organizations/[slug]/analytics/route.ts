import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAnalytics } from "@/lib/analytics";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get("days") || "30");

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return new NextResponse("Organization not found", { status: 404 });
    }

    // Check if user is admin or owner
    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organizationId: organization.id,
        role: { in: ["ADMIN", "OWNER"] },
      },
    });

    if (!member) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const analytics = await getAnalytics(organization.id, days);

    return NextResponse.json(analytics);
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
