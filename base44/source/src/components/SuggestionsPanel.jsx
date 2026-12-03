import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { AIRCRAFT, displayName, priceLabel, roleLabel } from "@/lib/catalog";
import { formatDateFr } from "@/lib/collection";

export default function SuggestionsPanel({ entries, onAdd }) {
  const [dismissed, setDismissed] = useState([]);
  const owned = new Set(entries.map((entry) => entry.aircraftId).filter(Boolean));

  const suggestions = AIRCRAFT.filter(
    (aircraft) => !owned.has(aircraft.id) && !dismissed.includes(aircraft.id),
  )
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3);

  if (suggestions.length === 0) return null;

  return (
    <section className="mt-7">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-navy/45">
          Compléments suggérés
        </h2>
        <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          À valider
        </span>
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
        Ces avions ne figurent pas encore dans votre collection. Si une variante précise vous
        manque, elle peut être absente du catalogue ou porter un autre nom sur le wiki. Chaque
        proposition indique sa source, et rien n'est ajouté sans votre validation.
      </p>

      <div className="mt-3 space-y-2">
        {suggestions.map((aircraft) => (
          <article
            key={aircraft.id}
            className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-card/70 p-3"
          >
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-heading text-base font-semibold text-navy">
                {displayName(aircraft)}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                {roleLabel(aircraft.role)} · R{aircraft.rank} · {priceLabel(aircraft)}
              </p>
              <a
                href={aircraft.source}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[10px] text-rust underline decoration-rust/30 underline-offset-2"
              >
                Source wiki · {formatDateFr(aircraft.checkedOn)}
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => onAdd(aircraft)}
              className="shrink-0 rounded-full bg-navy px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-ivory"
            >
              Ajouter
            </button>
            <button
              type="button"
              onClick={() => setDismissed((list) => [...list, aircraft.id])}
              aria-label="Ignorer cette suggestion"
              className="shrink-0 rounded-full p-1 text-navy/30 hover:text-navy"
            >
              <X className="h-4 w-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}