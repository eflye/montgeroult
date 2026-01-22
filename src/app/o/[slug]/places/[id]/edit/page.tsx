"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePlace, useUpdatePlace } from "@/hooks/use-places";
import { PlaceForm } from "@/components/places/place-form";
import { UpdatePlaceInput } from "@/lib/validations/place";

interface EditPlacePageProps {
  params: Promise<{ slug: string; id: string }>;
}

export default function EditPlacePage({ params }: EditPlacePageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: place, isLoading } = usePlace(slug, id);
  const updatePlace = useUpdatePlace(slug, id);

  const handleSubmit = async (data: UpdatePlaceInput) => {
    await updatePlace.mutateAsync(data);
    router.push(`/o/${slug}/places/${id}`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg bg-red-50 p-4 text-red-600">Lieu non trouvé</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/places/${id}`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au lieu
        </Link>
        <h1 className="text-3xl font-bold">Modifier le lieu</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow">
        <PlaceForm initialData={place} onSubmit={handleSubmit} isLoading={updatePlace.isPending} />
      </div>
    </div>
  );
}
