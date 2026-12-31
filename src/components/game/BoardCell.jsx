import isawSymbolAsset from "../../assets/img/isaw-symbol.png";
import kwekKwekSymbolAsset from "../../assets/img/kwek-kwek-symbol.png";
export default function BoardCell({
  index,
  owner,
  name,
  locked,
  highlight,
  onClick,
}) {
  const marks = [isawSymbolAsset, kwekKwekSymbolAsset];
  const position = `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}`;
  return (
    <button
      type="button"
      className={`game-cell${highlight === "winner" ? " game-cell--winner" : highlight === "loser" ? " game-cell--loser" : ""}`}
      disabled={locked || owner !== null}
      onClick={() => onClick(index)}
      aria-label={`${position}, ${owner === null ? "empty" : name}`}
    >
      {owner !== null && (
        <img className="game-cell-mark" src={marks[owner]} alt="" />
      )}
    </button>
  );
}
