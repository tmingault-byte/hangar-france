import { Link, useRouterState } from "@tanstack/react-router";
import { Plane, BookMarked, UserRound } from "lucide-react";

const TABS = [
  { to: "/", label: "Hangar", icon: Plane },
  { to: "/collection", label: "Collection", icon: BookMarked },
  { to: "/profil", label: "Profil", icon: UserRound },
];

export default function TabBar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-stretch">
        {TABS.map((tab) => {
          const active = tab.to === "/" ? pathname === "/" : pathname.startsWith(tab.to);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                active ? "text-rust" : "text-navy/45 hover:text-navy/70"
              }`}
            >
              <span
                className={`absolute top-0 h-[2px] w-8 rounded-full transition-opacity ${
                  active ? "bg-rust opacity-100" : "opacity-0"
                }`}
              />
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2 : 1.6} />
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}