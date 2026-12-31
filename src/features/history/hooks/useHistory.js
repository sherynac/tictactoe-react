import { useEffect, useState } from "react";
import * as api from "../api/historyApi";
import { historyGame } from "../historyGame";
import { readSession } from "../../../session/gameSession";

const PAGE_SIZE = 10;

function currentPlayer() {
  const player = readSession().player;
  return player ? { id: player.playerId, name: player.playerName } : null;
}

export default function useHistory() {
  const [mode, setMode] = useState("game");
  const [selectedPlayer, setSelectedPlayer] = useState(currentPlayer);
  const [selectedGame, setSelectedGame] = useState(null);
  const [page, setPage] = useState(1);
  const [cache, setCache] = useState({});
  const [last, setLast] = useState(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [slow, setSlow] = useState(false);

  const playerId = selectedPlayer?.id;
  const group = mode === "player" ? "players" : `games:${playerId ?? ""}`;
  const key = mode === "player" ? group : `${group}:${page}`;

  // Use saved data, or keep the previous page on screen while the next one loads
  const shown = cache[key] ?? (last?.group === group ? last : null);
  const pending = !shown && !error;

  useEffect(() => {
    if (selectedGame) return;
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      setError("");
      try {
        let list = [];
        let total = 0;
        if (mode === "player") {
          const players = await api.getPlayerStats(signal);
          list = players.map((player) => ({
            id: player.playerId,
            name: player.playerName,
            games: player.games,
            wins: player.wins,
          }));
          total = list.length;
        } else if (playerId) {
          const result = await api.getPlayerGames(playerId, page, signal);
          list = result.games.map((game) => historyGame(game));
          total = result.total;
        }
        if (signal.aborted) return;
        const entry = { group, page, list, total };
        setCache((saved) => ({ ...saved, [key]: entry }));
        setLast(entry);
      } catch (err) {
        if (!signal.aborted) setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, [mode, playerId, page, group, key, selectedGame, refresh]);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setSlow(true), 300);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [pending]);

  function changeMode(next) {
    setMode(next);
    setSelectedPlayer(currentPlayer());
    setSelectedGame(null);
    setPage(1);
  }

  function selectPlayer(player) {
    setSelectedPlayer(player);
    setMode("game");
    setPage(1);
  }

  const list = shown?.list ?? [];

  return {
    mode,
    changeMode,
    selectedPlayer,
    selectedGame,
    selectPlayer,
    page,
    shownPage: mode === "player" ? page : (shown?.page ?? page),
    pageCount: Math.max(1, Math.ceil((shown?.total ?? 0) / PAGE_SIZE)),
    setPage,
    items:
      mode === "player"
        ? list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
        : list,
    pending,
    loading: pending && slow,
    error,
    retry: () => setRefresh((value) => value + 1),
    openGame: setSelectedGame,
    backFromDetail: () => setSelectedGame(null),
  };
}
