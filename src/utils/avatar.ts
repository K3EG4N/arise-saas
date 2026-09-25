const AVATAR_COLOR_PAIRS = [
  { bg: "#FDEDEE", text: "#D97583" }, // rosa
  { bg: "#FDF1E7", text: "#E0975C" }, // naranja
  { bg: "#FEF9E3", text: "#D4AC3F" }, // amarillo
  { bg: "#EDF6EA", text: "#7FAE6B" }, // verde
  { bg: "#E8F4F3", text: "#5CACA0" }, // teal
  { bg: "#EAF1FB", text: "#6FA0D6" }, // azul
  { bg: "#F1EEFB", text: "#A18FDB" }, // violeta
  { bg: "#F9EDF6", text: "#C687B8" }, // rosa-violeta
] as const;

export function getInitials(name: string): string {
  const parts = name.trim().split(" ").filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[2]?.[0] ?? "")).toUpperCase();
}

export function getAvatarColors(name: string): { bg: string; text: string } {
  const hash = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return AVATAR_COLOR_PAIRS[hash % AVATAR_COLOR_PAIRS.length];
}
