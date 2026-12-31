import { useEffect, useReducer, useState } from "react";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function initialState() {
  return {
    board: Array(9).fill(null),
    turn: 0,
    points: [0, 0],
    draws: 0,
    result: null,
    moves: [],
    roundId: null,
  };
}

function gameReducer(state, action) {
  if (action.type === "next") {
    return {
      ...state,
      board: Array(9).fill(null),
      turn: 0,
      result: null,
      moves: [],
      roundId: null,
    };
  }
  if (
    action.type !== "move" ||
    state.result ||
    state.board[action.index] !== null
  )
    return state;

  const board = [...state.board];
  board[action.index] = state.turn;
  const moves = [
    ...state.moves,
    { index: action.index, player: state.turn, datesave: action.timestamp },
  ];
  const roundId = state.roundId ?? action.id;
  const line = WIN_LINES.find(
    ([a, b, c]) =>
      board[a] !== null && board[a] === board[b] && board[a] === board[c],
  );
  if (line) {
    const winner = board[line[0]];
    const points = [...state.points];
    points[winner] += 1;
    return {
      ...state,
      board,
      moves,
      roundId,
      points,
      result: { winner, line },
    };
  }
  if (board.every((cell) => cell !== null)) {
    return {
      ...state,
      board,
      moves,
      roundId,
      draws: state.draws + 1,
      result: { winner: null, line: null },
    };
  }
  return { ...state, board, moves, roundId, turn: 1 - state.turn };
}

export default function useGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, initialState);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!state.result) return;
    const timer = setTimeout(() => setShowResult(true), 1200);
    return () => clearTimeout(timer);
  }, [state.result]);

  function playCell(index) {
    const timestamp = new Date().toISOString();
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    dispatch({ type: "move", index, timestamp, id });
  }
  function nextRound() {
    setShowResult(false);
    dispatch({ type: "next" });
  }

  return { ...state, showResult, playCell, nextRound };
}
