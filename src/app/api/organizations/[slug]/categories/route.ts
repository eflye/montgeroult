import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createCategorySchema } from "@/lib/validations/category";
import slugify from "slugify";

// GET /api/organizations/[slug]/categories - List categories
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    const organization = await prisma.organization.findUnique({
      where: { slug },
    });

    if (!organization) {
      return new NextResponse("Organization not found", { status: 404 });
    }

    const categories = await prisma.category.findMany({
      where: { organizationId: organization.id },
      orderBy: { name: "asc" },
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

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// POST /api/organizations/[slug]/categories - Create category
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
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

    // Only ADMIN and OWNER can create categories
    if (!["ADMIN", "OWNER"].includes(member.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await request.json();
    const validatedData = createCategorySchema.parse(body);

    // Generate unique slug
    let categorySlug = slugify(validatedData.name, { lower: true, strict: true });
    let slugExists = await prisma.category.findFirst({
      where: {
        organizationId: member.organizationId,
        slug: categorySlug,
      },
    });

    let counter = 1;
    while (slugExists) {
      categorySlug = `${slugify(validatedData.name, { lower: true, strict: true })}-${counter}`;
      slugExists = await prisma.category.findFirst({
        where: {
          organizationId: member.organizationId,
          slug: categorySlug,
        },
      });
      counter++;
    }

    const category = await prisma.category.create({
      data: {
        ...validatedData,
        slug: categorySlug,
        organizationId: member.organizationId,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
