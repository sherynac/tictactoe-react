import { apiRequest } from "../../../api/apiRequest";

export const saveMove = (gameId, playerId, symbol, location) =>
  apiRequest(`/games/${encodeURIComponent(gameId)}/moves`, {
    method: "POST",
    body: { playerId, symbol, location },
  });

export const endGame = (gameId, playerId) =>
  apiRequest(`/games/${encodeURIComponent(gameId)}/end`, {
    method: "POST",
    body: { playerId },
  });
