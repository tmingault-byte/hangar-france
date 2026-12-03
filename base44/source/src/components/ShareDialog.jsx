import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, Link2, Lock, Share2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/AuthContext";
import { CATALOG_VERSION, aircraftById, displayName } from "@/lib/catalog";

function buildSharePayload(entries, user) {
  const items = entries.map((entry) => {
    const aircraft = entry.aircraftId ? aircraftById(entry.aircraftId) : null;
    return {
      aircraftId: entry.aircraftId ?? "",
      label: aircraft ? displayName(aircraft) : entry.label ?? "Ajout manuel",
      status: entry.status,
      favorite: !!entry.favorite,
      rank: aircraft?.rank ?? entry.rank ?? 0,
      imageUrl: aircraft?.imageUrl ?? "",
      slCost:
        typeof aircraft?.purchase?.sl === "number"
          ? aircraft.purchase.sl
          : typeof entry.slCost === "number"
            ? entry.slCost
            : null,
    };
  });

  const wishlist = items.filter((item) => item.status === "wishlist");
  return {
    ownerName: user?.full_name || user?.email || "Collectionneur",
    catalogVersion: CATALOG_VERSION,
    items,
    unlockedCount: items.filter((item) => item.status === "debloque").length,
    wishlistCount: wishlist.length,
    wishlistTotal: wishlist.reduce((sum, item) => sum + (item.slCost ?? 0), 0),
    missingPriceCount: wishlist.filter((item) => item.slCost === null).length,
  };
}

function randomToken() {
  const bytes = new Uint8Array(9);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export default function ShareDialog({ entries }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const queryKey = ["share", user?.id ?? "anon"];

  const { data: share = null } = useQuery({
    queryKey,
    enabled: !!user && open,
    queryFn: async () => {
      const page = await base44.entities.CollectionShare.filter(
        { created_by_id: user.id },
        { sort: "-created_date", limit: 1 },
      );
      return page?.items?.[0] ?? null;
    },
  });

  const shareUrl = share?.token && typeof window !== "undefined"
    ? `${window.location.origin}/partage/${share.token}`
    : "";

  const publish = async () => {
    setBusy(true);
    try {
      const payload = buildSharePayload(entries, user);
      if (share) {
        await base44.entities.CollectionShare.update(share.id, payload);
      } else {
        await base44.entities.CollectionShare.create({ token: randomToken(), ...payload });
      }
      await queryClient.invalidateQueries({ queryKey });
      toast.success(share ? "Lien de partage mis à jour" : "Lien de partage créé");
    } catch (err) {
      toast.error(err?.message ?? "Le partage a échoué");
    } finally {
      setBusy(false);
    }
  };

  const stopSharing = async () => {
    if (!share) return;
    setBusy(true);
    try {
      await base44.entities.CollectionShare.delete(share.id);
      await queryClient.invalidateQueries({ queryKey });
      toast.success("Partage désactivé");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Lien copié");
    } catch {
      toast.error("Copie impossible sur cet appareil");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-navy/20 bg-card px-3.5 text-[11px] uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy/40"
        >
          <Share2 className="h-3.5 w-3.5" />
          Partager
        </button>
      </DialogTrigger>
      <DialogContent className="border-line bg-ivory sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-navy">Partager ma collection</DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
            Un lien public avec vos statuts et vos favoris.
          </DialogDescription>
        </DialogHeader>

        <p className="flex items-start gap-2 rounded-lg border border-line bg-card p-3 text-[11px] leading-relaxed text-navy/70">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rust" />
          Vos notes privées, vos photos personnelles et vos prix saisis à la main ne sont jamais
          inclus dans le partage.
        </p>

        {shareUrl ? (
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-2">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-navy/40" />
              <span className="truncate text-[11px] text-navy/70">{shareUrl}</span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy text-[11px] uppercase tracking-[0.12em] text-ivory"
              >
                <Copy className="h-3.5 w-3.5" />
                Copier
              </button>
              <button
                type="button"
                onClick={publish}
                disabled={busy}
                className="h-10 flex-1 rounded-lg border border-navy/20 bg-card text-[11px] uppercase tracking-[0.12em] text-navy disabled:opacity-60"
              >
                Actualiser
              </button>
            </div>
            <button
              type="button"
              onClick={stopSharing}
              disabled={busy}
              className="w-full text-center text-[10px] uppercase tracking-[0.12em] text-rust/80 hover:text-rust"
            >
              Désactiver le partage
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={publish}
            disabled={busy || entries.length === 0}
            className="mt-3 h-11 w-full rounded-lg bg-navy text-[11px] uppercase tracking-[0.14em] text-ivory disabled:opacity-50"
          >
            {busy ? "Création…" : entries.length === 0 ? "Collection vide" : "Créer le lien"}
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
}