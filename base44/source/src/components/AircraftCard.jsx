import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import AircraftImage from "@/components/AircraftImage";
import { displayName, formatBR, priceLabel, roleLabel } from "@/lib/catalog";
import { STATUS_BADGE, statusLabel } from "@/lib/collection";

export default function AircraftCard({ aircraft, entry }) {
  const free = aircraft.purchase.kind === "free" || aircraft.purchase.sl === 0;

  return (
    <Link to="/avion/$aircraftId" params={{ aircraftId: aircraft.id }} className="group block">
      <article className="overflow-hidden rounded-xl border border-line bg-card shadow-card transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lift">
        <div className="relative aspect-[4/3] bg-navy">
          <AircraftImage
            src={aircraft.imageUrl}
            alt={displayName(aircraft)}
            className="absolute inset-0 h-full w-full object-contain p-3"
          />
          <span className="absolute left-2 top-2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/75 backdrop-blur">
            R{aircraft.rank}
          </span>
        </div>
        <div className="p-3">
          <h3 className="truncate font-heading text-[19px] font-semibold leading-tight text-navy">
            {displayName(aircraft)}
          </h3>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {roleLabel(aircraft.role)} · RB {formatBR(aircraft.br.rb)}
          </p>
          <p
            className={`mt-2 font-heading text-sm font-medium ${
              free ? "text-rust" : "text-navy/80"
            }`}
          >
            {priceLabel(aircraft)}
          </p>
          {entry ? (
            <div className="mt-1.5 flex items-center gap-1">
              <span
                className={`rounded-full border px-1.5 py-0.5 text-[9px] uppercase tracking-[0.08em] ${STATUS_BADGE[entry.status]}`}
              >
                {statusLabel(entry.status)}
              </span>
              {entry.favorite ? (
                <Star className="h-3 w-3 shrink-0 fill-rust text-rust" aria-label="Favori" />
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </Link>
  );
}