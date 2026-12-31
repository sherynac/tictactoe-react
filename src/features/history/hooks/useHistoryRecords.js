import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "tictactoe-local-history";

function readRecords() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(stored)
      ? stored.filter(
          (game) =>
            game &&
            typeof game.id === "string" &&
            Array.isArray(game.players) &&
            game.players.length === 2 &&
            game.players.every(
              (player) =>
                player &&
                typeof player.name === "string" &&
                typeof player.id === "string",
            ) &&
            Array.isArray(game.moves) &&
            game.moves.every(
              (move) =>
                move &&
                Number.isInteger(move.index) &&
                move.index >= 0 &&
                move.index < 9 &&
                (move.player === 0 || move.player === 1),
            ),
        )
      : [];
  } catch {
    return [];
  }
}

export default function useHistoryRecords() {
  const [games, setGames] = useState(readRecords);
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(games));
    } catch {
      // Keep the records in memory if browser storage is unavailable.
    }
  }, [games]);

  const saveGame = useCallback((game) => {
    setGames((current) =>
      current.some((item) => item.id === game.id)
        ? current
        : [game, ...current],
    );
  }, []);

  return { games, saveGame };
}
