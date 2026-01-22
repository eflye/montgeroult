"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEvent, useUpdateEvent } from "@/hooks/use-events";
import { EventForm } from "@/components/events/event-form";
import { UpdateEventInput } from "@/lib/validations/event";

interface EditEventPageProps {
  params: Promise<{ slug: string; id: string }>;
}

export default function EditEventPage({ params }: EditEventPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: event, isLoading } = useEvent(slug, id);
  const updateEvent = useUpdateEvent(slug, id);

  const handleSubmit = async (data: UpdateEventInput) => {
    await updateEvent.mutateAsync(data);
    router.push(`/o/${slug}/events/${id}`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-500">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-red-600">Événement non trouvé</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/events/${id}`}
          className="mb-4 inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour à l&apos;événement
        </Link>
        <h1 className="text-3xl font-bold">Modifier l&apos;événement</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow-md">
        <EventForm initialData={event} onSubmit={handleSubmit} isLoading={updateEvent.isPending} />
      </div>
    </div>
  );
}
