export function loadTableState(stateKey, storage = 'session') {
  if (typeof window === 'undefined' || !stateKey) return null;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    const raw = store.getItem(stateKey);
    const state = raw ? JSON.parse(raw) : null;
    return state && typeof state === 'object' && !Array.isArray(state) ? state : null;
  } catch {
    return null;
  }
}

export function saveTableState(stateKey, state, storage = 'session') {
  if (typeof window === 'undefined' || !stateKey) return;
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    store.setItem(stateKey, JSON.stringify(state));
  } catch {
    // Persistence is optional, including when browser privacy settings deny access.
  }
}
