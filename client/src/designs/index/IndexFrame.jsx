import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useDesign } from '../DesignContext';
import { GameCard } from '../../GameCard';
import { Icon } from '../../icons';

const SLIDES = [
  {
    kicker: 'WAGER REWARDS',
    title: 'Earn $1 in rewards',
    text: 'for every $100 in eligible wagers',
    cta: 'See promo',
    to: '/promo',
    theme: 'festive',
  },
  {
    kicker: 'NEW PLAYERS',
    title: 'Welcome reward',
    text: 'Register, then claim code WELCOME for free-event credit',
    cta: 'Claim',
    to: '/promo',
    theme: 'gold',
  },
  {
    kicker: 'LIVE TABLES',
    title: 'Casino is open',
    text: 'Baccarat-style tables and live rooms, around the clock',
    cta: 'Enter lobby',
    to: '/casino',
    theme: 'night',
  },
];

const IMG = 'https://d3h1yom8coubmj.cloudfront.net/content/design15/images';
const SHORTCUTS = [
  ['Popular Games', '/', `${IMG}/ico/popular-game.png`],
  ['Casino', '/casino', `${IMG}/ico/casino.png`],
  ['Slots', '/slots', `${IMG}/ico/slots.png`],
  ['Sports', '/sports', `${IMG}/ico/sports.png`],
  ['Crash', '/crash', `${IMG}/ico/crash.png`],
  ['Fishing', '/fishing', `${IMG}/ico/fishing.png`],
  ['Lottery', '/lottery', `${IMG}/ico/lottery.png`],
  ['Cockfight', '/cockfight', `${IMG}/ico/cockfight.png`],
  ['Free Event', '/free-event', `${IMG}/ico/free-event.png`],
  ['Free Promo', '/promo', `${IMG}/home/popular-color.svg`],
];

export function IndexFrame({ designId }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { design } = useDesign();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    api.games('popular')
      .then((data) => setGames(data.games))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setSlide((index) => (index + 1) % SLIDES.length), 6500);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    document.title = 'HCGAMES';
    if (window.location.hash === '#popular') {
      document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const current = SLIDES[slide];

  return (
    <div className={`page home-${design.home} index-${designId}`}>
      <div className="ticker">
        <Icon name="speaker" size={16} />
        <div className="ticker-window">
          <p>TRUSTED GAMING PLATFORM. NEW REGISTER GET A WELCOME REWARD · PLAY MONEY ONLY · 18+</p>
        </div>
      </div>

      <section
        className={`hero ${current.theme}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button type="button" className="hero-arrow left" aria-label="Previous banner" onClick={() => setSlide((index) => (index + SLIDES.length - 1) % SLIDES.length)}>‹</button>
        <HeroArt />
        <div className="hero-copy">
          <h2>{current.kicker}</h2>
          <p className="hero-lead">{current.title}</p>
          <p>{current.text}</p>
          <Link to={current.to}>{current.cta} ›</Link>
        </div>
        <button type="button" className="hero-arrow right" aria-label="Next banner" onClick={() => setSlide((index) => (index + 1) % SLIDES.length)}>›</button>
        <div className="dots">
          {SLIDES.map((item, index) => (
            <button key={item.kicker} type="button" className={index === slide ? 'on' : ''} aria-label={item.kicker} onClick={() => setSlide(index)} />
          ))}
        </div>
      </section>

      <div className="shortcuts">
        {SHORTCUTS.map(([label, to, icon]) => (
          <Link key={label} to={to} className="shortcut">
            <span><img src={icon} alt="" /></span>
            {label}
          </Link>
        ))}
      </div>

      <section id="popular">
        <h3 className="section-title"><Icon name="fire" size={16} /> Popular Games</h3>
        {error && <p className="form-error">{error}</p>}
        <div className="ggrid">
          {loading
            ? Array.from({ length: 6 }, (_, index) => <div key={index} className="gcard skeleton" />)
            : games.map((game) => <GameCard key={game.id} game={game} layout={design.game} />)}
        </div>
      </section>
    </div>
  );
}

function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 360 220" aria-hidden="true">
      <defs>
        <linearGradient id="slotGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe7a3" />
          <stop offset="1" stopColor="#d39212" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="190" rx="120" ry="16" fill="rgba(0,0,0,.35)" />
      <rect x="78" y="36" width="150" height="150" rx="18" fill="url(#slotGold)" />
      <rect x="92" y="50" width="122" height="78" rx="10" fill="#1a1208" />
      <rect x="102" y="60" width="30" height="58" rx="6" fill="#3a2410" />
      <rect x="138" y="60" width="30" height="58" rx="6" fill="#3a2410" />
      <rect x="174" y="60" width="30" height="58" rx="6" fill="#3a2410" />
      <text x="117" y="98" textAnchor="middle" fontSize="26" fill="#f6c445" fontFamily="Oswald, sans-serif">7</text>
      <text x="153" y="98" textAnchor="middle" fontSize="26" fill="#f6c445" fontFamily="Oswald, sans-serif">7</text>
      <text x="189" y="98" textAnchor="middle" fontSize="26" fill="#f6c445" fontFamily="Oswald, sans-serif">7</text>
      <circle cx="153" cy="156" r="16" fill="#2a1c08" stroke="#fff2c4" strokeWidth="3" />
      <circle cx="40" cy="70" r="16" fill="#f6c445" />
      <circle cx="250" cy="48" r="12" fill="#ffe08a" />
      <circle cx="286" cy="96" r="18" fill="#f0b429" />
      <circle cx="300" cy="150" r="10" fill="#ffe7a3" />
      <text x="40" y="75" textAnchor="middle" fontSize="14" fill="#3a2a08">$</text>
      <text x="286" y="101" textAnchor="middle" fontSize="14" fill="#3a2a08">$</text>
    </svg>
  );
}
