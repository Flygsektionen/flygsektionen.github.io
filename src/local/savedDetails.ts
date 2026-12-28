// Remembers the user's own details in their browser, so they don't have to be typed every time.
// localStorage never leaves the device (a cookie would be sent to GitHub on every page load).
// It is shared by every site on the same github.io address, hence the "dvs:" prefix.
const STORAGE_KEY = 'dvs:savedDetails';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export type SavedDetails = {
  name: string;
  bankName: string;
  clearing: string;
  bankNum: string;
};

// Returns null if there is nothing usable. Details that are broken or unused for a year are deleted.
export function loadDetails(): SavedDetails | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;

    const saved = JSON.parse(raw);
    if (Date.now() - saved.savedAt < MAX_AGE_MS) {
      return {
        name: String(saved.name ?? ''),
        bankName: String(saved.bankName ?? ''),
        clearing: String(saved.clearing ?? ''),
        bankNum: String(saved.bankNum ?? ''),
      };
    }
  } catch {
    // Broken data, or storage is blocked by the browser
  }
  clearDetails();
  return null;
}

// Returns false if the browser doesn't allow saving
export function saveDetails(details: SavedDetails): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...details, savedAt: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

export function clearDetails(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked, so nothing can have been saved
  }
}
