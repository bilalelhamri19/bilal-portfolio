import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  if (!date || !date.trim()) return "";

  const trimmed = date.trim();
  if (/^\d{4}$/.test(trimmed)) {
    return trimmed;
  }

  const parsed = new Date(
    /^\d{4}-\d{2}$/.test(trimmed) ? `${trimmed}-01T00:00:00` : trimmed
  );
  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("fr-FR", {
    month: "short",
    year: "numeric",
  });
}

export function formatDateRange(
  start: string,
  end: string | null | undefined,
  presentLabel = "Présent"
): string {
  const startDate = formatDate(start);
  const endDate = end ? formatDate(end) : "";

  if (!startDate && !endDate) return "";
  if (startDate && !endDate) {
    return end === null ? `${startDate} - ${presentLabel}` : startDate;
  }
  if (!startDate && endDate) return endDate;
  if (startDate === endDate) return startDate;

  return `${startDate} - ${endDate}`;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}
