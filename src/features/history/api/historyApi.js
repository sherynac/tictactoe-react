import { apiRequest } from "../../../api/apiRequest";

const id = encodeURIComponent;
export const getPlayerStats = (signal) => apiRequest("/players", { signal });
export const getPlayerGames = (playerId, page, signal) =>
  apiRequest(`/players/${id(playerId)}/games?page=${page}`, { signal });
export const getGame = (gameId, signal) => apiRequest(`/games/${id(gameId)}`, { signal });
export const getReplay = (gameId, signal) => apiRequest(`/games/${id(gameId)}/replay`, { signal });

