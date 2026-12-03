import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { profileQueryKey, saveProfile, useProfile } from "@/hooks/useProfile";
import { INTERESTS } from "@/lib/interests";

export const Route = createFileRoute("/_authed/bienvenue")({
  component: BienvenuePage,
  head: () => ({ meta: [{ title: "Bienvenue — Hangar France" }] }),
});

function BienvenuePage() {
  const { user } = Route.useRouteContext();
  const { profile, isLoading } = useProfile(user?.id);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [selected, setSelected] = useState(["aviation_militaire"]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile?.interests?.length) setSelected(profile.interests);
  }, [profile]);

  const toggle = (value) => {
    if (value === "aviation_militaire") return;
    setSelected((list) =>
      list.includes(value) ? list.filter((item) => item !== value) : [...list, value],
    );
  };

  const submit = async () => {
    setSaving(true);
    try {
      const interests = Array.from(new Set(["aviation_militaire", ...selected]));
      const saved = await saveProfile(profile, { interests, onboardingCompleted: true });
      queryClient.setQueryData(profileQueryKey(user?.id), {
        ...(profile ?? {}),
        ...(saved ?? {}),
        interests,
        onboardingCompleted: true,
      });
      await queryClient.invalidateQueries({ queryKey: profileQueryKey(user?.id) });
      navigate({ to: "/collection" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-rise-in">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-rust">
        Bienvenue
      </p>
      <h1 className="mt-3 font-heading text-[40px] font-semibold leading-[0.95] tracking-tight text-navy">
        Vos collections
      </h1>
      <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground">
        Hangar France suit les avions militaires français jouables dans War Thunder. Ajoutez les
        autres familles que vous collectionnez.
      </p>

      <div className="mt-6 space-y-2">
        {INTERESTS.map((interest) => {
          const active = interest.locked || selected.includes(interest.value);
          return (
            <button
              key={interest.value}
              type="button"
              onClick={() => toggle(interest.value)}
              disabled={interest.locked}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                active ? "border-navy bg-card" : "border-line bg-card/60 hover:border-navy/30"
              }`}
            >
              <span>
                <span className="block font-heading text-lg font-semibold leading-tight text-navy">
                  {interest.label}
                </span>
                <span className="block text-[11px] text-muted-foreground">{interest.hint}</span>
              </span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  active ? "border-navy bg-navy text-ivory" : "border-line"
                }`}
              >
                {active ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={saving || isLoading}
        className="mt-6 h-12 w-full rounded-xl bg-navy text-xs font-medium uppercase tracking-[0.16em] text-ivory disabled:opacity-60"
      >
        {saving ? "Enregistrement…" : profile?.onboardingCompleted ? "Enregistrer" : "Commencer"}
      </button>
    </div>
  );
}