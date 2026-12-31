import { apiRequest } from "../../../api/apiRequest";

export const createPlayer = (playerName) =>
  apiRequest("/players", { method: "POST", body: { playerName } });
export const createRoom = (hostPlayerId) =>
  apiRequest("/rooms", { method: "POST", body: { hostPlayerId } });
export const findRoom = (roomKey) =>
  apiRequest(`/rooms?roomKey=${encodeURIComponent(roomKey)}`);
export const getRoom = (roomId, signal) =>
  apiRequest(`/rooms/${encodeURIComponent(roomId)}/watch`, { signal });
export const joinRoom = (roomId, playerId) =>
  apiRequest(`/rooms/${encodeURIComponent(roomId)}/join`, {
    method: "POST",
    body: { playerId },
  });

export const getScore = (roomId) =>
  apiRequest(`/rooms/${encodeURIComponent(roomId)}/score`);
export const leaveRoom = (roomId, playerId) =>
  apiRequest(`/rooms/${encodeURIComponent(roomId)}/leave`, {
    method: "POST",
    body: { playerId },
  });
export const requestRematch = (roomId, gameId, playerId) =>
  apiRequest(`/rooms/${encodeURIComponent(roomId)}/rematch`, {
    method: "POST",
    body: { gameId, playerId },
  });
