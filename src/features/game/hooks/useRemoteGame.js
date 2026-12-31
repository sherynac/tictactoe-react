import { useEffect, useRef, useState } from "react";
import useRoomSubscription from "../../../api/useRoomSubscription";
import { updateSession, readSession } from "../../../session/gameSession";
import { getRoom } from "../../room/api/roomApi";
import { endGame, saveMove } from "../api/gameApi";

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function toBoard(cells = []) {
  return Array.from({ length: 9 }, (_, i) =>
    cells[i] === "X" ? 0 : cells[i] === "O" ? 1 : null,
  );
}

function initialSnapshot(info, savedMoves = null, savedCanRecord = false) {
  const board = toBoard(info?.board);
  return {
    info,
    moves: savedMoves ?? [],
    canRecord: savedMoves
      ? savedCanRecord
      : board.every((cell) => cell === null),
  };
}

export default function useRemoteGame(room) {
  const [snapshot, setSnapshot] = useState(() =>
    initialSnapshot(room.game, room.observedMoves, room.canRecord),
  );
  const [sending, setSending] = useState(false);
  const [ending, setEnding] = useState(false);
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [rematchEvent, setRematchEvent] = useState(null);
  const [leftPlayerId, setLeftPlayerId] = useState(null);
  const sendingRef = useRef(false);
  const active = useRef(true);

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);

  function applyGame(info) {
    if (!info?.gameId || !active.current) return;
    const timestamp = new Date().toISOString();
    setSnapshot((previous) => {
      if (previous.info?.gameId !== info.gameId) return initialSnapshot(info);
      const before = toBoard(previous.info.board);
      const after = toBoard(info.board);
      const beforeCount = before.filter((cell) => cell !== null).length;
      const afterCount = after.filter((cell) => cell !== null).length;
      if (afterCount < beforeCount) return previous;
      if (
        previous.info.status !== "IN_PROGRESS" &&
        info.status === "IN_PROGRESS"
      )
        return previous;
      const added = after.flatMap((player, index) =>
        before[index] === null && player !== null
          ? [{ index, player, datesave: timestamp }]
          : [],
      );
      return {
        info,
        moves: [...previous.moves, ...added],
        canRecord: previous.canRecord && added.length <= 1,
      };
    });
  }

  async function refresh() {
    if (room.role !== "spectator") return;
    try {
      const data = await getRoom(room.roomId);
      applyGame(data.game);
    } catch (err) {
      if (active.current) setError(err.message);
    }
  }

  // Catch up once when a spectator returns to the tab.
  const gameId = snapshot.info?.gameId;
  const gameStatus = snapshot.info?.status;
  useEffect(() => {
    if (room.role !== "spectator" || !gameId || gameStatus !== "IN_PROGRESS")
      return;
    function onVisible() {
      if (document.visibilityState === "visible") refresh();
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [gameId, gameStatus, room.roomId, room.role]);
  const connected = useRoomSubscription(room.roomId, {
    onGame: applyGame,
    onRematch: setRematchEvent,
    onPresence: (event) => {
      if (event.type === "PLAYER_LEFT" && event.playerId !== room.playerId)
        setLeftPlayerId(event.playerId);
    },
    onConnected: refresh,
    onError: (event) => {
      if (!event.playerId || event.playerId === room.playerId)
        setError(event.message || "Move rejected.");
    },
  });

  useEffect(() => {
    if (!snapshot.info || (room.role === "spectator" && !readSession().room))
      return;
    const saved = readSession().room;
    if (saved?.roomId === room.roomId)
      updateSession({
        room: {
          ...saved,
          game: snapshot.info,
          observedMoves: snapshot.moves,
          canRecord: snapshot.canRecord,
        },
      });
  }, [snapshot, room.roomId, room.role]);

  useEffect(() => {
    if (!["COMPLETED", "ABANDONED"].includes(snapshot.info?.status)) {
      setShowResult(false);
      return;
    }
    const timer = setTimeout(() => setShowResult(true), 1200);
    return () => clearTimeout(timer);
  }, [snapshot.info?.status, snapshot.info?.gameId]);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 4000);
    return () => clearTimeout(timer);
  }, [error]);

  const board = toBoard(snapshot.info?.board);
  const line = LINES.find(
    ([a, b, c]) =>
      board[a] !== null && board[a] === board[b] && board[a] === board[c],
  );
  const abandoned = snapshot.info?.status === "ABANDONED";
  const completed = snapshot.info?.status === "COMPLETED" || abandoned;
  const info = snapshot.info;
  const players = [
    {
      id: info?.hostPlayerId,
      name:
        info?.hostPlayerName || (room.symbol === "X" ? room.name : "Player X"),
    },
    {
      id: info?.guestPlayerId,
      name:
        info?.guestPlayerName || (room.symbol === "O" ? room.name : "Player O"),
    },
  ];
  const winnerIndex = info?.winnerId
    ? players.findIndex((player) => player.id === info.winnerId)
    : line
      ? board[line[0]]
      : null;
  const winner = winnerIndex === -1 ? null : winnerIndex;
  const turn = snapshot.info?.nextSymbol === "O" ? 1 : 0;
  const result = completed ? { winner, line: line ?? null, abandoned } : null;
  const points =
    completed && winner !== null
      ? [winner === 0 ? 1 : 0, winner === 1 ? 1 : 0]
      : [0, 0];
  const locked =
    sending ||
    ending ||
    !connected ||
    room.role === "spectator" ||
    completed ||
    snapshot.info?.nextSymbol !== room.symbol;

  async function playCell(index) {
    if (locked || sendingRef.current || board[index] !== null) return;
    sendingRef.current = true;
    setSending(true);
    setError("");
    try {
      const info = await saveMove(
        snapshot.info.gameId,
        room.playerId,
        room.symbol,
        index,
      );
      applyGame(info);
    } catch (err) {
      if (active.current) setError(err.message);
    } finally {
      sendingRef.current = false;
      if (active.current) setSending(false);
    }
  }

  async function forfeit() {
    if (
      room.role === "spectator" ||
      !room.playerId ||
      completed ||
      sendingRef.current
    )
      return false;
    sendingRef.current = true;
    setEnding(true);
    setError("");
    try {
      const response = await endGame(info.gameId, room.playerId);
      if (active.current) {
        setSnapshot((previous) =>
          previous.info.gameId === response.gameId
            ? {
                ...previous,
                info: { ...previous.info, ...response, nextSymbol: null },
              }
            : previous,
        );
      }
      return true;
    } catch (err) {
      if (active.current) {
        setError(err.message);
        if (err.status === 409) refresh();
      }
      return false;
    } finally {
      sendingRef.current = false;
      if (active.current) setEnding(false);
    }
  }

  const leftPlayer = leftPlayerId
    ? (players.find((player) => player.id === leftPlayerId)?.name ??
      "The other player")
    : null;

  return {
    leftPlayer,
    board,
    players,
    turn,
    points,
    draws: completed && winner === null ? 1 : 0,
    result,
    showResult,
    playCell,
    forfeit,
    ending,
    endedAt: info?.endedAt,
    moves: snapshot.moves,
    roundId: snapshot.info?.gameId,
    canRecord: snapshot.canRecord,
    locked,
    connected,
    error,
    applyGame,
    rematchEvent,
    status: info?.status,
  };
}
