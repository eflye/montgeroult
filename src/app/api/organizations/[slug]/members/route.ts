import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/organizations/[slug]/members - List members
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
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
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const members = await prisma.member.findMany({
      where: { organizationId: member.organizationId },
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
      orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    });

    return NextResponse.json(members);
  } catch (error) {
    console.error("Error fetching members:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// POST /api/organizations/[slug]/members - Invite member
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
    });

    if (!member) {
      return new NextResponse("Not Found", { status: 404 });
    }

    // Only ADMIN and OWNER can invite members
    if (!["ADMIN", "OWNER"].includes(member.role)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const body = await request.json();
    const { email, role } = body;

    if (!email || !role) {
      return NextResponse.json({ error: "Email et rôle requis" }, { status: 400 });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: "Utilisateur non trouvé" }, { status: 404 });
    }

    // Check if already member
    const existingMember = await prisma.member.findFirst({
      where: {
        userId: user.id,
        organizationId: member.organizationId,
      },
    });

    if (existingMember) {
      return NextResponse.json({ error: "Cet utilisateur est déjà membre" }, { status: 400 });
    }

    const newMember = await prisma.member.create({
      data: {
        userId: user.id,
        organizationId: member.organizationId,
        role,
      },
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

    return NextResponse.json(newMember, { status: 201 });
  } catch (error) {
    console.error("Error inviting member:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
