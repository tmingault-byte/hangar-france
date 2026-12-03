import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plane } from "lucide-react";
import CollectionRow from "@/components/CollectionRow";
import ManualAircraftDialog from "@/components/ManualAircraftDialog";
import ShareDialog from "@/components/ShareDialog";
import SuggestionsPanel from "@/components/SuggestionsPanel";
import { useCollection } from "@/hooks/useCollection";
import { AIRCRAFT, CATALOG_VERSION, aircraftById, displayName, formatNumber, formatSL } from "@/lib/catalog";
import { STATUSES } from "@/lib/collection";

export const Route = createFileRoute("/_authed/collection")({
  component: CollectionPage,
  head: () => ({ meta: [{ title: "Ma collection — Hangar France" }] }),
});

const FILTERS = [
  { value: "all", label: "Toutes" },
  ...STATUSES.map((status) => ({ value: status.value, label: status.label })),
  { value: "favoris", label: "Favoris" },
];

function CollectionPage() {
  const { entries, isLoading, entryFor, saveStatus, toggleFavorite, removeEntry, addManual } =
    useCollection();
  const [filter, setFilter] = useState("all");

  const rows = useMemo(() => {
    return entries
      .map((entry) => ({
        entry,
        aircraft: entry.aircraftId ? aircraftById(entry.aircraftId) : null,
      }))
      .sort((a, b) => {
        const rankA = a.aircraft?.rank ?? a.entry.rank ?? 99;
        const rankB = b.aircraft?.rank ?? b.entry.rank ?? 99;
        if (rankA !== rankB) return rankA - rankB;
        return (a.aircraft ? displayName(a.aircraft) : a.entry.label ?? "").localeCompare(
          b.aircraft ? displayName(b.aircraft) : b.entry.label ?? "",
          "fr",
        );
      });
  }, [entries]);

  const priceOf = (row) => {
    if (row.aircraft) {
      return typeof row.aircraft.purchase.sl === "number" ? row.aircraft.purchase.sl : null;
    }
    return typeof row.entry.slCost === "number" ? row.entry.slCost : null;
  };

  const wishlist = rows.filter((row) => row.entry.status === "wishlist");
  const wishlistTotal = wishlist.reduce((sum, row) => sum + (priceOf(row) ?? 0), 0);
  const missingPrice = wishlist.filter((row) => priceOf(row) === null).length;
  const unlocked = rows.filter((row) => row.entry.status === "debloque").length;

  const visible = rows.filter((row) => {
    if (filter === "all") return true;
    if (filter === "favoris") return row.entry.favorite;
    return row.entry.status === filter;
  });

  const addSuggestion = (aircraft) =>
    saveStatus(aircraft.id, "a_debloquer", {
      rank: aircraft.rank,
      label: displayName(aircraft),
      imageUrl: aircraft.imageUrl,
      slCost: typeof aircraft.purchase.sl === "number" ? aircraft.purchase.sl : null,
    });

  return (
    <div className="animate-rise-in">
      <header>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-rust">
              Ma collection
            </p>
            <h1 className="mt-2 font-heading text-[38px] font-semibold leading-[0.95] tracking-tight text-navy">
              {rows.length} avion{rows.length > 1 ? "s" : ""} suivi{rows.length > 1 ? "s" : ""}
            </h1>
          </div>
          <div className="flex gap-1.5 pt-1">
            <ManualAircraftDialog onAdd={addManual} />
            <ShareDialog entries={entries} />
          </div>
        </div>
      </header>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Débloqués</p>
          <p className="mt-1 font-heading text-2xl font-semibold leading-none text-navy">
            {unlocked}
            <span className="text-sm font-normal text-navy/40"> / {AIRCRAFT.length}</span>
          </p>
        </div>
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Wishlist</p>
          <p className="mt-1 font-heading text-2xl font-semibold leading-none text-navy">
            {wishlist.length}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Sans prix</p>
          <p className="mt-1 font-heading text-2xl font-semibold leading-none text-rust">
            {missingPrice}
          </p>
        </div>
      </div>

      <div className="mt-2 rounded-xl border border-line bg-navy px-4 py-3 text-ivory">
        <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/55">
          Total Silver Lions wishlist
        </p>
        <p className="mt-0.5 font-heading text-2xl font-semibold leading-none">
          {formatSL(wishlistTotal)}
        </p>
        <p className="mt-1 text-[10px] text-ivory/50">
          {missingPrice === 0
            ? "Tous les avions de la wishlist ont un tarif connu."
            : `${missingPrice} avion${missingPrice > 1 ? "s" : ""} sans tarif SL (premium ou indisponible)`}
        </p>
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-xs transition-colors ${
              filter === item.value
                ? "border-navy bg-navy text-ivory"
                : "border-line bg-card text-navy/60 hover:text-navy"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="mt-4 space-y-2">
          {[0, 1, 2].map((key) => (
            <div key={key} className="h-20 animate-pulse rounded-xl bg-navy/5" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-line bg-card/60 px-6 py-12 text-center">
          <Plane className="mx-auto h-6 w-6 text-navy/20" strokeWidth={1.4} />
          <p className="mt-2 font-heading text-xl text-navy">
            {rows.length === 0 ? "Votre collection est vide" : "Aucun avion dans ce filtre"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {rows.length === 0
              ? "Ouvrez une fiche du hangar et choisissez un statut."
              : "Changez de filtre pour retrouver vos avions."}
          </p>
          {rows.length === 0 ? (
            <Link
              to="/"
              className="mt-4 inline-block rounded-full bg-navy px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ivory"
            >
              Parcourir le hangar
            </Link>
          ) : null}
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {visible.map(({ entry, aircraft }) => (
            <CollectionRow
              key={entry.id}
              entry={entry}
              aircraft={aircraft}
              onToggleFavorite={() => toggleFavorite(entry.aircraftId || entry.id)}
              onRemove={() => removeEntry(entry.id)}
            />
          ))}
        </div>
      )}

      <SuggestionsPanel entries={entries} onAdd={addSuggestion} />

      <p className="mt-8 border-t border-line pt-4 text-[11px] leading-relaxed text-muted-foreground">
        {formatNumber(AIRCRAFT.length)} avions au catalogue {CATALOG_VERSION}. Les notes privées
        restent sur votre compte et ne sont jamais incluses dans un partage.
      </p>
    </div>
  );
}