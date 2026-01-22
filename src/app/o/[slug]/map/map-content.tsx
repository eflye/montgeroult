"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { InteractiveMap } from "@/components/map/interactive-map";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin } from "lucide-react";

interface MapContentProps {
  organizationSlug: string;
  events: any[];
  places: any[];
  enableEvents: boolean;
  enablePlaces: boolean;
}

export function MapContent({
  organizationSlug,
  events,
  places,
  enableEvents,
  enablePlaces,
}: MapContentProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(
    enableEvents && events.length > 0 ? "events" : "places"
  );

  // Convert events to map locations
  const eventLocations = events.map((event) => ({
    id: event.id,
    name: event.title,
    latitude: event.latitude!,
    longitude: event.longitude!,
    description: event.description || undefined,
    slug: event.slug,
  }));

  // Convert places to map locations
  const placeLocations = places.map((place) => ({
    id: place.id,
    name: place.name,
    latitude: place.latitude!,
    longitude: place.longitude!,
    description: place.description || undefined,
    slug: place.slug,
  }));

  // Combined locations
  const allLocations = [...eventLocations, ...placeLocations];

  const handleMarkerClick = (location: any) => {
    const type = activeTab === "events" ? "events" : "places";
    if (location.slug) {
      router.push(`/o/${organizationSlug}/${type}/${location.slug}`);
    }
  };

  if (!enableEvents && !enablePlaces) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">
          Les fonctionnalités événements et annuaire sont désactivées.
        </p>
      </Card>
    );
  }

  if (allLocations.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">Aucun événement ou lieu avec coordonnées GPS.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {enableEvents && (
            <TabsTrigger value="events" className="gap-2">
              <Calendar className="h-4 w-4" />
              Événements ({events.length})
            </TabsTrigger>
          )}
          {enablePlaces && (
            <TabsTrigger value="places" className="gap-2">
              <MapPin className="h-4 w-4" />
              Annuaire ({places.length})
            </TabsTrigger>
          )}
          <TabsTrigger value="all" className="gap-2">
            Tout ({allLocations.length})
          </TabsTrigger>
        </TabsList>

        {enableEvents && (
          <TabsContent value="events" className="space-y-4">
            <Card className="overflow-hidden">
              <InteractiveMap
                locations={eventLocations}
                height="600px"
                onMarkerClick={handleMarkerClick}
              />
            </Card>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <Card
                  key={event.id}
                  className="cursor-pointer p-4 transition-shadow hover:shadow-lg"
                  onClick={() => router.push(`/o/${organizationSlug}/events/${event.slug}`)}
                >
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 text-primary" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold">{event.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {new Date(event.startDate).toLocaleDateString("fr-FR")}
                      </p>
                      {event.location && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}

        {enablePlaces && (
          <TabsContent value="places" className="space-y-4">
            <Card className="overflow-hidden">
              <InteractiveMap
                locations={placeLocations}
                height="600px"
                onMarkerClick={handleMarkerClick}
              />
            </Card>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {places.map((place) => (
                <Card
                  key={place.id}
                  className="cursor-pointer p-4 transition-shadow hover:shadow-lg"
                  onClick={() => router.push(`/o/${organizationSlug}/places/${place.slug}`)}
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold">{place.name}</h3>
                      {place.city && (
                        <p className="mt-1 text-sm text-muted-foreground">{place.city}</p>
                      )}
                      {place.address && (
                        <p className="mt-1 text-xs text-muted-foreground">{place.address}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}

        <TabsContent value="all" className="space-y-4">
          <Card className="overflow-hidden">
            <InteractiveMap
              locations={allLocations}
              height="600px"
              onMarkerClick={handleMarkerClick}
            />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
