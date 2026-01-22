import { useQuery } from "@tanstack/react-query";

interface NavCounts {
  posts: number;
  events: number;
  places: number;
  alerts: number;
  categories: number;
}

export function useNavCounts(organizationSlug: string) {
  return useQuery<NavCounts>({
    queryKey: ["nav-counts", organizationSlug],
    queryFn: async () => {
      const response = await fetch(`/api/organizations/${organizationSlug}/nav-counts`);
      if (!response.ok) {
        throw new Error("Failed to fetch nav counts");
      }
      return response.json();
    },
    refetchInterval: 30000, // Rafraîchir toutes les 30 secondes
  });
}
