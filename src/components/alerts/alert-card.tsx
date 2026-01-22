"use client";

import { Alert } from "@/hooks/use-alerts";
import Link from "next/link";
import { AlertTriangle, Info, AlertOctagon, Zap, Clock, CheckCircle, XCircle } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface AlertCardProps {
  alert: Alert;
  organizationSlug: string;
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

const levelBadgeColors = {
  INFO: "bg-blue-100 text-blue-800",
  WARNING: "bg-yellow-100 text-yellow-800",
  URGENT: "bg-orange-100 text-orange-800",
  CRITICAL: "bg-red-100 text-red-800",
};

const levelLabels = {
  INFO: "Information",
  WARNING: "Avertissement",
  URGENT: "Urgent",
  CRITICAL: "Critique",
};

export function AlertCard({ alert, organizationSlug }: AlertCardProps) {
  const Icon = levelIcons[alert.level];
  const isExpired = alert.expiresAt && new Date(alert.expiresAt) < new Date();
  const isActive = alert.isActive && !isExpired;

  return (
    <Link
      href={`/o/${organizationSlug}/alerts/${alert.id}`}
      className={`block rounded-lg border-2 p-4 transition-shadow hover:shadow-lg ${levelColors[alert.level]}`}
    >
      <div className="flex items-start gap-3">
        {/* Icône */}
        <div className="flex-shrink-0">
          <Icon className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          {/* En-tête */}
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold">{alert.title}</h3>
            <div className="flex flex-shrink-0 gap-2">
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${levelBadgeColors[alert.level]}`}
              >
                {levelLabels[alert.level]}
              </span>
              {isActive ? (
                <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                  <CheckCircle className="h-3 w-3" />
                  Active
                </span>
              ) : (
                <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800">
                  <XCircle className="h-3 w-3" />
                  Inactive
                </span>
              )}
            </div>
          </div>

          {/* Message */}
          <p className="mb-3 line-clamp-2 text-sm">{alert.message}</p>

          {/* Métadonnées */}
          <div className="flex flex-wrap gap-4 text-xs opacity-75">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>
                {format(new Date(alert.createdAt), "dd MMM yyyy à HH:mm", { locale: fr })}
              </span>
            </div>
            {alert.expiresAt && (
              <div className="flex items-center gap-1">
                <span>
                  Expire: {format(new Date(alert.expiresAt), "dd MMM yyyy", { locale: fr })}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
