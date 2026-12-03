import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import AircraftCard from "@/components/AircraftCard";
import { useCollection } from "@/hooks/useCollection";
import { AIRCRAFT, CATALOG_VERSION, ROLES, displayName } from "@/lib/catalog";

export const Route = createFileRoute("/_site/")({
  component: HangarPage,
  head: () => ({
    meta: [
      { title: "Hangar — Hangar France" },
      {
        name: "description",
        content:
          "Recherchez et filtrez les 65 avions militaires français jouables dans War Thunder.",
      },
    ],
  }),
});

const RANKS = Array.from({ length: 9 }, (_, index) => index + 1);

function HangarPage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [rank, setRank] = useState("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const { entryFor } = useCollection();

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return AIRCRAFT.filter((aircraft) => {
      if (needle && !displayName(aircraft).toLowerCase().includes(needle)) return false;
      if (role !== "all" && aircraft.role !== role) return false;
      if (rank !== "all" && aircraft.rank !== Number(rank)) return false;
      if (freeOnly && aircraft.purchase.kind !== "free") return false;
      return true;
    });
  }, [query, role, rank, freeOnly]);

  return (
    <div className="animate-rise-in">
      <header>
        <div className="flex items-start justify-between gap-3">
          <p className="pt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-rust">
            Hangar France
          </p>
          <span className="rounded-full border border-line bg-card px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            Catalogue {CATALOG_VERSION}
          </span>
        </div>
        <h1 className="mt-3 font-heading text-[42px] font-semibold leading-[0.92] tracking-tight text-navy sm:text-5xl">
          Aviation militaire
          <br />
          <span className="text-rust">française</span>
        </h1>
        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground">
          {AIRCRAFT.length} avions de l'arbre français, du D.371 au Rafale M. BR, coût en
          Silver Lions et source wiki datée.
        </p>
      </header>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Rechercher un avion (D.520…)"
          aria-label="Rechercher un avion"
          className="h-12 w-full rounded-full border border-line bg-card pl-10 pr-4 text-sm text-navy placeholder:text-navy/35 focus:border-rust/40 focus:outline-none focus:ring-2 focus:ring-rust/10"
        />
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
        {ROLES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setRole(item.value)}
            className={`inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-xs transition-colors ${
              role === item.value
                ? "border-navy bg-navy text-ivory"
                : "border-line bg-card text-navy/60 hover:text-navy"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <select
          value={rank}
          onChange={(event) => setRank(event.target.value)}
          aria-label="Filtrer par rang"
          className="h-11 rounded-full border border-line bg-card px-3 text-xs text-navy focus:border-rust/40 focus:outline-none"
        >
          <option value="all">Tous les rangs</option>
          {RANKS.map((value) => (
            <option key={value} value={value}>
              Rang {value}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setFreeOnly((value) => !value)}
          className={`h-11 rounded-full border px-4 text-xs transition-colors ${
            freeOnly
              ? "border-rust bg-rust/10 text-rust"
              : "border-line bg-card text-navy/60 hover:text-navy"
          }`}
        >
          Gratuits
        </button>
        <span className="ml-auto text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          {results.length} avion{results.length > 1 ? "s" : ""}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-line bg-card/60 px-6 py-14 text-center">
          <p className="font-heading text-xl text-navy">Aucun avion ne correspond</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Essayez un autre nom, un autre rang, ou retirez les filtres.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {results.map((aircraft) => (
            <AircraftCard key={aircraft.id} aircraft={aircraft} entry={entryFor(aircraft.id)} />
          ))}
        </div>
      )}

      <p className="mt-8 border-t border-line pt-4 text-[11px] leading-relaxed text-muted-foreground">
        Données du catalogue {CATALOG_VERSION}, relevées le 3 décembre 2026 sur le wiki War
        Thunder.
      </p>
    </div>
  );
}