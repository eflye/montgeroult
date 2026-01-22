"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useCreatePlace } from "@/hooks/use-places";
import { PlaceForm } from "@/components/places/place-form";
import { CreatePlaceInput } from "@/lib/validations/place";

interface NewPlacePageProps {
  params: Promise<{ slug: string }>;
}

export default function NewPlacePage({ params }: NewPlacePageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const createPlace = useCreatePlace(slug);

  const handleSubmit = async (data: CreatePlaceInput) => {
    await createPlace.mutateAsync(data);
    router.push(`/o/${slug}/places`);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/places`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;annuaire
        </Link>
        <h1 className="text-3xl font-bold">Nouveau lieu</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow">
        <PlaceForm onSubmit={handleSubmit} isLoading={createPlace.isPending} />
      </div>
    </div>
  );
}
