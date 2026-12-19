import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BannerSlider from '../design1/BannerSlider';
import { LOBBY } from '../design1/images';

export default function IndexDesign1() {
  useEffect(() => {
    document.title = 'HCGAMES';
  }, []);

  return (
    <div className="page d1-home">
      <p className="d1-ticker"><span aria-hidden="true">📢</span> Play-money demo. Balances have no cash value.</p>
      <BannerSlider />
      <div className="d1-grid">
        {LOBBY.hot.map((game) => (
          <Link key={game.id} to={`/play/${game.playId}`} className="d1-card">
            <img src={game.image} alt="" />
            <span>{game.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
