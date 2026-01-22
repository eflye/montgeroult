"use client";

import { useState } from "react";
import { use } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  updateOrganizationSchema,
  type UpdateOrganizationInput,
} from "@/lib/validations/organization";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { ImageUpload } from "@/components/upload/image-upload";

interface Organization {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  primaryColor: string;
  secondaryColor: string;
  allowPublicView: boolean;
  enableAlerts: boolean;
  enableEvents: boolean;
  enablePlaces: boolean;
}

export default function SettingsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [logo, setLogo] = useState("");

  // Fetch organization
  useState(() => {
    fetch(`/api/organizations/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        setOrganization(data);
        setLogo(data.logo || "");
        setIsLoading(false);
      })
      .catch(() => {
        toast({
          title: "Erreur",
          description: "Impossible de charger les paramètres",
          variant: "destructive",
        });
        setIsLoading(false);
      });
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateOrganizationInput>({
    resolver: zodResolver(updateOrganizationSchema),
    defaultValues: organization || undefined,
  });

  const onSubmit = async (data: UpdateOrganizationInput) => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/organizations/${slug}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          logo: logo || null,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update settings");
      }

      toast({
        title: "Paramètres mis à jour",
        description: "Les paramètres ont été mis à jour avec succès.",
      });

      router.refresh();
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour les paramètres.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!organization) {
    return <div>Organisation non trouvée</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Paramètres</h1>
        <p className="mt-2 text-muted-foreground">Configuration de votre organisation</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations générales */}
        <Card>
          <CardHeader>
            <CardTitle>Informations générales</CardTitle>
            <CardDescription>Gérez les informations de base de votre organisation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Nom de l'organisation
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                defaultValue={organization.name}
                className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
                disabled={isSaving}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                id="description"
                {...register("description")}
                defaultValue={organization.description || ""}
                rows={3}
                className="w-full resize-y rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
                disabled={isSaving}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Logo</label>
              <ImageUpload value={logo} onChange={setLogo} disabled={isSaving} />
            </div>
          </CardContent>
        </Card>

        {/* Personnalisation */}
        <Card>
          <CardHeader>
            <CardTitle>Personnalisation</CardTitle>
            <CardDescription>Couleurs et thème de votre organisation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="primaryColor" className="mb-2 block text-sm font-medium">
                  Couleur principale
                </label>
                <div className="flex gap-2">
                  <input
                    id="primaryColor"
                    type="color"
                    {...register("primaryColor")}
                    defaultValue={organization.primaryColor}
                    className="h-10 w-12 cursor-pointer rounded"
                    disabled={isSaving}
                  />
                  <input
                    type="text"
                    {...register("primaryColor")}
                    defaultValue={organization.primaryColor}
                    className="flex-1 rounded-lg border px-3 py-2"
                    disabled={isSaving}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="secondaryColor" className="mb-2 block text-sm font-medium">
                  Couleur secondaire
                </label>
                <div className="flex gap-2">
                  <input
                    id="secondaryColor"
                    type="color"
                    {...register("secondaryColor")}
                    defaultValue={organization.secondaryColor}
                    className="h-10 w-12 cursor-pointer rounded"
                    disabled={isSaving}
                  />
                  <input
                    type="text"
                    {...register("secondaryColor")}
                    defaultValue={organization.secondaryColor}
                    className="flex-1 rounded-lg border px-3 py-2"
                    disabled={isSaving}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fonctionnalités */}
        <Card>
          <CardHeader>
            <CardTitle>Fonctionnalités</CardTitle>
            <CardDescription>
              Activez ou désactivez les modules de votre organisation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Événements</p>
                <p className="text-sm text-muted-foreground">Gérer des événements et calendrier</p>
              </div>
              <input
                type="checkbox"
                {...register("enableEvents")}
                defaultChecked={organization.enableEvents}
                className="h-4 w-4 rounded"
                disabled={isSaving}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Annuaire (Places)</p>
                <p className="text-sm text-muted-foreground">Répertoire de lieux et contacts</p>
              </div>
              <input
                type="checkbox"
                {...register("enablePlaces")}
                defaultChecked={organization.enablePlaces}
                className="h-4 w-4 rounded"
                disabled={isSaving}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Alertes</p>
                <p className="text-sm text-muted-foreground">
                  Notifications et alertes importantes
                </p>
              </div>
              <input
                type="checkbox"
                {...register("enableAlerts")}
                defaultChecked={organization.enableAlerts}
                className="h-4 w-4 rounded"
                disabled={isSaving}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Vue publique</p>
                <p className="text-sm text-muted-foreground">
                  Permettre aux visiteurs de voir le contenu sans connexion
                </p>
              </div>
              <input
                type="checkbox"
                {...register("allowPublicView")}
                defaultChecked={organization.allowPublicView}
                className="h-4 w-4 rounded"
                disabled={isSaving}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              "Enregistrer les modifications"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
