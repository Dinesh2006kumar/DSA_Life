export const STORAGE_KEYS = {
  THEME: "dsa_theme",
  BOOKMARKS: "dsa_bookmarks",
  PROGRESS: "dsa_tree_roadmap_progress",
};

const SYNC_EVENT = "dsa-storage-sync";

function notifyStorageSync(key) {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key } }));
  } catch {
    // Ignore environments without CustomEvent support
  }
}

export function readStorageString(key, fallback = "") {
  if (typeof window === "undefined") return fallback;
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorageString(key, value) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(key, String(value));
    notifyStorageSync(key);
    return true;
  } catch {
    return false;
  }
}

export function readStorageJSON(key, fallback = null) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorageJSON(key, value) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    notifyStorageSync(key);
    return true;
  } catch {
    return false;
  }
}

export function removeStorageKey(key) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.removeItem(key);
    notifyStorageSync(key);
    return true;
  } catch {
    return false;
  }
}

/** Subscribe to both cross-tab `storage` events and same-tab storage updates. */
export function subscribeStorageKey(key, callback) {
  if (typeof window === "undefined") return () => {};

  const onStorage = (e) => {
    if (e.key === null || e.key === key) callback();
  };
  const onLocalSync = (e) => {
    if (e.detail?.key === key) callback();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(SYNC_EVENT, onLocalSync);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SYNC_EVENT, onLocalSync);
  };
}

// --- Bookmarks Domain Operations ---

export function sanitizeBookmarks(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const clean = [];
  for (const item of list) {
    if (
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      item.id.trim() &&
      typeof item.href === "string" &&
      item.href.startsWith("/") &&
      !seen.has(item.id)
    ) {
      seen.add(item.id);
      clean.push({
        id: item.id,
        title: typeof item.title === "string" ? item.title : item.id,
        category: typeof item.category === "string" ? item.category : "DSA",
        href: item.href,
      });
    }
  }
  return clean;
}

export function getBookmarks() {
  return sanitizeBookmarks(readStorageJSON(STORAGE_KEYS.BOOKMARKS, []));
}

export function toggleBookmarkItem(item) {
  const current = getBookmarks();
  const exists = current.some((b) => b.id === item?.id);
  const updated = exists
    ? current.filter((b) => b.id !== item.id)
    : sanitizeBookmarks([...current, item]);
  writeStorageJSON(STORAGE_KEYS.BOOKMARKS, updated);
  return { bookmarks: updated, isBookmarked: !exists };
}

export function removeBookmarkItem(id) {
  const updated = getBookmarks().filter((b) => b.id !== id);
  writeStorageJSON(STORAGE_KEYS.BOOKMARKS, updated);
  return updated;
}

export function clearBookmarks() {
  removeStorageKey(STORAGE_KEYS.BOOKMARKS);
  return [];
}

// --- Learning Progress Domain Operations ---

export function sanitizeProgressMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof k === "string" && k.trim() && Boolean(v)) {
      clean[k] = true;
    }
  }
  return clean;
}

export function getProgressMap() {
  return sanitizeProgressMap(readStorageJSON(STORAGE_KEYS.PROGRESS, {}));
}

export function toggleProgressItem(subtopicId, nextValue) {
  const current = getProgressMap();
  const next = typeof nextValue === "boolean" ? nextValue : !current[subtopicId];
  const updated = { ...current };
  if (next) {
    updated[subtopicId] = true;
  } else {
    delete updated[subtopicId];
  }
  writeStorageJSON(STORAGE_KEYS.PROGRESS, updated);
  return { progress: updated, isCompleted: next };
}

export function clearProgressMap() {
  removeStorageKey(STORAGE_KEYS.PROGRESS);
  return {};
}
