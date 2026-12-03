import { STATUSES, STATUS_ACTIVE } from "@/lib/collection";

export default function StatusPicker({ value, onChange, busy = false }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {STATUSES.map((status) => {
        const active = value === status.value;
        return (
          <button
            key={status.value}
            type="button"
            disabled={busy}
            onClick={() => onChange(status.value)}
            className={`flex h-11 items-center justify-center rounded-xl border px-2 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors disabled:opacity-60 ${
              active ? STATUS_ACTIVE[status.value] : "border-line bg-card text-navy/55 hover:text-navy"
            }`}
          >
            {status.label}
          </button>
        );
      })}
    </div>
  );
}