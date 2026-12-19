export type Guest = {
  id: string;
  name: string;
  createdAt: string;
};

const STORAGE_KEY = "squishy-christmas-nice-list";
const NAMESPACE = "christmas-summerholly-nice-list-2026";
const API = `https://mantledb.sh/v2/${NAMESPACE}`;
const LIST_API = `https://mantledb.sh/v2/list/${NAMESPACE}`;
const MAX_GUESTS = 24;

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
    return parsed.filter(isGuest);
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

export function nameKey(name: string) {
  return normalizeName(name).toLowerCase();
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

function isGuest(value: unknown): value is Guest {
  if (!value || typeof value !== "object") return false;
  const guest = value as Guest;
  return (
    typeof guest.id === "string" &&
    typeof guest.name === "string" &&
    typeof guest.createdAt === "string"
  );
}

function guestUrl(name: string) {
  return `${API}/guest/${encodeURIComponent(nameKey(name))}`;
}

function sortGuests(guests: Guest[]) {
  return [...guests].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

function hasName(guests: Guest[], name: string) {
  const key = nameKey(name);
  return guests.some((guest) => nameKey(guest.name) === key);
}

async function readGuestAtPath(path: string): Promise<Guest | null> {
  const encoded = path
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  const response = await fetch(`${API}/${encoded}`, { cache: "no-store" });
  if (!response.ok) return null;
  const data: unknown = await response.json();
  return isGuest(data) ? data : null;
}

export async function readSharedGuests(): Promise<Guest[]> {
  const response = await fetch(LIST_API, { cache: "no-store" });
  if (response.status === 404) return [];
  if (!response.ok) {
    throw new Error("The Nice List could not be reached.");
  }
  const payload = (await response.json()) as {
    entries?: Array<{ path?: unknown }>;
  };
  const paths = (payload.entries ?? [])
    .map((entry) => entry.path)
    .filter((path): path is string => typeof path === "string" && path.startsWith("guest/"));
  const guests = (await Promise.all(paths.map((path) => readGuestAtPath(path)))).filter(
    (guest): guest is Guest => guest !== null,
  );
  return sortGuests(guests);
}

async function nameTaken(name: string) {
  const response = await fetch(guestUrl(name), { cache: "no-store" });
  if (response.status === 404) return false;
  if (!response.ok) {
    throw new Error("The Nice List could not be reached.");
  }
  return true;
}

async function writeGuest(guest: Guest) {
  const response = await fetch(guestUrl(guest.name), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(guest),
  });
  if (!response.ok) {
    throw new Error("The Nice List could not save that name.");
  }
}

async function uploadMissingLocalGuests(shared: Guest[]) {
  const known = new Set(shared.map((guest) => nameKey(guest.name)));
  let count = shared.length;
  for (const guest of readLocalGuests()) {
    if (known.has(nameKey(guest.name))) continue;
    if (validateName(guest.name)) continue;
    if (count >= MAX_GUESTS) break;
    if (await nameTaken(guest.name)) {
      known.add(nameKey(guest.name));
      continue;
    }
    await writeGuest({
      id: guest.id || crypto.randomUUID(),
      name: normalizeName(guest.name),
      createdAt: guest.createdAt || new Date().toISOString(),
    });
    known.add(nameKey(guest.name));
    count += 1;
  }
  return readSharedGuests();
}

export async function loadSharedGuests(): Promise<Guest[]> {
  const shared = await readSharedGuests();
  const guests = await uploadMissingLocalGuests(shared);
  writeLocalGuests(guests);
  return guests;
}

export async function refreshSharedGuests(): Promise<Guest[]> {
  const guests = await readSharedGuests();
  writeLocalGuests(guests);
  return guests;
}

export async function addSharedGuest(
  name: string,
): Promise<{ guests: Guest[]; error?: string }> {
  const invalid = validateName(name);
  if (invalid) {
    try {
      return { guests: await refreshSharedGuests(), error: invalid };
    } catch {
      return { guests: readLocalGuests(), error: invalid };
    }
  }

  const cleaned = normalizeName(name);
  try {
    const guests = await loadSharedGuests();
    if (hasName(guests, cleaned) || (await nameTaken(cleaned))) {
      const latest = await refreshSharedGuests();
      return { guests: latest, error: "That name is already on the Nice List." };
    }
    if (guests.length >= MAX_GUESTS) {
      return { guests, error: "The Nice List is full for this gathering." };
    }

    const guest: Guest = {
      id: crypto.randomUUID(),
      name: cleaned,
      createdAt: new Date().toISOString(),
    };
    await writeGuest(guest);
    const latest = await refreshSharedGuests();
    if (!hasName(latest, cleaned)) {
      return {
        guests: latest,
        error: "The Nice List could not save that name. Try again.",
      };
    }
    return { guests: latest };
  } catch {
    return {
      guests: readLocalGuests(),
      error: "The Nice List could not be reached. Try again in a moment.",
    };
  }
}
