export const STATUSES = [
  { value: "debloque", label: "Débloqué" },
  { value: "a_debloquer", label: "À débloquer" },
  { value: "wishlist", label: "Wishlist" },
];

const STATUS_LABELS = {
  debloque: "Débloqué",
  a_debloquer: "À débloquer",
  wishlist: "Wishlist",
};

export function statusLabel(value) {
  return STATUS_LABELS[value] ?? "Non classé";
}

export const STATUS_BADGE = {
  debloque: "border-emerald-700/20 bg-emerald-700/10 text-emerald-900",
  a_debloquer: "border-navy/15 bg-navy/5 text-navy/70",
  wishlist: "border-rust/25 bg-rust/10 text-rust",
};

export const STATUS_ACTIVE = {
  debloque: "border-navy bg-navy text-ivory",
  a_debloquer: "border-navy/40 bg-card text-navy",
  wishlist: "border-rust bg-rust text-white",
};

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

// Date ISO (AAAA-MM-JJ) → « 3 décembre 2026 », sans dépendre du fuseau horaire.
export function formatDateFr(iso) {
  const [year, month, day] = String(iso ?? "").split("-").map(Number);
  if (!year || !month || !day) return iso ?? "";
  return `${day} ${MONTHS[month - 1]} ${year}`;
}