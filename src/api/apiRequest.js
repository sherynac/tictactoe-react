const baseUrl = (import.meta.env.VITE_API_URL || "/api/v1").replace(/\/$/, "");

export async function apiRequest(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(baseUrl + path, {
      method,
      signal,
      headers:
        body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Cannot connect to the game server. Please try again.");
  }
  const text = await response.text();
  let payload;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    throw new Error("The game server returned an unexpected response.");
  }
  if (!response.ok) {
    const error = new Error(
      payload?.fieldErrors?.[0]?.message ||
        payload?.message ||
        `Request failed (${response.status}).`,
    );
    error.status = response.status;
    throw error;
  }
  return payload?.data ?? payload;
}
