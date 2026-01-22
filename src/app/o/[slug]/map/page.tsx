import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { MapContent } from "./map-content";

interface MapPageProps {
  params: Promise<{ slug: string }>;
}

export default async function MapPage({ params }: MapPageProps) {
  const session = await auth();
  const { slug } = await params;

  const organization = await prisma.organization.findUnique({
    where: { slug },
  });

  if (!organization) {
    notFound();
  }

  // Check if user is member
  let isMember = false;
  if (session?.user?.id) {
    const member = await prisma.member.findFirst({
      where: {
        userId: session.user.id,
        organizationId: organization.id,
      },
    });
    isMember = !!member;
  }

  // Fetch events with GPS coordinates
  const events = organization.enableEvents
    ? await prisma.event.findMany({
        where: {
          organizationId: organization.id,
          latitude: { not: null },
          longitude: { not: null },
        },
        select: {
          id: true,
          title: true,
          slug: true,
          description: true,
          latitude: true,
          longitude: true,
          startDate: true,
          location: true,
        },
        orderBy: { startDate: "asc" },
      })
    : [];

  // Fetch places with GPS coordinates
  const places = organization.enablePlaces
    ? await prisma.place.findMany({
        where: {
          organizationId: organization.id,
          latitude: { not: null },
          longitude: { not: null },
        },
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          latitude: true,
          longitude: true,
          address: true,
          city: true,
        },
        orderBy: { name: "asc" },
      })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Carte</h1>
        <p className="mt-2 text-muted-foreground">Localisation des événements et lieux</p>
      </div>

      <MapContent
        organizationSlug={slug}
        events={events}
        places={places}
        enableEvents={organization.enableEvents}
        enablePlaces={organization.enablePlaces}
      />
    </div>
  );
}
