import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import AircraftImage from "@/components/AircraftImage";
import { formatSL } from "@/lib/catalog";
import { STATUS_BADGE, statusLabel } from "@/lib/collection";

export const Route = createFileRoute("/partage/$token")({
  ssr: false,
  component: SharedCollectionPage,
  head: () => ({ meta: [{ title: "Collection partagée — Hangar France" }] }),
});

function SharedCollectionPage() {
  const { token } = Route.useParams();

  const { data: share, isLoading } = useQuery({
    queryKey: ["share", "token", token],
    queryFn: async () => {
      const page = await base44.entities.CollectionShare.filter({ token }, { limit: 1 });
      return page?.items?.[0] ?? null;
    },
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div className="h-24 animate-pulse rounded-xl bg-navy/5" />
      </div>
    );
  }

  if (!share) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="font-heading text-2xl text-navy">Lien introuvable</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Ce partage a été désactivé ou n'existe pas.
        </p>
        <Link to="/" className="mt-5 inline-block text-xs uppercase tracking-[0.16em] text-rust">
          Découvrir le hangar
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 pb-16 pt-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-rust">
        Collection partagée
      </p>
      <h1 className="mt-2 font-heading text-[38px] font-semibold leading-[0.95] tracking-tight text-navy">
        {share.ownerName}
      </h1>
      <p className="mt-2 text-xs text-muted-foreground">
        {share.items?.length ?? 0} avions · catalogue {share.catalogVersion} · notes privées non
        incluses
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Débloqués</p>
          <p className="mt-1 font-heading text-2xl font-semibold leading-none text-navy">
            {share.unlockedCount ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Wishlist</p>
          <p className="mt-1 font-heading text-2xl font-semibold leading-none text-navy">
            {share.wishlistCount ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Total SL</p>
          <p className="mt-1 font-heading text-base font-semibold leading-none text-navy">
            {formatSL(share.wishlistTotal ?? 0)}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {(share.items ?? []).map((item, index) => (
          <article
            key={`${item.aircraftId || item.label}-${index}`}
            className="flex items-center gap-3 rounded-xl border border-line bg-card p-2.5"
          >
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-navy">
              <AircraftImage
                src={item.imageUrl}
                alt={item.label}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-heading text-[17px] font-semibold leading-tight text-navy">
                {item.label}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                {item.rank ? `Rang ${item.rank} · ` : ""}
                {typeof item.slCost === "number" ? formatSL(item.slCost) : "Tarif inconnu"}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${STATUS_BADGE[item.status] ?? "border-line bg-ivory text-navy/60"}`}
            >
              {statusLabel(item.status)}
            </span>
          </article>
        ))}
      </div>

      <Link
        to="/"
        className="mt-8 inline-block text-[11px] uppercase tracking-[0.16em] text-rust"
      >
        Hangar France · parcourir le catalogue
      </Link>
    </div>
  );
}