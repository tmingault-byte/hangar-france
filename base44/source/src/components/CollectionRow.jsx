import { Lock, Star, Trash2 } from "lucide-react";
import AircraftImage from "@/components/AircraftImage";
import PrivatePhoto from "@/components/PrivatePhoto";
import { displayName, formatSL, priceLabel, roleLabel } from "@/lib/catalog";
import { STATUS_BADGE, statusLabel } from "@/lib/collection";

export default function CollectionRow({ entry, aircraft, onToggleFavorite, onRemove }) {
  const name = aircraft ? displayName(aircraft) : entry.label || "Avion ajouté";
  const price = aircraft
    ? priceLabel(aircraft)
    : typeof entry.slCost === "number"
      ? formatSL(entry.slCost)
      : "Tarif non renseigné";

  return (
    <article className="flex gap-3 rounded-xl border border-line bg-card p-2.5">
      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-navy">
        {entry.photoUri ? (
          <PrivatePhoto fileUri={entry.photoUri} alt={name} className="h-full w-full object-cover" />
        ) : (
          <AircraftImage
            src={aircraft?.imageUrl}
            alt={name}
            className="h-full w-full object-contain p-1.5"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-[17px] font-semibold leading-tight text-navy">
              {name}
            </h3>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              {aircraft ? `${roleLabel(aircraft.role)} · R${aircraft.rank}` : "Ajout manuel"}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={entry.favorite ? "Retirer des favoris" : "Marquer comme favori"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy/30 transition-colors hover:text-rust"
            >
              <Star
                className={`h-4 w-4 ${entry.favorite ? "fill-rust text-rust" : ""}`}
                strokeWidth={1.7}
              />
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label="Retirer de ma collection"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy/25 transition-colors hover:text-rust"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${STATUS_BADGE[entry.status]}`}
          >
            {statusLabel(entry.status)}
          </span>
          <span className="font-heading text-xs font-medium text-navy/70">{price}</span>
        </div>

        {entry.notes ? (
          <p className="mt-1.5 flex items-start gap-1 text-[11px] leading-snug text-muted-foreground">
            <Lock className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={1.8} />
            <span className="line-clamp-2">{entry.notes}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}