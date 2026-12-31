import leafPicAsset from "../../assets/img/leaf-pic.png";
import BoardCell from "./BoardCell";

export default function Board({
  board,
  players,
  locked,
  winningLine,
  onCellClick,
}) {
  return (
    <div className="game-board-wrap">
      <img className="game-leaf" src={leafPicAsset} alt="" />
      <div className="game-board">
        <div className="game-board-texture" aria-hidden="true" />
        <div className="game-grid" role="group" aria-label="Tic-tac-toe board">
          <div className="game-sticks" aria-hidden="true">
            {["v1", "v2", "h1", "h2"].map((stick) => (
              <div
                key={stick}
                className={`game-stick game-stick--${stick[0]} game-stick--${stick}`}
              />
            ))}
          </div>
          {board.map((owner, index) => (
            <BoardCell
              key={index}
              index={index}
              owner={owner}
              name={players[owner]?.name}
              locked={locked}
              onClick={onCellClick}
              highlight={
                winningLine
                  ? winningLine.includes(index)
                    ? "winner"
                    : "loser"
                  : ""
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
