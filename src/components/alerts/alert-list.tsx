"use client";

import { Alert } from "@/hooks/use-alerts";
import { AlertCard } from "./alert-card";

interface AlertListProps {
  alerts: Alert[];
  organizationSlug: string;
}

export function AlertList({ alerts, organizationSlug }: AlertListProps) {
  if (alerts.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Aucune alerte trouvée</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} organizationSlug={organizationSlug} />
      ))}
    </div>
  );
}
