export const toReplayMoves = (moves = []) =>
  [...moves]
    .sort((a, b) => a.moveNumber - b.moveNumber)
    .map((move) => ({
      index: move.location,
      player: move.symbol === "O" ? 1 : 0,
      datesave: move.savedAt,
    }));

export function historyGame(info, moves = []) {
  const players = [
    { id: info.hostPlayerId, name: info.hostPlayerName || "Player X" },
    { id: info.guestPlayerId, name: info.guestPlayerName || "Player O" },
  ];
  const winnerIndex = players.findIndex(
    (player) => player.id && player.id === info.winnerId,
  );
  return {
    id: info.gameId,
    players,
    winner: winnerIndex < 0 ? null : winnerIndex,
    finished: info.status !== "IN_PROGRESS",
    abandoned: info.status === "ABANDONED",
    finishedAt: info.endedAt,
    moves: toReplayMoves(moves),
  };
}
