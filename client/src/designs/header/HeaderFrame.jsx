import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api, money } from '../../api';
import { useAuth } from '../../AuthContext';
import { Icon, Logo } from '../../icons';
import { useLang } from '../../lang/LangContext';

const IMG = 'https://d3h1yom8coubmj.cloudfront.net/content/design15/images';
const LANGS = [
  { id: 'en', label: 'EN', flag: 'en' },
  { id: 'cn', label: 'ZH', flag: 'cn' },
  { id: 'th', label: 'TH', flag: 'th' },
  { id: 'vn', label: 'VI', flag: 'vn' },
  { id: 'ca', label: 'KM', flag: 'ca' },
];
const NAV = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/casino', label: 'Live Casino', icon: 'cards', image: `${IMG}/ico/casino.png` },
  { to: '/slots', label: 'Slots', icon: 'slots', image: `${IMG}/ico/slots.png` },
  { to: '/sports', label: 'Sports', icon: 'ball', image: `${IMG}/ico/sports.png` },
  { to: '/crash', label: 'Crash', icon: 'rocket', image: `${IMG}/ico/crash.png` },
  { to: '/fishing', label: 'Fishing', icon: 'fish', image: `${IMG}/ico/fishing.png` },
  { to: '/lottery', label: 'Lottery', icon: 'ticket', image: `${IMG}/ico/lottery.png` },
  { to: '/cockfight', label: 'Cockfight', icon: 'medal', image: `${IMG}/ico/cockfight.png` },
  { to: '/free-event', label: 'FREE EVENT', icon: 'gift', image: `${IMG}/ico/free-event.png` },
  { to: '/promo', label: 'Free Promo', icon: 'megaphone' },
];

export function HeaderFrame({ designId, slot = 'side', navOpen, setNavOpen, closeIfMobile }) {
  if (slot === 'bar') {
    return <Topbar designId={designId} navOpen={navOpen} onMenu={() => setNavOpen((open) => !open)} />;
  }
  return (
      <aside className={`sidebar header-${designId}${navOpen ? ' open' : ''}`}>
        <div className="side-head">
          <button type="button" className="icon-btn" onClick={() => setNavOpen((open) => !open)} aria-label="Menu">
            <Icon name="menu" />
          </button>
          <Link to="/" onClick={closeIfMobile}><Logo /></Link>
        </div>
        <div className="side-scroll">
          <p className="priv-label">Privileges</p>
          <div className="priv-grid">
            <Privilege icon="🎁" label="Reward" path="/account/bonus" needsUser onDone={closeIfMobile} />
            <Privilege icon="🎟" label="Promo" path="/promo" tone="purple" onDone={closeIfMobile} />
            <Privilege icon="👑" label="VIP" path="/account/vip" needsUser onDone={closeIfMobile} />
            <Privilege icon="🤝" label="Referral" path="/account/referral" tone="blue" needsUser onDone={closeIfMobile} />
            <Privilege icon="✦" label="Affiliate" path="/affiliate" wide onDone={closeIfMobile} />
          </div>
          <nav className="nav-list">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeIfMobile}>
                {item.image ? <img className="nav-ico" src={item.image} alt="" /> : <Icon name={item.icon} size={16} />}
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="side-foot">
            <NavLink to="/download" className="nav-link" onClick={closeIfMobile}><Icon name="download" size={16} />Download App</NavLink>
            <NavLink to="/contact" className="nav-link" onClick={closeIfMobile}><Icon name="headset" size={16} />Contact Us</NavLink>
          </div>
        </div>
      </aside>
  );
}

function Privilege({ icon, label, path, tone, wide, needsUser, onDone }) {
  const navigate = useNavigate();
  const { user, openAuth } = useAuth();
  return (
    <button
      type="button"
      className={`priv${wide ? ' wide' : ''} ${tone || ''}`}
      onClick={() => {
        if (needsUser && !user) {
          openAuth('register');
          onDone?.();
          return;
        }
        navigate(path);
        onDone?.();
      }}
    >
      <span>{icon}</span>
      {label}
    </button>
  );
}

function Topbar({ designId, onMenu, navOpen }) {
  const { user, ready, openAuth, logout, setUser, notify } = useAuth();
  const { lang, setLang } = useLang();
  const [menu, setMenu] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();
  const currentLang = LANGS.find((item) => item.id === lang) || LANGS[0];

  useEffect(() => {
    if (!menu && !langOpen) return undefined;
    const close = () => {
      setMenu(false);
      setLangOpen(false);
    };
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [menu, langOpen]);

  async function refresh(event) {
    event.stopPropagation();
    try {
      const data = await api.me();
      setUser(data.user);
    } catch (err) {
      notify(err.message, 'warn');
    }
  }

  return (
    <header className={`topbar header-${designId}`}>
      <button type="button" className={`icon-btn menu-launcher${navOpen ? ' hide-desktop' : ''}`} onClick={onMenu} aria-label="Menu">
        <Icon name="menu" />
      </button>
      <div className="top-spacer" />
      {!ready ? null : user ? (
        <div className="top-actions">
          <button type="button" className="btn btn-gold" onClick={() => navigate('/deposit')}>Deposit</button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/withdraw')}>Withdraw</button>
          <Balance label="Main Balance" value={user.mainBalance} currency={user.currency} onRefresh={refresh} />
          <Balance label="Free Event Balance" value={user.freeBalance} currency={user.currency} onRefresh={refresh} />
          <button type="button" className="btn btn-gold" onClick={() => navigate('/deposit')}><Icon name="wallet" size={15} /> Wallet</button>
          <div className="pop-wrap" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="user-chip" onClick={() => setMenu((open) => !open)}>
              <span className="avatar">{user.username.slice(0, 1).toUpperCase()}</span>
              <span className="user-name">{user.username}</span>
              <span className="caret">▾</span>
            </button>
            {menu && (
              <div className="user-pop">
                <div className="vip-mini">
                  <strong>{user.vip.tier}</strong>
                  <div className="progress"><span style={{ width: `${user.vip.progress}%` }} /></div>
                  <div className="vip-meta"><span>TT {money(user.turnoverDone)}</span><span>Spark {user.vip.spark}</span></div>
                  <small>{user.vip.progress}%</small>
                </div>
                <div className="pop-grid">
                  <Link to="/account/basic" onClick={() => setMenu(false)}><Icon name="user" size={15} /> My Profile</Link>
                  <Link to="/account/vip" onClick={() => setMenu(false)}><Icon name="crown" size={15} /> VIP</Link>
                  <Link to="/account/bonus" onClick={() => setMenu(false)}><Icon name="gift" size={15} /> Reward</Link>
                  <Link to="/account/statements" onClick={() => setMenu(false)}><Icon name="doc" size={15} /> History</Link>
                  <Link to="/account/referral" onClick={() => setMenu(false)}><Icon name="swap" size={15} /> Referral</Link>
                </div>
                <button type="button" className="pop-logout" onClick={logout}><Icon name="logout" size={15} /> Logout</button>
              </div>
            )}
          </div>
          <Link to="/account/messages" className="icon-btn" aria-label="Messages"><Icon name="bell" /></Link>
        </div>
      ) : (
        <div className="top-actions">
          <button type="button" className="btn btn-gold" onClick={() => openAuth('register')}>Sign Up</button>
          <button type="button" className="btn btn-dark" onClick={() => openAuth('login')}>Sign In</button>
        </div>
      )}
      <Link to="/contact" className="icon-btn" aria-label="Support"><Icon name="headset" /></Link>
      <div className="pop-wrap" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="icon-btn lang" onClick={() => setLangOpen((open) => !open)} aria-label="Language">
          <img src={`${IMG}/lang/${currentLang.flag}.png`} alt={currentLang.label} />
        </button>
        {langOpen && (
          <div className="lang-pop">
            {LANGS.map((item) => (
              <button key={item.id} type="button" onClick={() => { setLang(item.id); setLangOpen(false); }}>
                <img src={`${IMG}/lang/${item.flag}.png`} alt="" />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function Balance({ label, value, currency, onRefresh }) {
  return (
    <div className="balance">
      <span className="bal-cur">{currency}</span>
      <span className="bal-meta">
        <small>{label}</small>
        <strong>{money(value)}</strong>
      </span>
      <button type="button" className="icon-btn tiny" onClick={onRefresh} aria-label={`Refresh ${label}`}>
        <Icon name="refresh" size={14} />
      </button>
    </div>
  );
}
