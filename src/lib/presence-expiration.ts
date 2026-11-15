/** Shared duration choices; null keeps a worker-controlled presence running. */
export const PRESENCE_DURATIONS = [
  { label: "30 minutes", seconds: 1800 },
  { label: "1 hour", seconds: 3600 },
  { label: "4 hours", seconds: 14400 },
  { label: "12 hours", seconds: 43200 },
  { label: "24 hours", seconds: 86400 },
  { label: "7 days", seconds: 604800 },
  { label: "Never", seconds: null },
] as const;

export function validateExpiration(seconds?: number | null): number | null {
  if (seconds == null) return null;
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 60 || seconds > 604800) {
    throw new Error("Invalid expiration.");
  }
  return Math.round(seconds);
}

export function presenceExpired(expiresAt: string | null | undefined, now = Date.now()): boolean {
  return expiresAt != null && new Date(expiresAt).getTime() <= now;
}