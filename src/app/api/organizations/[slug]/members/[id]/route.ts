import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// PUT /api/organizations/[slug]/members/[id] - Update member role
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug, id } = await params;

    const requester = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
    });

    if (!requester) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Only ADMIN and OWNER can update roles
    if (!["ADMIN", "OWNER"].includes(requester.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await request.json();
    const { role } = body;

    if (!role) {
      return NextResponse.json({ error: "Rôle requis" }, { status: 400 });
    }

    const targetMember = await prisma.member.findFirst({
      where: {
        id,
        organizationId: requester.organizationId,
      },
    });

    if (!targetMember) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // OWNER can't be demoted
    if (targetMember.role === "OWNER") {
      return NextResponse.json(
        { error: "Impossible de modifier le rôle du propriétaire" },
        { status: 400 }
      );
    }

    const updatedMember = await prisma.member.update({
      where: { id },
      data: { role },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(updatedMember);
  } catch (error) {
    console.error("Error updating member:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// DELETE /api/organizations/[slug]/members/[id] - Remove member
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug, id } = await params;

    const requester = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
    });

    if (!requester) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Only ADMIN and OWNER can remove members
    if (!["ADMIN", "OWNER"].includes(requester.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const targetMember = await prisma.member.findFirst({
      where: {
        id,
        organizationId: requester.organizationId,
      },
    });

    if (!targetMember) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Can't remove OWNER
    if (targetMember.role === "OWNER") {
      return NextResponse.json(
        { error: "Impossible de supprimer le propriétaire" },
        { status: 400 }
      );
    }

    await prisma.member.delete({
      where: { id },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Error removing member:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
