import { useNavigate } from 'react-router-dom';

export function GameCard({ game, layout = 'lobby' }) {
  const navigate = useNavigate();
  const banner = layout === 'banners' || (layout === 'lobby' && game.frame === 'banner');
  return (
    <button
      type="button"
      className={`gcard${banner ? ' banner-card' : ''}`}
      onClick={() => navigate(`/play/${game.playId || game.id}`)}
    >
      <span className={`gcard-art${banner ? ' banner' : ''}`}>
        {game.image
          ? <img className={banner ? 'banner-photo' : 'gcard-photo'} src={game.image} alt="" />
          : <span className="gcard-mark">{game.mark}</span>}
        {banner && game.logo && <img className="gcard-logo" src={game.logo} alt="" />}
        {game.hot && <span className="badge">HOT</span>}
        {game.playGif && <img className="d10-play" src={game.playGif} alt="" />}
        {banner && <span className="play-pill"><span className="play-glyph" /> Play</span>}
      </span>
      {!banner && <span className="gcard-name">{game.name}</span>}
    </button>
  );
}
