import { useEffect, useState } from "react";
import * as api from "../api/historyApi";
import { historyGame } from "../historyGame";
import { readSession } from "../../../session/gameSession";

const PAGE_SIZE = 10;
const NO_PLAYER_MESSAGE = "Wala pang tusok, boss! — Play a game to see your game history";

function currentPlayer() {
  const player = readSession().player;
  return player ? { id: player.playerId, name: player.playerName } : null;
}

export default function useHistory() {
  const [mode, setMode] = useState("game");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedGame, setSelectedGame] = useState(null);
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (selectedGame) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      setLoading(true);
      setError("");
      setItems([]);
      try {
        let list = [];
        let count = 0;
        if (mode === "player") {
          const players = await api.getPlayerStats(signal);
          list = players.map((player) => ({
            id: player.playerId,
            name: player.playerName,
            games: player.games,
            wins: player.wins,
          }));
          count = list.length;
        } else if (selectedPlayer) {
          const result = await api.getPlayerGames(selectedPlayer.id, page, signal);
          list = result.games.map((game) => historyGame(game));
          count = result.total;
        }
        if (!signal.aborted) {
          setItems(list);
          setTotal(count);
        }
      } catch (err) {
        if (!signal.aborted) setError(err.message);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [mode, selectedPlayer, selectedGame, page, refresh]);

  function changeMode(next) {
    setMode(next);
    setSelectedPlayer(null);
    setSelectedGame(null);
    setPage(1);
  }
  function selectPlayer(player) {
    setSelectedPlayer(player);
    setMode("game");
    setPage(1);
  }
  const serverPaged = mode === "game" && !!selectedPlayer;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const emptyMessage = mode === "game" && !selectedPlayer ? NO_PLAYER_MESSAGE : "";

  return {
    mode, changeMode, selectedPlayer, selectedGame, selectPlayer, page, pageCount, setPage,
    items: serverPaged ? items : items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    loading, error, emptyMessage, retry: () => setRefresh((value) => value + 1),
    openGame: setSelectedGame, backFromDetail: () => setSelectedGame(null),
  };
}