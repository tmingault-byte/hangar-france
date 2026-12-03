export const INTERESTS = [
  {
    value: "aviation_militaire",
    label: "Aviation militaire",
    hint: "Collection principale",
    locked: true,
  },
  { value: "calculatrices", label: "Calculatrices", hint: "Machines et séries" },
  { value: "synthetiseurs", label: "Synthétiseurs", hint: "Analogiques et numériques" },
  { value: "consoles_jeux", label: "Consoles de jeux", hint: "De la 8-bit à aujourd'hui" },
  { value: "ordinateurs", label: "Ordinateurs", hint: "Micro-informatique" },
];

export function interestLabel(value) {
  return INTERESTS.find((item) => item.value === value)?.label ?? value;
}