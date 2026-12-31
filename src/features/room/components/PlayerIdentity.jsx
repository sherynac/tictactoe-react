export default function PlayerIdentity({ image, children }) {
  return (
    <div className="lobby-row">
      <div className="lobby-avatar">
        <img className="lobby-avatar-img" src={image} alt="" />
      </div>
      <div className="lobby-field">{children}</div>
    </div>
  );
}
