import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/hooks/useCollection";
import { useProfile } from "@/hooks/useProfile";
import { AIRCRAFT, CATALOG_VERSION, formatSL } from "@/lib/catalog";
import { interestLabel } from "@/lib/interests";
import ShareDialog from "@/components/ShareDialog";

export const Route = createFileRoute("/_authed/profil")({
  component: ProfilPage,
  head: () => ({ meta: [{ title: "Profil — Hangar France" }] }),
});

function ProfilPage() {
  const { user, logout } = useAuth();
  const { profile } = useProfile(user?.id);
  const { entries } = useCollection();

  const unlocked = entries.filter((entry) => entry.status === "debloque").length;
  const wishlist = entries.filter((entry) => entry.status === "wishlist");
  const wishlistTotal = wishlist.reduce((sum, entry) => sum + (entry.slCost ?? 0), 0);

  const initials = (user?.full_name || user?.email || "HF")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const interests = profile?.interests?.length ? profile.interests : ["aviation_militaire"];

  return (
    <div className="animate-rise-in">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-rust">Profil</p>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy font-heading text-xl font-semibold text-ivory">
          {initials}
        </div>
        <div className="min-w-0">
          <h1 className="truncate font-heading text-2xl font-semibold leading-tight text-navy">
            {user?.full_name || "Collectionneur"}
          </h1>
          <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
        </div>
      </div>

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
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Total SL</p>
          <p className="mt-1 font-heading text-base font-semibold leading-none text-navy">
            {formatSL(wishlistTotal)}
          </p>
        </div>
      </div>

      <section className="mt-6 rounded-xl border border-line bg-card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-navy/45">
            Centres d'intérêt
          </h2>
          <Link
            to="/bienvenue"
            className="inline-flex items-center gap-0.5 text-[10px] uppercase tracking-[0.12em] text-rust"
          >
            Modifier
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-line bg-ivory px-2.5 py-1 text-[11px] text-navy/70"
            >
              {interestLabel(interest)}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-3 rounded-xl border border-line bg-card p-4">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-navy/45">
          Partage
        </h2>
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
          Partagez vos statuts et favoris. Vos notes privées restent hors du lien.
        </p>
        <div className="mt-3">
          <ShareDialog entries={entries} />
        </div>
      </section>

      <button
        type="button"
        onClick={() => logout()}
        className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-navy/50 hover:text-rust"
      >
        <LogOut className="h-3.5 w-3.5" />
        Se déconnecter
      </button>

      <p className="mt-8 border-t border-line pt-4 text-[11px] text-muted-foreground">
        Catalogue {CATALOG_VERSION} · données relevées sur le wiki War Thunder.
      </p>
    </div>
  );
}