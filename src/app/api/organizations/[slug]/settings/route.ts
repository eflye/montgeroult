import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateOrganizationSchema } from "@/lib/validations/organization";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug } = await params;

    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
      include: { organization: true },
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Only ADMIN and OWNER can update organization settings
    if (!["ADMIN", "OWNER"].includes(member.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await request.json();
    const validatedData = updateOrganizationSchema.parse(body);

    const organization = await prisma.organization.update({
      where: { id: member.organizationId },
      data: validatedData,
    });

    return NextResponse.json(organization);
  } catch (error) {
    console.error("Error updating organization:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
