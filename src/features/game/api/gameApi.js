import { apiRequest } from "../../../api/apiRequest";

export const saveMove = (gameId, playerId, symbol, location) =>
  apiRequest("/games/save", {
    method: "POST",
    body: { gameId, playerId, symbol, location },
  });

export const endGame = (gameId, playerId) =>
  apiRequest("/games/end", {
    method: "POST",
    body: { gameId, playerId },
  });
