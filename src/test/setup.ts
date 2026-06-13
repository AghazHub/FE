import "@testing-library/jest-dom/vitest";

function createStorageMock() {
  const store = new Map<string, string>();

  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };
}

function ensureStorage<K extends "localStorage" | "sessionStorage">(
  target: Window | typeof globalThis,
  storageKey: K,
) {
  const existingStorage = target[storageKey];
  if (
    existingStorage &&
    typeof existingStorage.getItem === "function" &&
    typeof existingStorage.setItem === "function" &&
    typeof existingStorage.clear === "function"
  ) {
    return;
  }

  Object.defineProperty(target, storageKey, {
    value: createStorageMock(),
    configurable: true,
  });
}

ensureStorage(globalThis, "localStorage");
ensureStorage(globalThis, "sessionStorage");

if (!globalThis.ResizeObserver) {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  Object.defineProperty(globalThis, "ResizeObserver", {
    value: ResizeObserverMock,
    configurable: true,
  });
}

if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

ensureStorage(window, "localStorage");
ensureStorage(window, "sessionStorage");
