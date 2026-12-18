import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api, money } from '../../api';
import { useAuth } from '../../AuthContext';
import { Icon, Logo } from '../../icons';
import { imageUrl } from '../design10/images';
import { useLang } from '../../lang/LangContext';

const LANGS = [
  { id: 'np', label: 'Nepal', flag: 'language/np.png' },
  { id: 'np-en', label: 'English', flag: 'language/np-en.png' },
  { id: 'ca', label: 'Khmer', flag: 'language/ca.png' },
];

const NAV = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/free-event', label: 'Free Event', icon: 'gift', image: 'gift.gif' },
  { to: '/sports', label: 'Sport', icon: 'ball', image: 'icon/sport.png' },
  { to: '/casino', label: 'Casino', icon: 'cards', image: 'icon/casino.png' },
  { to: '/slots', label: 'Slot', icon: 'slots', image: 'icon/slot.png' },
  { to: '/crash', label: 'Crash', icon: 'rocket' },
  { to: '/fishing', label: 'Fishing', icon: 'fish' },
  { to: '/lottery', label: 'Lottery', icon: 'ticket', image: 'icon/number.png' },
  { to: '/cockfight', label: 'Cockfight', icon: 'medal', image: 'icon/cockfight.png' },
  { to: '/promo', label: 'Promotion', icon: 'megaphone', image: 'promo.png' },
  { to: '/download', label: 'Download', icon: 'download', image: 'download.gif' },
  { to: '/contact', label: 'Contact', icon: 'headset' },
];

export default function HeaderDesign10({ slot = 'side', navOpen, setNavOpen, closeIfMobile }) {
  const { t } = useLang();
  if (slot === 'bar') {
    return <Topbar navOpen={navOpen} onMenu={() => setNavOpen((open) => !open)} />;
  }
  return (
    <aside className={`sidebar d10-side${navOpen ? ' open' : ''}`}>
      <div className="d10-scroll">
        <nav className="d10-nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `d10-link${isActive ? ' active' : ''}`}
              onClick={closeIfMobile}
            >
              {item.image ? <img src={imageUrl(item.image)} alt="" /> : <Icon name={item.icon} size={22} />}
              <span>{t(item.label)}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="d10-dock">
        <NavLink to="/account/vip" className="d10-vip" onClick={closeIfMobile}><img src={imageUrl('nav/VIP.png')} alt="" /><span>{t('VIP')}</span></NavLink>
        <NavLink to="/account/bonus" className="d10-rewards" onClick={closeIfMobile}><img src={imageUrl('nav/rewards.png')} alt="" /><span>{t('Rewards')}</span></NavLink>
        <NavLink to="/contact" className="d10-contact-btn" onClick={closeIfMobile}><img src={imageUrl('nav/contactus.png')} alt="" /><span>{t('Contact Us')}</span></NavLink>
      </div>
    </aside>
  );
}

function Topbar({ onMenu }) {
  const { user, ready, openAuth, logout, setUser, notify } = useAuth();
  const { t, lang, setLang } = useLang();
  const [menu, setMenu] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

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

  async function onLogin(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.login({ username, password });
      localStorage.setItem('token', data.token);
      setUser(data.user);
      setPassword('');
      notify('Welcome back');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  return (
    <header className="topbar header-design10 d10-bar">
      <button type="button" className="icon-btn d10-menu" onClick={onMenu} aria-label="Menu">
        <Icon name="menu" />
      </button>
      <Link to="/" className="d10-brand"><Logo /></Link>
      <Link to="/download" className="d10-chip dark"><img src={imageUrl('download.gif')} alt="" /> {t('Download APP')}</Link>
      <Link to="/promo" className="d10-chip promo"><img src={imageUrl('gift.gif')} alt="" /> {t('Promotion')}</Link>
      <div className="top-spacer" />
      {!ready ? null : user ? (
        <div className="top-actions d10-session">
          <div className="d10-balance">
            <span>{user.currency} {money(user.mainBalance)}</span>
            <button type="button" onClick={refresh} aria-label="Refresh Main Balance"><img src={imageUrl('icon-refresh.png')} alt="" /></button>
          </div>
          <button type="button" className="d10-pill" onClick={() => navigate('/deposit')}><img src={imageUrl('icon/btn-deposit.png')} alt="" /> {t('Deposit')}</button>
          <button type="button" className="d10-pill" onClick={() => navigate('/withdraw')}><img src={imageUrl('icon/btn-withdraw.png')} alt="" /> {t('Withdrawal')}</button>
          <div className="pop-wrap" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="d10-user" onClick={() => setMenu((open) => !open)}>
              <img src={imageUrl('icon/user.png')} alt="" />
              {user.username}
            </button>
            {menu && (
              <div className="user-pop">
                <div className="pop-grid">
                  <Link to="/account/basic" onClick={() => setMenu(false)}><Icon name="user" size={15} /> {t('My Profile')}</Link>
                  <Link to="/account/vip" onClick={() => setMenu(false)}><Icon name="crown" size={15} /> {t('VIP')}</Link>
                  <Link to="/account/bonus" onClick={() => setMenu(false)}><Icon name="gift" size={15} /> {t('Reward')}</Link>
                  <Link to="/account/statements" onClick={() => setMenu(false)}><Icon name="doc" size={15} /> {t('History')}</Link>
                </div>
                <button type="button" className="pop-logout" onClick={logout}><Icon name="logout" size={15} /> {t('Logout')}</button>
              </div>
            )}
          </div>
          <Link to="/account/messages" className="d10-bell" aria-label="Messages"><img src={imageUrl('icon/notification.png')} alt="" /></Link>
        </div>
      ) : (
        <form className="d10-login" onSubmit={onLogin}>
          <label className="d10-field">
            <input aria-label="Username" placeholder={t('Username')} value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
          </label>
          <label className="d10-pass d10-field">
            <input aria-label="Password" placeholder={t('Password')} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
            <button type="button" onClick={() => openAuth('forgot')}>{t('Forgot?')}</button>
          </label>
          <button className="d10-signin" type="submit" disabled={busy}>{busy ? '…' : t('Sign In')}</button>
          <button className="d10-register" type="button" onClick={() => openAuth('register')}>{t('Register')}</button>
        </form>
      )}
      <div className="pop-wrap" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="d10-lang" onClick={() => setLangOpen((open) => !open)} aria-label="Language">
          <img src={imageUrl((LANGS.find((item) => item.id === lang) || LANGS[1]).flag)} alt="" />
        </button>
        {langOpen && (
          <div className="lang-pop">
            {LANGS.map((item) => (
              <button key={item.id} type="button" onClick={() => { setLang(item.id); setLangOpen(false); }}>
                <img src={imageUrl(item.flag)} alt="" />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
