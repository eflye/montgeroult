"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useCreateAlert } from "@/hooks/use-alerts";
import { AlertForm } from "@/components/alerts/alert-form";
import { CreateAlertInput } from "@/lib/validations/alert";

interface NewAlertPageProps {
  params: Promise<{ slug: string }>;
}

export default function NewAlertPage({ params }: NewAlertPageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const createAlert = useCreateAlert(slug);

  const handleSubmit = async (data: CreateAlertInput) => {
    await createAlert.mutateAsync(data);
    router.push(`/o/${slug}/alerts`);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/alerts`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux alertes
        </Link>
        <h1 className="text-3xl font-bold">Nouvelle alerte</h1>
      </div>

      {/* Formulaire */}
      <div className="rounded-lg bg-white p-6 shadow">
        <AlertForm onSubmit={handleSubmit} isLoading={createAlert.isPending} />
      </div>
    </div>
  );
}
