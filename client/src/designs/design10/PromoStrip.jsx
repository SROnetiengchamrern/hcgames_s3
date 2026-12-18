import { Link } from 'react-router-dom';
import { imageUrl } from './images';

const PROMOS = [
  { tone: 'rose', kicker: 'New players', title: 'Welcome reward', text: 'Register, then use code WELCOME. Play money only.', to: '/promo' },
  { tone: 'blue', kicker: 'Sports', title: 'Match lobby', text: 'AFB1188, SABA, TF E-Sports, and horse racing.', to: '/sports' },
  { tone: 'amber', kicker: 'Slots', title: 'Provider floor', text: 'Open the slot lobby and pick a game.', to: '/slots' },
];

export function PromoStrip() {
  return (
    <section className="d10-block">
      <div className="d10-block-head">
        <h3><img src={imageUrl('home/promotion/promotion.png')} alt="" /> Promotion</h3>
      </div>
      <div className="d10-promo-grid">
        {PROMOS.map((promo) => (
          <Link key={promo.title} to={promo.to} className={`d10-promo ${promo.tone}`}>
            <small>{promo.kicker}</small>
            <strong>{promo.title}</strong>
            <span>{promo.text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
