import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BannerSlider from '../design1/BannerSlider';
import { LOBBY, NUMBER_LOGOS, imageUrl } from '../design1/images';

const TITLE = {
  live: 'Live Casino',
  slots: 'Slots',
  sports: 'Sports',
  crash: 'Crash',
  fishing: 'Fishing',
  lottery: 'Lottery',
  number: 'Number',
  cockfight: 'Cockfight',
  free: 'Free Event',
  arcade: 'Arcade',
  poker: 'Poker',
};

export default function LobbyDesign1({ kind }) {
  const games = LOBBY[kind] || LOBBY.slots;

  useEffect(() => {
    document.title = `${TITLE[kind] || 'Games'} · HCGAMES`;
  }, [kind]);

  return (
    <div className="page d1-lobby">
      <BannerSlider />
      {kind === 'number' ? (
        <div className="d1-logos">
          {NUMBER_LOGOS.map((file) => (
            <Link key={file} to="/slots" className="d1-logo">
              <img src={imageUrl(file)} alt="" />
            </Link>
          ))}
        </div>
      ) : (
        <div className={`d1-grid${kind === 'lottery' ? ' wide' : ''}`}>
          {games.map((game) => (
            <Link key={game.id} to={`/play/${game.playId}`} className="d1-card">
              <img src={game.image} alt="" />
              <span>{game.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
