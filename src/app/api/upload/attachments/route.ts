import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Create attachment record
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await request.json();
    const { filename, url, mimeType, size, type, postId, eventId, placeId } = body;

    if (!filename || !url || !mimeType || !size) {
      return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
    }

    // Determine attachment type
    let attachmentType = "OTHER";
    if (mimeType.startsWith("image/")) {
      attachmentType = "IMAGE";
    } else if (
      mimeType === "application/pdf" ||
      mimeType.includes("document") ||
      mimeType.includes("sheet")
    ) {
      attachmentType = "DOCUMENT";
    } else if (mimeType.startsWith("video/")) {
      attachmentType = "VIDEO";
    }

    const attachment = await prisma.attachment.create({
      data: {
        filename,
        url,
        mimeType,
        size,
        type: attachmentType as any,
        postId: postId || null,
        eventId: eventId || null,
        placeId: placeId || null,
      },
    });

    return NextResponse.json(attachment);
  } catch (error) {
    console.error("Error creating attachment:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de l'attachment" },
      { status: 500 }
    );
  }
}

// Delete attachment
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID manquant" }, { status: 400 });
    }

    await prisma.attachment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting attachment:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression de l'attachment" },
      { status: 500 }
    );
  }
}
