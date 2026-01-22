"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Edit,
  Trash2,
  AlertTriangle,
  Info,
  AlertOctagon,
  Zap,
  Clock,
  Mail,
  Bell,
} from "lucide-react";
import { useAlert, useDeleteAlert } from "@/hooks/use-alerts";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface AlertDetailPageProps {
  params: Promise<{ slug: string; id: string }>;
}

const levelIcons = {
  INFO: Info,
  WARNING: AlertTriangle,
  URGENT: AlertOctagon,
  CRITICAL: Zap,
};

const levelColors = {
  INFO: "bg-blue-50 border-blue-200 text-blue-900",
  WARNING: "bg-yellow-50 border-yellow-200 text-yellow-900",
  URGENT: "bg-orange-50 border-orange-200 text-orange-900",
  CRITICAL: "bg-red-50 border-red-200 text-red-900",
};

const levelLabels = {
  INFO: "Information",
  WARNING: "Avertissement",
  URGENT: "Urgent",
  CRITICAL: "Critique",
};

export default function AlertDetailPage({ params }: AlertDetailPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const { data: alert, isLoading, error } = useAlert(slug, id);
  const deleteAlert = useDeleteAlert(slug);

  const handleDelete = async () => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette alerte ?")) {
      return;
    }

    await deleteAlert.mutateAsync(id);
    router.push(`/o/${slug}/alerts`);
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

  if (error || !alert) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg bg-red-50 p-4 text-red-600">Alerte non trouvée</div>
      </div>
    );
  }

  const isAuthor = session?.user?.id === alert.authorId;
  const Icon = levelIcons[alert.level];
  const isExpired = alert.expiresAt && new Date(alert.expiresAt) < new Date();
  const isActive = alert.isActive && !isExpired;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/alerts`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux alertes
        </Link>

        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-3">
              <Icon className="h-8 w-8" />
              <h1 className="text-3xl font-bold">{alert.title}</h1>
            </div>
            <p className="text-sm text-gray-500">
              Par {alert.author.name || alert.author.email} •{" "}
              {format(new Date(alert.createdAt), "dd MMMM yyyy à HH:mm", { locale: fr })}
            </p>
          </div>

          {isAuthor && (
            <div className="flex gap-2">
              <Link
                href={`/o/${slug}/alerts/${id}/edit`}
                className="rounded-lg border p-2 text-gray-600 hover:border-primary hover:text-primary"
              >
                <Edit className="h-5 w-5" />
              </Link>
              <button
                onClick={handleDelete}
                className="rounded-lg border p-2 text-gray-600 hover:border-red-600 hover:text-red-600"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className={`rounded-lg border-2 p-8 ${levelColors[alert.level]}`}>
        {/* Badges de statut */}
        <div className="mb-6 flex gap-2">
          <span className="rounded-full bg-white/50 px-3 py-1 text-sm font-medium">
            {levelLabels[alert.level]}
          </span>
          {isActive ? (
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
              Active
            </span>
          ) : (
            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800">
              Inactive
            </span>
          )}
        </div>

        {/* Message */}
        <div className="mb-6">
          <h2 className="mb-3 text-xl font-semibold">Message</h2>
          <p className="whitespace-pre-line text-lg">{alert.message}</p>
        </div>

        {/* Informations */}
        <div className="space-y-3 text-sm">
          {alert.expiresAt && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>
                Expire le{" "}
                {format(new Date(alert.expiresAt), "dd MMMM yyyy à HH:mm", { locale: fr })}
                {isExpired && <span className="ml-2 font-medium text-red-600">(Expirée)</span>}
              </span>
            </div>
          )}

          {alert.sendEmail && (
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>Envoi par email activé</span>
            </div>
          )}

          {alert.sendPushNotif && (
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span>Notification push activée</span>
            </div>
          )}
        </div>
      </div>

      {/* Métadonnées */}
      <div className="mt-6 text-sm text-gray-500">
        <p>Créée le {format(new Date(alert.createdAt), "dd MMMM yyyy à HH:mm", { locale: fr })}</p>
        {alert.updatedAt !== alert.createdAt && (
          <p>
            Modifiée le {format(new Date(alert.updatedAt), "dd MMMM yyyy à HH:mm", { locale: fr })}
          </p>
        )}
      </div>
    </div>
  );
}
