"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateEventInput,
  UpdateEventInput,
  createEventSchema,
  updateEventSchema,
} from "@/lib/validations/event";
import { Event } from "@/hooks/use-events";
import { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { ImageUpload } from "@/components/upload/image-upload";
import { FileAttachments } from "@/components/upload/file-attachments";

interface EventFormProps {
  initialData?: Event;
  onSubmit: (data: CreateEventInput | UpdateEventInput) => void;
  isLoading?: boolean;
}

interface AddressSuggestion {
  display_name: string;
  lat: string;
  lon: string;
  address: {
    road?: string;
    house_number?: string;
    postcode?: string;
    city?: string;
    town?: string;
    village?: string;
  };
}

export function EventForm({ initialData, onSubmit, isLoading }: EventFormProps) {
  const [featuredImage, setFeaturedImage] = useState(initialData?.featuredImage || "");
  const [attachments, setAttachments] = useState(initialData?.attachments || []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateEventInput | UpdateEventInput>({
    resolver: zodResolver(initialData ? updateEventSchema : createEventSchema) as any,
    defaultValues: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          startDate: new Date(initialData.startDate).toISOString().slice(0, 16),
          endDate: initialData.endDate
            ? new Date(initialData.endDate).toISOString().slice(0, 16)
            : "",
          allDay: initialData.allDay,
          location: initialData.location || "",
          address: initialData.address || "",
          lat: initialData.lat || undefined,
          lng: initialData.lng || undefined,
          featuredImage: initialData.featuredImage || "",
          maxAttendees: initialData.maxAttendees || undefined,
          requiresRSVP: initialData.requiresRSVP,
          rsvpDeadline: initialData.rsvpDeadline
            ? new Date(initialData.rsvpDeadline).toISOString().slice(0, 16)
            : "",
        }
      : {
          allDay: false,
          requiresRSVP: false,
        },
  });

  const requiresRSVP = watch("requiresRSVP");
  const [addressQuery, setAddressQuery] = useState(initialData?.address || "");
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Fermer les suggestions quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Recherche d'adresses avec debounce
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (addressQuery.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setIsSearching(true);
    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?` +
            `q=${encodeURIComponent(addressQuery)}&` +
            `format=json&` +
            `addressdetails=1&` +
            `limit=5&` +
            `countrycodes=fr`
        );
        const data = await response.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (error) {
        console.error("Erreur lors de la recherche d'adresse:", error);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [addressQuery]);

  const handleSelectAddress = (suggestion: AddressSuggestion) => {
    setValue("address", suggestion.display_name);
    setValue("lat", parseFloat(suggestion.lat));
    setValue("lng", parseFloat(suggestion.lon));
    setAddressQuery(suggestion.display_name);
    setShowSuggestions(false);
  };

  const handleFormSubmit = (data: CreateEventInput | UpdateEventInput) => {
    onSubmit({
      ...data,
      featuredImage: featuredImage || undefined,
      attachments: attachments.length > 0 ? attachments : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Titre */}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">
          Titre de l&apos;événement *
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Concert de printemps..."
          disabled={isLoading}
        />
        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Description *
        </label>
        <textarea
          id="description"
          {...register("description")}
          rows={6}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Détails de l'événement..."
          disabled={isLoading}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="startDate" className="mb-2 block text-sm font-medium">
            Date de début *
          </label>
          <input
            id="startDate"
            type="datetime-local"
            {...register("startDate")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          {errors.startDate && (
            <p className="mt-1 text-sm text-red-500">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="endDate" className="mb-2 block text-sm font-medium">
            Date de fin
          </label>
          <input
            id="endDate"
            type="datetime-local"
            {...register("endDate")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          {errors.endDate && <p className="mt-1 text-sm text-red-500">{errors.endDate.message}</p>}
        </div>
      </div>

      {/* Événement toute la journée */}
      <div className="flex items-center">
        <input
          id="allDay"
          type="checkbox"
          {...register("allDay")}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          disabled={isLoading}
        />
        <label htmlFor="allDay" className="ml-2 text-sm">
          Événement toute la journée
        </label>
      </div>

      {/* Lieu et adresse */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="location" className="mb-2 block text-sm font-medium">
            Lieu
          </label>
          <input
            id="location"
            type="text"
            {...register("location")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="Salle des fêtes"
            disabled={isLoading}
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-500">{errors.location.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="address" className="mb-2 block text-sm font-medium">
            Adresse
          </label>
          <div className="relative" ref={suggestionsRef}>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              <input
                id="address"
                type="text"
                value={addressQuery}
                onChange={(e) => {
                  setAddressQuery(e.target.value);
                  setValue("address", e.target.value);
                }}
                className="w-full rounded-lg border py-2 pl-10 pr-4 focus:border-transparent focus:ring-2 focus:ring-primary"
                placeholder="Rechercher une adresse..."
                disabled={isLoading}
                autoComplete="off"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 transform">
                  <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-primary"></div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border bg-white shadow-lg">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSelectAddress(suggestion)}
                    className="flex w-full items-start border-b px-4 py-3 text-left last:border-b-0 hover:bg-gray-50"
                  >
                    <MapPin className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{suggestion.display_name}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address.message}</p>}
        </div>
      </div>

      {/* Coordonnées GPS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="lat" className="mb-2 block text-sm font-medium">
            Latitude
          </label>
          <input
            id="lat"
            type="number"
            step="any"
            {...register("lat", { valueAsNumber: true })}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="48.8566"
            disabled={isLoading}
          />
          {errors.lat && <p className="mt-1 text-sm text-red-500">{errors.lat.message}</p>}
        </div>

        <div>
          <label htmlFor="lng" className="mb-2 block text-sm font-medium">
            Longitude
          </label>
          <input
            id="lng"
            type="number"
            step="any"
            {...register("lng", { valueAsNumber: true })}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="2.3522"
            disabled={isLoading}
          />
          {errors.lng && <p className="mt-1 text-sm text-red-500">{errors.lng.message}</p>}
        </div>
      </div>

      {/* Image à la une */}
      <div>
        <label className="mb-2 block text-sm font-medium">Image de couverture</label>
        <ImageUpload value={featuredImage} onChange={setFeaturedImage} disabled={isLoading} />
      </div>

      {/* Pièces jointes */}
      <div>
        <label className="mb-2 block text-sm font-medium">Pièces jointes</label>
        <FileAttachments value={attachments} onChange={setAttachments} disabled={isLoading} />
      </div>

      {/* RSVP */}
      <div className="space-y-4 rounded-lg border bg-gray-50 p-4">
        <div className="flex items-center">
          <input
            id="requiresRSVP"
            type="checkbox"
            {...register("requiresRSVP")}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            disabled={isLoading}
          />
          <label htmlFor="requiresRSVP" className="ml-2 text-sm font-medium">
            Inscription requise (RSVP)
          </label>
        </div>

        {requiresRSVP && (
          <>
            <div>
              <label htmlFor="maxAttendees" className="mb-2 block text-sm font-medium">
                Nombre maximum de participants
              </label>
              <input
                id="maxAttendees"
                type="number"
                {...register("maxAttendees", { valueAsNumber: true })}
                className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
                placeholder="50"
                disabled={isLoading}
              />
              {errors.maxAttendees && (
                <p className="mt-1 text-sm text-red-500">{errors.maxAttendees.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="rsvpDeadline" className="mb-2 block text-sm font-medium">
                Date limite d&apos;inscription
              </label>
              <input
                id="rsvpDeadline"
                type="datetime-local"
                {...register("rsvpDeadline")}
                className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
                disabled={isLoading}
              />
              {errors.rsvpDeadline && (
                <p className="mt-1 text-sm text-red-500">{errors.rsvpDeadline.message}</p>
              )}
            </div>
          </>
        )}
      </div>

      {/* Boutons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Créer l'événement"}
        </button>
      </div>
    </form>
  );
}
