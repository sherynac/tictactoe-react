const KEY = "tictactoe-session";

export function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}") || {};
  } catch {
    return {};
  }
}

export function updateSession(patch) {
  const session = { ...readSession(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    /* Storage may be unavailable. */
  }
  return session;
}
