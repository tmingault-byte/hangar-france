import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export function collectionQueryKey(userId) {
  return ["collection", userId ?? "anon"];
}

export function useCollection() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = collectionQueryKey(user?.id);

  const { data: entries = [], isLoading } = useQuery({
    queryKey,
    enabled: !!user,
    queryFn: async () => {
      const page = await base44.entities.CollectionEntry.filter(
        { created_by_id: user.id },
        { sort: "-created_date", limit: 300 },
      );
      return page?.items ?? [];
    },
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey });

  const entryFor = (aircraftId) => entries.find((entry) => entry.aircraftId === aircraftId) ?? null;

  const saveStatus = async (aircraftId, status, extra = {}) => {
    const existing = entryFor(aircraftId);
    if (existing) {
      await base44.entities.CollectionEntry.update(existing.id, { status, ...extra });
    } else {
      await base44.entities.CollectionEntry.create({ aircraftId, status, favorite: false, ...extra });
    }
    await refresh();
  };

  const toggleFavorite = async (aircraftId, extra = {}) => {
    const existing = entryFor(aircraftId);
    if (existing) {
      await base44.entities.CollectionEntry.update(existing.id, { favorite: !existing.favorite });
    } else {
      await base44.entities.CollectionEntry.create({
        aircraftId,
        status: "a_debloquer",
        favorite: true,
        ...extra,
      });
    }
    await refresh();
  };

  const updateEntry = async (id, patch) => {
    await base44.entities.CollectionEntry.update(id, patch);
    await refresh();
  };

  const removeEntry = async (id) => {
    await base44.entities.CollectionEntry.delete(id);
    await refresh();
  };

  const addManual = async (payload) => {
    await base44.entities.CollectionEntry.create({ isManual: true, favorite: false, ...payload });
    await refresh();
  };

  return {
    entries,
    isLoading: !!user && isLoading,
    entryFor,
    saveStatus,
    toggleFavorite,
    updateEntry,
    removeEntry,
    addManual,
    refresh,
  };
}