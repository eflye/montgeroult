"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useCreateEvent } from "@/hooks/use-events";
import { EventForm } from "@/components/events/event-form";
import { CreateEventInput } from "@/lib/validations/event";

interface NewEventPageProps {
  params: Promise<{ slug: string }>;
}

export default function NewEventPage({ params }: NewEventPageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const createEvent = useCreateEvent(slug);

  const handleSubmit = async (data: CreateEventInput) => {
    await createEvent.mutateAsync(data);
    router.push(`/o/${slug}/events`);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/events`}
          className="mb-4 inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux événements
        </Link>
        <h1 className="text-3xl font-bold">Créer un événement</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow-md">
        <EventForm onSubmit={handleSubmit} isLoading={createEvent.isPending} />
      </div>
    </div>
  );
}
