// Petits formats d'affichage partagés
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function formatBudget(b: { currency?: string; min: number; max: number }, currency?: string): string {
  return `${b.currency ?? currency ?? ""} ${b.min} - ${b.max}`.trim();
}

export function initials(firstName?: string, lastName?: string): string {
  return `${(firstName || "").charAt(0)}${(lastName || "").charAt(0)}`.toUpperCase() || "?";
}
