"use client";

import { useQuery } from "@tanstack/react-query";

interface AnalyticsData {
  totalViews: number;
  viewsByContentType: Array<{
    contentType: string;
    _count: { id: number };
  }>;
  viewsByDay: Array<{
    date: Date;
    count: number;
  }>;
  topPosts: Array<{
    id: string;
    title: string;
    slug: string;
    views: number;
  }>;
}

export function useAnalytics(organizationSlug: string, days: number = 30) {
  return useQuery({
    queryKey: ["analytics", organizationSlug, days],
    queryFn: async (): Promise<AnalyticsData> => {
      const response = await fetch(`/api/organizations/${organizationSlug}/analytics?days=${days}`);
      if (!response.ok) {
        throw new Error("Failed to fetch analytics");
      }
      return response.json();
    },
  });
}
