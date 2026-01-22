import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateCategorySchema } from "@/lib/validations/category";

// GET /api/organizations/[slug]/categories/[id] - Get single category
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const { slug, id } = await params;

    const category = await prisma.category.findFirst({
      where: {
        id,
        organization: { slug },
      },
      include: {
        _count: {
          select: {
            posts: true,
            events: true,
            places: true,
          },
        },
      },
    });

    if (!category) {
      return new NextResponse("Not Found", { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error fetching category:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// PUT /api/organizations/[slug]/categories/[id] - Update category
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

    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    if (!["ADMIN", "OWNER"].includes(member.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await request.json();
    const validatedData = updateCategorySchema.parse(body);

    const category = await prisma.category.findFirst({
      where: {
        id,
        organizationId: member.organizationId,
      },
    });

    if (!category) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error("Error updating category:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// DELETE /api/organizations/[slug]/categories/[id] - Delete category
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

    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organization: { slug },
      },
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    if (!["ADMIN", "OWNER"].includes(member.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const category = await prisma.category.findFirst({
      where: {
        id,
        organizationId: member.organizationId,
      },
    });

    if (!category) {
      return new NextResponse("Not Found", { status: 404 });
    }

    await prisma.category.delete({
      where: { id },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Error deleting category:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
