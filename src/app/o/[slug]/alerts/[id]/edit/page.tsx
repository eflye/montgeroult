"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useAlert, useUpdateAlert } from "@/hooks/use-alerts";
import { AlertForm } from "@/components/alerts/alert-form";
import { UpdateAlertInput } from "@/lib/validations/alert";

interface EditAlertPageProps {
  params: Promise<{ slug: string; id: string }>;
}

export default function EditAlertPage({ params }: EditAlertPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: alert, isLoading } = useAlert(slug, id);
  const updateAlert = useUpdateAlert(slug, id);

  const handleSubmit = async (data: UpdateAlertInput) => {
    await updateAlert.mutateAsync(data);
    router.push(`/o/${slug}/alerts/${id}`);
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

  if (!alert) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg bg-red-50 p-4 text-red-600">Alerte non trouvée</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/alerts/${id}`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;alerte
        </Link>
        <h1 className="text-3xl font-bold">Modifier l&apos;alerte</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow">
        <AlertForm initialData={alert} onSubmit={handleSubmit} isLoading={updateAlert.isPending} />
      </div>
    </div>
  );
}
