import { useMemo, useState } from "react";

export default function useHistory(games = [], sessionPlayerId = null) {
  const [mode, setMode] = useState("game");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedGame, setSelectedGame] = useState(null);
  const [page, setPage] = useState(1);
  const playerId = selectedPlayer?.id ?? sessionPlayerId;

  const players = useMemo(() => {
    const byId = new Map();
    games.forEach((game) => game.players.forEach((player, slot) => {
      const current = byId.get(player.id) ?? { ...player, games: 0, wins: 0 };
      current.games += 1;
      if (game.finished && game.winner === slot) current.wins += 1;
      byId.set(player.id, current);
    }));
    return [...byId.values()];
  }, [games]);

  const playerGames = useMemo(() =>
    playerId ? games.filter((game) => game.players.some((player) => player.id === playerId)) : games,
  [games, playerId]);

  function changeMode(next) {
    setMode(next);
    setSelectedGame(null);
    setPage(1);
  }
  function selectPlayer(player) {
    setSelectedPlayer(player.id === sessionPlayerId ? null : player);
    changeMode("game");
  }
  function openGame(game) {
    setSelectedGame(game);
  }
  function backFromDetail() {
    setSelectedGame(null);
  }

  const pageSize = 10;
  const items = mode === "player" ? players : playerGames;
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  return {
    mode, changeMode, selectedPlayer, playerId, selectedGame, selectPlayer, openGame, backFromDetail,
    items: items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    page: currentPage, pageCount, setPage,
  };
}
