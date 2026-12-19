import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api, money } from '../../api';
import { useAuth } from '../../AuthContext';
import { Logo } from '../../icons';
import { useLang } from '../../lang/LangContext';
import { LANGS, NAV_ICONS, TOOL_ICONS, imageUrl } from '../design1/images';

const NAV = [
  { to: '/', label: 'Hot Game', end: true },
  { to: '/casino', label: 'Live Casino' },
  { to: '/slots', label: 'Slots' },
  { to: '/sports', label: 'Sports' },
  { to: '/lottery', label: 'Lottery' },
  { to: '/number', label: 'Number' },
  { to: '/poker', label: 'Poker' },
  { to: '/crash', label: 'Crash' },
  { to: '/arcade', label: 'Arcade' },
  { to: '/cockfight', label: 'Cockfight' },
  { to: '/promo', label: 'Promotions' },
  { to: '/account/bonus', label: 'Rewards' },
  { to: '/download', label: 'App Download' },
  { to: '/download', label: 'Mobile' },
];

const TOOLS = [
  { to: '/account/bonus', label: 'Gift' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/account/bonus', label: 'Gift Point' },
  { to: '/promo', label: 'Promo Code' },
  { to: '/affiliate', label: 'Affiliate' },
];

export default function HeaderDesign1({ slot = 'side', navOpen, setNavOpen, closeIfMobile }) {
  if (slot === 'bar') return <Topbar setNavOpen={setNavOpen} />;
  return (
    <aside className={`sidebar d1-side${navOpen ? ' open' : ''}`}>
      <nav className="d1-nav">
        {NAV.map((item) => (
          <NavLink key={item.label} to={item.to} end={item.end} className={({ isActive }) => `d1-link${isActive ? ' active' : ''}`} onClick={closeIfMobile}>
            <span className="d1-ico"><img src={NAV_ICONS[item.label]} alt="" /></span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

function Topbar({ setNavOpen }) {
  const { user, ready, openAuth, logout, setUser, notify } = useAuth();
  const { lang, setLang } = useLang();
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();
  const current = LANGS.find((item) => item.id === lang) || LANGS[0];

  useEffect(() => {
    if (!langOpen) return undefined;
    const close = () => setLangOpen(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [langOpen]);

  async function refresh() {
    try {
      const data = await api.me();
      setUser(data.user);
    } catch (err) {
      notify(err.message, 'warn');
    }
  }

  return (
    <header className="topbar d1-bar">
      <div className="d1-head-brand">
        <button type="button" className="d1-menu" onClick={() => setNavOpen((open) => !open)} aria-label="Menu">☰</button>
        <Link to="/"><Logo /></Link>
      </div>
      <div className="d1-tools">
        {TOOLS.map((item) => (
          <Link key={item.label} to={item.to} className="d1-tool">
            <span className="d1-ico"><img src={TOOL_ICONS[item.label]} alt="" /></span>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="d1-actions">
        <Link to="/contact" className="d1-chat" aria-label="Support">
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H11l-4 3.2V15H7.5A2.5 2.5 0 0 1 5 12.5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8.5 8.5h7M8.5 11.5h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </Link>
        <div className="pop-wrap" onClick={(event) => event.stopPropagation()}>
          <button type="button" className="d1-flag" onClick={() => setLangOpen((open) => !open)} aria-label="Language">
            <img src={imageUrl(current.flag)} alt={current.label} />
          </button>
          {langOpen && (
            <div className="lang-pop d1-lang-pop">
              {LANGS.map((item) => (
                <button key={item.id} type="button" onClick={() => { setLang(item.id); setLangOpen(false); }}>
                  <img src={imageUrl(item.flag)} alt="" />
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {!ready ? null : user ? (
          <>
            <button type="button" className="d1-login" onClick={() => navigate('/deposit')}>Deposit</button>
            <button type="button" className="d1-register" onClick={() => navigate('/withdraw')}>Withdrawal</button>
            <button type="button" className="d1-login" onClick={logout}>Logout</button>
            <span className="d1-balance">{user.currency} {money(user.mainBalance)}</span>
            <button type="button" className="d1-round" onClick={refresh} aria-label="Refresh balance">
              <img src={imageUrl('icon-refresh.png')} alt="" />
            </button>
            <Link to="/account/basic" className="d1-round" aria-label="Account">☺</Link>
          </>
        ) : (
          <>
            <button type="button" className="d1-login" onClick={() => openAuth('login')}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M5.5 19c1.4-3 3.8-4.5 6.5-4.5S17.1 16 18.5 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              Login
            </button>
            <button type="button" className="d1-register" onClick={() => openAuth('register')}>
              <img src={imageUrl('ico/pencil_color.svg')} alt="" />
              Register
            </button>
          </>
        )}
      </div>
    </header>
  );
}
