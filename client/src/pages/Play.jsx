import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, money } from '../api';
import { useAuth } from '../AuthContext';

const FACES = ['🍒', '🍋', '🔔', '⭐', '7️⃣', '💎'];

export function Play() {
  const { id } = useParams();
  const { user, setUser, openAuth, notify } = useAuth();
  const [game, setGame] = useState(null);
  const [missing, setMissing] = useState(false);
  const [bet, setBet] = useState('1');
  const [pick, setPick] = useState('');
  const [digits, setDigits] = useState(['7', '7', '7', '7']);
  const [target, setTarget] = useState(2);
  const [busy, setBusy] = useState(false);
  const [reels, setReels] = useState(['🍒', '🍋', '⭐']);
  const [spinning, setSpinning] = useState(false);
  const [shown, setShown] = useState(1);
  const [result, setResult] = useState(null);
  const [recent, setRecent] = useState([]);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  useEffect(() => {
    setResult(null);
    setMissing(false);
    api.game(id)
      .then((data) => {
        setGame(data.game);
        document.title = `${data.game.name} · HCGAMES`;
        if (data.game.kind === 'table') setPick('player');
        if (data.game.kind === 'sport') setPick('home');
        if (data.game.kind === 'fight') setPick('red');
      })
      .catch(() => setMissing(true));
  }, [id]);

  if (missing) {
    return <div className="page"><p className="empty">This game is not on the floor. <Link to="/">Back home</Link></p></div>;
  }
  if (!game) return <div className="page"><div className="page-loading">Loading table…</div></div>;

  const free = game.categories.includes('free');
  const balance = free ? user?.freeBalance : user?.mainBalance;

  async function animateReels(finalReels) {
    setSpinning(true);
    const timer = setInterval(() => {
      if (alive.current) {
        setReels(FACES.map(() => FACES[Math.floor(Math.random() * FACES.length)]));
      }
    }, 80);
    await wait(900);
    clearInterval(timer);
    if (alive.current) {
      setReels(finalReels);
      setSpinning(false);
    }
  }

  async function animateCrash(crashAt) {
    const start = performance.now();
    const duration = Math.min(4500, 700 + Math.log2(Math.max(crashAt, 1.01)) * 800);
    await new Promise((resolve) => {
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) ** 2;
        if (alive.current) setShown(1 + (crashAt - 1) * eased);
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }

  async function onPlay(event) {
    event.preventDefault();
    if (!user) {
      openAuth('login');
      return;
    }
    const stake = Number(bet);
    if (!Number.isFinite(stake) || stake < 1) {
      notify('Minimum bet is 1', 'warn');
      return;
    }
    const choice = game.kind === 'lottery' ? digits.join('') : game.kind === 'crash' ? String(target) : pick;
    setBusy(true);
    setResult(null);
    try {
      const data = await api.play({ gameId: game.id, bet: stake, pick: choice });
      if (game.kind === 'crash') await animateCrash(data.result.meta.crashAt);
      else if (data.result.reels) await animateReels(data.result.reels);
      else if (game.kind === 'wheel' || game.kind === 'fish') {
        setSpinning(true);
        await wait(700);
        if (alive.current) setSpinning(false);
      }
      if (!alive.current) return;
      setResult({ ...data.result, stake });
      setUser(data.user);
      setRecent((list) => [{ id: data.bet.id, detail: data.result.detail, payout: data.result.payout, stake }, ...list].slice(0, 8));
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      if (alive.current) setBusy(false);
    }
  }

  const tone = result ? (result.payout > result.stake ? 'win' : result.payout > 0 ? 'push' : 'loss') : '';

  return (
    <div className="page">
      <p className="crumb"><Link to="/">Home</Link> / <Link to={backLink(game)}>{backLabel(game)}</Link> / {game.name}</p>
      <section className="felt" style={{ '--c1': game.colors[0], '--c2': game.colors[1] }}>
        <header className="play-top">
          <div>
            {game.image
              ? <img className="play-thumb" src={game.image} alt="" />
              : <span className="gcard-mark">{game.mark}</span>}
            <div>
              <h1>{game.name}</h1>
              <p>{game.provider} · {free ? 'Free-event wallet' : 'Main wallet'}</p>
            </div>
          </div>
          <strong>{user ? `${user.currency} ${money(balance)}` : 'Sign in to play'}</strong>
        </header>

        {game.kind === 'slot' && (
          <div className={`reels${spinning ? ' spinning' : ''}`}>
            {reels.map((face, index) => <div key={index} className="reel">{face}</div>)}
          </div>
        )}
        {game.kind === 'crash' && (
          <div className={`crash-num ${tone}`}>
            {shown.toFixed(2)}x
            <small>Auto cash out {Number(target).toFixed(2)}x</small>
          </div>
        )}
        {(game.kind === 'wheel' || game.kind === 'fish') && (
          <div className={`spotlight ${spinning ? 'spinning' : ''}`}>{game.mark}</div>
        )}

        <form onSubmit={onPlay}>
          {game.kind === 'table' && (
            <div className="choices">
              <Choice on={pick === 'player'} onClick={() => setPick('player')}>Player · 1:1</Choice>
              <Choice on={pick === 'banker'} onClick={() => setPick('banker')}>Banker · 0.95:1</Choice>
              <Choice on={pick === 'tie'} onClick={() => setPick('tie')}>Tie · 8:1</Choice>
            </div>
          )}
          {game.kind === 'sport' && (
            <div className="choices">
              <Choice on={pick === 'home'} onClick={() => setPick('home')}>Home · 1.90</Choice>
              <Choice on={pick === 'draw'} onClick={() => setPick('draw')}>Draw · 3.20</Choice>
              <Choice on={pick === 'away'} onClick={() => setPick('away')}>Away · 3.20</Choice>
            </div>
          )}
          {game.kind === 'fight' && (
            <div className="choices">
              <Choice on={pick === 'red'} onClick={() => setPick('red')}>Red · 1.90</Choice>
              <Choice on={pick === 'blue'} onClick={() => setPick('blue')}>Blue · 1.90</Choice>
            </div>
          )}
          {game.kind === 'lottery' && (
            <div className="digits">
              {digits.map((digit, index) => (
                <input
                  key={index}
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  aria-label={`Digit ${index + 1}`}
                  onChange={(event) => {
                    const next = [...digits];
                    next[index] = event.target.value.replace(/\D/g, '').slice(-1);
                    setDigits(next);
                  }}
                />
              ))}
            </div>
          )}
          {game.kind === 'crash' && (
            <label className="stack">
              Cash out at {Number(target).toFixed(2)}x
              <input type="range" min="1.1" max="20" step="0.1" value={target} onChange={(event) => setTarget(Number(event.target.value))} />
            </label>
          )}

          <div className="bet-row">
            <label>
              Bet
              <input value={bet} onChange={(event) => setBet(event.target.value)} inputMode="decimal" />
            </label>
            {[1, 5, 10, 50].map((amount) => (
              <button type="button" key={amount} className="chip" onClick={() => setBet(String(amount))}>{amount}</button>
            ))}
            <button
              type="button"
              className="chip"
              onClick={() => setBet(String(Math.max(1, Math.min(1000, Math.floor(balance || 1)))))}
            >
              Max
            </button>
          </div>
          <button className="btn btn-gold btn-block" disabled={busy}>
            {busy ? 'Playing…' : user ? playLabel(game.kind) : 'Sign in to play'}
          </button>
        </form>
        {result && <p className={`result-line ${tone}`}>{result.detail} · returned {money(result.payout)}</p>}
        {recent.length > 0 && (
          <div className="recent">
            {recent.map((item) => (
              <span key={item.id} className={item.payout > item.stake ? 'win' : item.payout > 0 ? 'push' : 'loss'}>{item.detail}</span>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Choice({ on, onClick, children }) {
  return <button type="button" className={`choice${on ? ' on' : ''}`} onClick={onClick}>{children}</button>;
}

function playLabel(kind) {
  if (kind === 'slot') return 'Spin';
  if (kind === 'crash') return 'Start round';
  if (kind === 'lottery') return 'Buy ticket';
  if (kind === 'sport' || kind === 'fight' || kind === 'table') return 'Place bet';
  return 'Play';
}

function backLink(game) {
  if (game.categories.includes('live')) return '/casino';
  if (game.categories.includes('slots')) return '/slots';
  if (game.categories.includes('sports')) return '/sports';
  if (game.categories.includes('crash')) return '/crash';
  if (game.categories.includes('fishing')) return '/fishing';
  if (game.categories.includes('lottery')) return '/lottery';
  if (game.categories.includes('cockfight')) return '/cockfight';
  if (game.categories.includes('free')) return '/free-event';
  return '/';
}

function backLabel(game) {
  if (game.categories.includes('live')) return 'Live Casinos';
  if (game.categories.includes('free')) return 'Free Event';
  return 'Games';
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
