import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { render } from "@react-email/components";
import AlertEmail from "@/emails/alert-email";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { slug, id } = await params;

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

    // Get alert
    const alert = await prisma.alert.findUnique({
      where: { id },
    });

    if (!alert || alert.organizationId !== organization.id) {
      return new NextResponse("Alert not found", { status: 404 });
    }

    // Get all members with their emails
    const members = await prisma.member.findMany({
      where: {
        organizationId: organization.id,
      },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    });

    const emails = members.map((m) => m.user.email).filter(Boolean) as string[];

    if (emails.length === 0) {
      return NextResponse.json({
        success: false,
        error: "No recipients found",
      });
    }

    // Render email template
    const emailHtml = await render(
      AlertEmail({
        organizationName: organization.name,
        alertTitle: alert.title,
        alertMessage: alert.message,
        alertLevel: alert.level,
        organizationUrl: `${process.env.NEXTAUTH_URL}/o/${slug}`,
      })
    );

    // Send email
    const result = await sendEmail({
      to: emails,
      subject: `[${alert.level}] ${alert.title}`,
      html: emailHtml,
    });

    if (result.success) {
      // Update alert to mark as sent
      await prisma.alert.update({
        where: { id },
        data: {
          updatedAt: new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        recipientCount: emails.length,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: "Failed to send email",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error sending alert email:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
