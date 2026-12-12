import test from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEYS,
  readStorageJSON,
  writeStorageJSON,
  sanitizeBookmarks,
  sanitizeProgressMap,
  getBookmarks,
  toggleBookmarkItem,
  removeBookmarkItem,
  clearBookmarks,
  getProgressMap,
  toggleProgressItem,
  clearProgressMap,
  subscribeStorageKey,
} from "../lib/storage.js";

function createMockWindow({ throwOnSet = false } = {}) {
  const store = new Map();
  const listeners = new Map();

  const win = {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(event) {
      for (const fn of listeners.get(event.type) || []) {
        fn(event);
      }
    },
  };

  const storage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => {
      if (throwOnSet) throw new Error("QuotaExceededError");
      store.set(k, String(v));
    },
    removeItem: (k) => store.delete(k),
  };

  return { win, storage, store };
}

test("Storage helpers are SSR-safe when window is undefined", () => {
  assert.deepEqual(readStorageJSON("any_key", []), []);
  assert.equal(writeStorageJSON("any_key", { a: 1 }), false);
  assert.deepEqual(getBookmarks(), []);
  assert.deepEqual(getProgressMap(), {});
});

test("sanitizeBookmarks and sanitizeProgressMap handle corrupted, duplicate, and invalid data", () => {
  assert.deepEqual(sanitizeBookmarks(null), []);
  assert.deepEqual(sanitizeBookmarks({ not: "an array" }), []);
  assert.deepEqual(
    sanitizeBookmarks([
      null,
      { id: "", href: "/arrays/two-pointers" },
      { id: "bad-url", href: "javascript:alert(1)" },
      { id: "two-pointers", title: "Two Pointers", category: "Arrays", href: "/arrays/two-pointers" },
      { id: "two-pointers", title: "Duplicate", category: "Arrays", href: "/arrays/two-pointers" },
    ]),
    [{ id: "two-pointers", title: "Two Pointers", category: "Arrays", href: "/arrays/two-pointers" }]
  );

  assert.deepEqual(sanitizeProgressMap(null), {});
  assert.deepEqual(sanitizeProgressMap(["not", "object"]), {});
  assert.deepEqual(
    sanitizeProgressMap({ "arr-1": true, "arr-2": false, "": true, "arr-3": 1 }),
    { "arr-1": true, "arr-3": true }
  );
});

test("Bookmarks and progress persist, deduplicate, sync, and handle quota/corrupt storage", () => {
  const { win, storage, store } = createMockWindow();
  globalThis.window = win;
  globalThis.localStorage = storage;
  globalThis.CustomEvent = class CustomEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
    }
  };

  try {
    // Corrupted JSON fallback
    store.set(STORAGE_KEYS.BOOKMARKS, "{corrupt-json");
    assert.deepEqual(getBookmarks(), []);

    let syncCount = 0;
    const unsub = subscribeStorageKey(STORAGE_KEYS.BOOKMARKS, () => {
      syncCount++;
    });

    const addRes = toggleBookmarkItem({
      id: "binary-search",
      title: "Binary Search",
      category: "Searching",
      href: "/searching/binary-search",
    });
    assert.equal(addRes.isBookmarked, true);
    assert.equal(getBookmarks().length, 1);
    assert.equal(syncCount, 1);

    removeBookmarkItem("binary-search");
    assert.equal(getBookmarks().length, 0);
    clearBookmarks();
    unsub();

    // Progress toggle & clear
    const p1 = toggleProgressItem("arr-two-pointers");
    assert.equal(p1.isCompleted, true);
    assert.deepEqual(getProgressMap(), { "arr-two-pointers": true });

    const p2 = toggleProgressItem("arr-two-pointers");
    assert.equal(p2.isCompleted, false);
    assert.deepEqual(getProgressMap(), {});

    toggleProgressItem("arr-sliding-window", true);
    assert.deepEqual(clearProgressMap(), {});

    // QuotaExceededError safety
    const quotaMock = createMockWindow({ throwOnSet: true });
    globalThis.localStorage = quotaMock.storage;
    assert.equal(writeStorageJSON(STORAGE_KEYS.PROGRESS, { x: true }), false);
  } finally {
    delete globalThis.window;
    delete globalThis.localStorage;
    delete globalThis.CustomEvent;
  }
});
