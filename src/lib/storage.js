// localStorage can throw (private mode, storage full) or hold broken data,
// so every read and write goes through these two functions.
export function readStorage(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Not saved. The app still works, it just won't remember this.
  }
}
