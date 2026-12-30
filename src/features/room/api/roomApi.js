import { apiRequest } from "../../../api/apiRequest";

export const createPlayer = (playerName) =>
  apiRequest("/players", { method: "POST", body: { playerName } });
export const createRoom = (hostPlayerId) =>
  apiRequest("/rooms", { method: "POST", body: { hostPlayerId } });
export const joinRoom = (roomKey, playerId) =>
  apiRequest(`/rooms/${encodeURIComponent(roomKey)}/join`, { method: "POST", body: { playerId } });
export const watchRoom = (roomKey) =>
  apiRequest(`/rooms/${encodeURIComponent(roomKey)}`);
