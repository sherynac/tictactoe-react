import hotTusokAsset from "../../../assets/gif/hot-tusok.gif";
export default function Menu({
  onCreate,
  onJoin,
  onWatch,
  onHistory,
  onInstructions,
}) {
  const actions = [
    { label: "Create Room", onClick: onCreate },
    { label: "Join Room", onClick: onJoin },
    { label: "Watch Room", onClick: onWatch },
    { label: "Instructions", onClick: onInstructions },
    { label: "Game History", onClick: onHistory },
  ];

  return (
    <div className="menu">
      <section className="menu-card" aria-label="Tic-Tac-Toe main menu">
        <img className="menu-gif" src={hotTusokAsset} alt="" />
        <h1 className="menu-title" aria-label="Tic-Tac-Toe">
          <span className="menu-title-tic">Tic</span>
          <span className="menu-title-dash" aria-hidden="true">
            -
          </span>
          <span className="menu-title-tac">Tac</span>
          <span className="menu-title-dash" aria-hidden="true">
            -
          </span>
          <span className="menu-title-toe">Toe</span>
        </h1>
        <p className="menu-badge">Streetfood Edition</p>
        <nav className="menu-actions" aria-label="Game menu">
          {actions.map(({ label, onClick }) => (
            <button
              key={label}
              type="button"
              className="menu-btn"
              onClick={onClick}
            >
              {label}
            </button>
          ))}
        </nav>
      </section>
    </div>
  );
}
