import { AIRCRAFT, CATALOG_VERSION } from "@/data/catalog";

export { AIRCRAFT, CATALOG_VERSION };

export const ROLES = [
  { value: "all", label: "Tous" },
  { value: "fighter", label: "Chasseurs" },
  { value: "bomber", label: "Bombardiers" },
  { value: "strike_aircraft", label: "Assaut" },
];

const ROLE_LABELS = {
  fighter: "Chasseur",
  bomber: "Bombardier",
  strike_aircraft: "Assaut",
};

export function roleLabel(role) {
  return ROLE_LABELS[role] ?? "Avion";
}

// Certains noms du catalogue portent un marqueur de préfixe (␙, ▄) : on l'écarte à l'affichage.
export function displayName(aircraft) {
  return (aircraft?.name ?? "").replace(/^[^A-Za-z0-9]+/, "").trim();
}

export function formatNumber(value) {
  return new Intl.NumberFormat("fr-FR").format(value);
}

export function formatSL(value) {
  return `${formatNumber(value)} SL`;
}

export function formatBR(value) {
  return Number(value).toFixed(1).replace(".", ",");
}

// Prix affiché : « Gratuit » pour 0, mode d'obtention quand le prix est inconnu.
export function priceLabel(aircraft) {
  const { kind, sl } = aircraft.purchase;
  if (kind === "free" || sl === 0) return "Gratuit";
  if (typeof sl === "number") return formatSL(sl);
  if (kind === "premium") return "Premium";
  if (kind === "unavailable") return "Indisponible";
  return "Tarif inconnu";
}

export function priceKindLabel(aircraft) {
  const { kind } = aircraft.purchase;
  if (kind === "free") return "Gratuit";
  if (kind === "silver_lions") return "Achat en Silver Lions";
  if (kind === "premium") return "Premium";
  if (kind === "unavailable") return "Non disponible à l'achat";
  return "Tarif inconnu";
}

export function hasPrice(aircraft) {
  return typeof aircraft?.purchase?.sl === "number";
}

export function researchLabel(aircraft) {
  return typeof aircraft.rp === "number" ? `${formatNumber(aircraft.rp)} RP` : "Non communiqué";
}

export function aircraftById(id) {
  return AIRCRAFT.find((item) => item.id === id) ?? null;
}