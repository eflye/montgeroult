"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreatePlaceInput,
  UpdatePlaceInput,
  createPlaceSchema,
  updatePlaceSchema,
} from "@/lib/validations/place";
import { Place } from "@/hooks/use-places";
import { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { ImageUpload } from "@/components/upload/image-upload";
import { FileAttachments } from "@/components/upload/file-attachments";
import { ImageUpload } from "@/components/upload/image-upload";
import { FileAttachments } from "@/components/upload/file-attachments";

interface PlaceFormProps {
  initialData?: Place;
  onSubmit: (data: CreatePlaceInput | UpdatePlaceInput) => void;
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

export function PlaceForm({ initialData, onSubmit, isLoading }: PlaceFormProps) {
  const [logo, setLogo] = useState(initialData?.logo || "");
  const [images, setImages] = useState(initialData?.images || []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreatePlaceInput | UpdatePlaceInput>({
    resolver: zodResolver(initialData ? updatePlaceSchema : createPlaceSchema) as any,
    defaultValues: initialData
      ? {
          name: initialData.name,
          description: initialData.description || "",
          email: initialData.email || "",
          phone: initialData.phone || "",
          website: initialData.website || "",
          address: initialData.address,
          city: initialData.city,
          postalCode: initialData.postalCode,
          lat: initialData.lat || undefined,
          lng: initialData.lng || undefined,
          logo: initialData.logo || "",
          openingHours: initialData.openingHours || "",
        }
      : {},
  });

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
    const city =
      suggestion.address.city || suggestion.address.town || suggestion.address.village || "";
    const postalCode = suggestion.address.postcode || "";

    setValue("address", suggestion.display_name);
    setValue("city", city);
    setValue("postalCode", postalCode);
    setValue("lat", parseFloat(suggestion.lat));
    setValue("lng", parseFloat(suggestion.lon));

    setAddressQuery(suggestion.display_name);
    setShowSuggestions(false);
  };

  const handleFormSubmit = (data: CreatePlaceInput | UpdatePlaceInput) => {
    onSubmit({
      ...data,
      logo: logo || undefined,
      images: images.length > 0 ? images : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Nom */}
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Nom du lieu *
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Boulangerie du village..."
          disabled={isLoading}
        />
        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          {...register("description")}
          rows={4}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Informations sur le lieu..."
          disabled={isLoading}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="contact@exemple.fr"
            disabled={isLoading}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Téléphone
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="01 23 45 67 89"
            disabled={isLoading}
          />
          {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="website" className="mb-2 block text-sm font-medium">
            Site web
          </label>
          <input
            id="website"
            type="url"
            {...register("website")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="https://exemple.fr"
            disabled={isLoading}
          />
          {errors.website && <p className="mt-1 text-sm text-red-500">{errors.website.message}</p>}
        </div>
      </div>

      {/* Adresse avec autocomplétion */}
      <div>
        <label htmlFor="address" className="mb-2 block text-sm font-medium">
          Adresse *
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

      {/* Ville et Code postal */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="city" className="mb-2 block text-sm font-medium">
            Ville *
          </label>
          <input
            id="city"
            type="text"
            {...register("city")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="Paris"
            disabled={isLoading}
          />
          {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>}
        </div>

        <div>
          <label htmlFor="postalCode" className="mb-2 block text-sm font-medium">
            Code postal *
          </label>
          <input
            id="postalCode"
            type="text"
            {...register("postalCode")}
            className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
            placeholder="75001"
            disabled={isLoading}
          />
          {errors.postalCode && (
            <p className="mt-1 text-sm text-red-500">{errors.postalCode.message}</p>
          )}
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

      {/* Logo */}
      <div>
        <label className="mb-2 block text-sm font-medium">Logo</label>
        <ImageUpload value={logo} onChange={setLogo} disabled={isLoading} />
      </div>

      {/* Images */}
      <div>
        <label className="mb-2 block text-sm font-medium">Images</label>
        <FileAttachments value={images} onChange={setImages} disabled={isLoading} />
      </div>

      {/* Horaires */}
      <div>
        <label htmlFor="openingHours" className="mb-2 block text-sm font-medium">
          Horaires d&apos;ouverture
        </label>
        <textarea
          id="openingHours"
          {...register("openingHours")}
          rows={3}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Lun-Ven: 9h-18h&#10;Sam: 9h-12h&#10;Dim: Fermé"
          disabled={isLoading}
        />
        {errors.openingHours && (
          <p className="mt-1 text-sm text-red-500">{errors.openingHours.message}</p>
        )}
      </div>

      {/* Boutons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Créer le lieu"}
        </button>
      </div>
    </form>
  );
}
