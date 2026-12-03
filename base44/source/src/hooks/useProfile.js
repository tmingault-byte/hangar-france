import { queryOptions, useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

export function profileQueryKey(userId) {
  return ["profile", userId ?? "anon"];
}

export function profileQuery(userId) {
  return queryOptions({
    queryKey: profileQueryKey(userId),
    queryFn: async () => {
      const page = await base44.entities.Profile.filter({ created_by_id: userId }, { limit: 1 });
      return page?.items?.[0] ?? null;
    },
  });
}

export function useProfile(userId) {
  const { data, isLoading } = useQuery(profileQuery(userId));

  return { profile: data ?? null, isLoading: !!userId && isLoading };
}

export async function saveProfile(existing, patch) {
  if (existing) return base44.entities.Profile.update(existing.id, patch);
  return base44.entities.Profile.create(patch);
}