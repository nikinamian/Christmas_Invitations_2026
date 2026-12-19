export type Guest = {
  id: string;
  name: string;
  createdAt: string;
};

const STORAGE_KEY = "squishy-christmas-nice-list";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function readLocalGuests(): Guest[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Guest[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (guest) =>
        guest &&
        typeof guest.id === "string" &&
        typeof guest.name === "string" &&
        typeof guest.createdAt === "string",
    );
  } catch {
    return [];
  }
}

export function writeLocalGuests(guests: Guest[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
}

export function normalizeName(name: string) {
  return name.trim().replace(/\s+/g, " ");
}

export function validateName(name: string): string | null {
  const cleaned = normalizeName(name);
  if (cleaned.length < 1) return "Write your name so Santa can find it.";
  if (cleaned.length > 32) return "Keep it to 32 letters or fewer.";
  if (!/^[\p{L}\p{N} .'-]+$/u.test(cleaned)) {
    return "Use letters, numbers, spaces, apostrophes, or hyphens.";
  }
  return null;
}

export function addLocalGuest(name: string): { guests: Guest[]; error?: string } {
  const error = validateName(name);
  if (error) return { guests: readLocalGuests(), error };

  const cleaned = normalizeName(name);
  const guests = readLocalGuests();
  const exists = guests.some(
    (guest) => guest.name.toLowerCase() === cleaned.toLowerCase(),
  );
  if (exists) {
    return { guests, error: "That name is already on the Nice List." };
  }
  if (guests.length >= 24) {
    return { guests, error: "The Nice List is full for this tiny party." };
  }

  const next = [
    ...guests,
    {
      id: crypto.randomUUID(),
      name: cleaned,
      createdAt: new Date().toISOString(),
    },
  ];
  writeLocalGuests(next);
  return { guests: next };
}
