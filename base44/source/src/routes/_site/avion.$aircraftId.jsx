import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ExternalLink, Star } from "lucide-react";
import AircraftImage from "@/components/AircraftImage";
import StatusPicker from "@/components/StatusPicker";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/hooks/useCollection";
import {
  aircraftById,
  displayName,
  formatBR,
  priceKindLabel,
  priceLabel,
  researchLabel,
  roleLabel,
} from "@/lib/catalog";
import { formatDateFr } from "@/lib/collection";

export const Route = createFileRoute("/_site/avion/$aircraftId")({
  component: AircraftPage,
});

function AircraftPage() {
  const { aircraftId } = Route.useParams();
  const aircraft = aircraftById(aircraftId);
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const { entryFor, saveStatus, toggleFavorite } = useCollection();

  if (!aircraft) {
    return (
      <div className="py-16 text-center">
        <p className="font-heading text-2xl text-navy">Avion introuvable</p>
        <p className="mt-1 text-sm text-muted-foreground">Cet identifiant n'est pas au catalogue.</p>
        <Link to="/" className="mt-5 inline-block text-xs uppercase tracking-[0.16em] text-rust">
          Retour au hangar
        </Link>
      </div>
    );
  }

  const entry = entryFor(aircraft.id);
  const name = displayName(aircraft);
  const collectionFields = {
    rank: aircraft.rank,
    label: name,
    imageUrl: aircraft.imageUrl,
    slCost: typeof aircraft.purchase.sl === "number" ? aircraft.purchase.sl : null,
  };

  return (
    <div className="animate-rise-in">
      <Link
        to="/"
        className="inline-flex h-11 items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-navy"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Hangar
      </Link>

      <div className="relative overflow-hidden rounded-2xl bg-navy">
        <div className="aspect-[16/10] w-full">
          <AircraftImage
            src={aircraft.imageUrl}
            alt={name}
            className="h-full w-full object-contain p-6"
          />
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/80 backdrop-blur">
            Rang {aircraft.rank}
          </span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/80 backdrop-blur">
            {roleLabel(aircraft.role)}
          </span>
        </div>
      </div>

      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-rust">
        {roleLabel(aircraft.role)} · Rang {aircraft.rank}
      </p>
      <h1 className="mt-1 font-heading text-[38px] font-semibold leading-none tracking-tight text-navy">
        {name}
      </h1>

      <div className="mt-4">
        {isLoadingAuth ? (
          <div className="h-[100px] animate-pulse rounded-xl bg-navy/5" />
        ) : isAuthenticated ? (
          <>
            <StatusPicker
              value={entry?.status}
              onChange={(status) => saveStatus(aircraft.id, status, collectionFields)}
            />
            <button
              type="button"
              onClick={() => toggleFavorite(aircraft.id, collectionFields)}
              aria-pressed={!!entry?.favorite}
              className={`mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                entry?.favorite
                  ? "border-rust/40 bg-rust/10 text-rust"
                  : "border-line bg-card text-navy/55 hover:text-navy"
              }`}
            >
              <Star
                className={`h-3.5 w-3.5 ${entry?.favorite ? "fill-rust text-rust" : ""}`}
                strokeWidth={1.7}
              />
              {entry?.favorite ? "Dans les favoris" : "Ajouter aux favoris"}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => navigateToLogin()}
            className="h-11 w-full rounded-xl bg-navy text-xs font-medium uppercase tracking-[0.14em] text-ivory"
          >
            Se connecter pour collectionner
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          { key: "AB", value: aircraft.br.ab },
          { key: "RB", value: aircraft.br.rb },
          { key: "SB", value: aircraft.br.sb },
        ].map((mode) => (
          <div key={mode.key} className="rounded-xl border border-line bg-card px-3 py-3 text-center">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              BR {mode.key}
            </p>
            <p className="mt-1 font-heading text-2xl font-semibold leading-none text-navy">
              {formatBR(mode.value)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Coût d'achat
          </p>
          <p className="mt-1 font-heading text-xl font-semibold leading-tight text-navy">
            {priceLabel(aircraft)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{priceKindLabel(aircraft)}</p>
        </div>
        <div className="rounded-xl border border-line bg-card px-3 py-3">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Recherche
          </p>
          <p className="mt-1 font-heading text-xl font-semibold leading-tight text-navy">
            {researchLabel(aircraft)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Points de recherche</p>
        </div>
      </div>

      <section className="mt-6 rounded-xl border border-line bg-card p-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Source</p>
        <a
          href={aircraft.source}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1.5 font-heading text-lg font-medium text-navy underline decoration-line decoration-1 underline-offset-4 hover:decoration-rust"
        >
          Wiki War Thunder
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Relevé le {formatDateFr(aircraft.checkedOn)} · catalogue {aircraft.id}
        </p>
      </section>
    </div>
  );
}