import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GameCard } from '../../GameCard';
import { Icon } from '../../icons';
import { imageUrl, lobbyCards } from '../design10/images';
import { PromoStrip } from '../design10/PromoStrip';
import { useLang } from '../../lang/LangContext';

const SLIDES = [
  { kicker: 'Welcome reward', title: 'Claim a free-event start', text: 'Register, then use code WELCOME. Play money only.', to: '/promo', theme: 'festive' },
  { kicker: 'Live tables', title: 'Casino lobby is open', text: 'Baccarat-style tables in the demo. No cash value.', to: '/casino', theme: 'night' },
  { kicker: 'Sports floor', title: 'Pick a matchup', text: 'Sports, crash, and slots use the same play-money wallet.', to: '/sports', theme: 'gold' },
];

export default function IndexDesign10() {
  const { t } = useLang();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const freeGames = lobbyCards('free');
  const popular = [...lobbyCards('slots'), ...lobbyCards('sports'), ...lobbyCards('live')].slice(0, 12);

  useEffect(() => {
    document.title = 'HCGAMES';
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setSlide((index) => (index + 1) % SLIDES.length), 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDES[slide];

  return (
    <div className="page d10-home">
      <section
        className={`hero d10-hero ${current.theme}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button type="button" className="hero-arrow left" aria-label="Previous banner" onClick={() => setSlide((index) => (index + SLIDES.length - 1) % SLIDES.length)}>‹</button>
        <div className="hero-copy">
          <h2>{current.title}</h2>
          <p className="hero-lead">{current.kicker}</p>
          <p>{current.text}</p>
          <Link to={current.to}>See more ›</Link>
        </div>
        <button type="button" className="hero-arrow right" aria-label="Next banner" onClick={() => setSlide((index) => (index + 1) % SLIDES.length)}>›</button>
      </section>

      <div className="d10-ticker">
        <Icon name="headset" size={16} />
        <p>Contact us any time. This lobby is a play-money demo.</p>
        <Link to="/contact">More</Link>
      </div>

      <PromoStrip />
      <GameRow title={t('Free Event')} icon="gift.gif" games={freeGames} />
      <GameRow title={t('Hot Games')} icon="hot.png" games={popular} />
    </div>
  );
}

function GameRow({ title, icon, games }) {
  const scroller = useRef(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const row = scroller.current;
    if (!row) return undefined;
    const check = () => setCanScroll(row.scrollWidth > row.clientWidth + 8);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(row);
    return () => observer.disconnect();
  }, [games]);

  function move(direction) {
    const row = scroller.current;
    if (!row) return;
    row.scrollBy({ left: direction * (row.clientWidth + 16), behavior: 'smooth' });
  }

  return (
    <section className="d10-block">
      <div className="d10-block-head">
        <h3><img src={imageUrl(icon)} alt="" /> {title}</h3>
        {canScroll && (
          <div className="d10-arrows">
            <button type="button" aria-label={`Previous ${title}`} onClick={() => move(-1)}>‹</button>
            <button type="button" aria-label={`Next ${title}`} onClick={() => move(1)}>›</button>
          </div>
        )}
      </div>
      <div className="d10-row" ref={scroller}>
        {games.map((game) => <GameCard key={game.image || game.id} game={game} layout="grid" />)}
      </div>
    </section>
  );
}
