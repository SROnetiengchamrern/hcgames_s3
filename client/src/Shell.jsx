import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { api } from './api';
import { useAuth } from './AuthContext';
import { useDesign } from './designs/DesignContext';
import { footerFor, headerFor } from './designs/load';
import { AuthModal } from './AuthModal';
import { Icon } from './icons';

export function Shell() {
  const [navOpen, setNavOpen] = useState(() => window.innerWidth > 960);
  const auth = useAuth();
  const { design } = useDesign();
  const { pathname } = useLocation();
  const accountPage = pathname.startsWith('/account') || pathname === '/deposit' || pathname === '/withdraw';

  useEffect(() => {
    const media = window.matchMedia('(max-width: 960px)');
    const apply = () => setNavOpen(!media.matches);
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  function closeIfMobile() {
    if (window.innerWidth <= 960) setNavOpen(false);
  }

  const Header = headerFor(design.id);
  const Footer = footerFor(design.id);
  const headerProps = { navOpen, setNavOpen, closeIfMobile };

  return (
    <div className={`app layout-nav-${design.nav} layout-header-${design.header} layout-footer-${design.footer}${navOpen ? '' : ' nav-collapsed'}${accountPage ? ' page-account' : ''}`}>
      <Header slot="side" {...headerProps} />
      {navOpen && <button type="button" className="scrim" aria-label="Close menu" onClick={() => setNavOpen(false)} />}
      <div className="main">
        <Header slot="bar" {...headerProps} />
        <div className="content">
          <Outlet />
          <Footer />
        </div>
      </div>
      <AuthModal />
      <ChatWidget />
      {auth.toast && <div className={`toast ${auth.toast.tone}`} role="status">{auth.toast.message}</div>}
    </div>
  );
}

function ChatWidget() {
  const { user, openAuth, notify } = useAuth();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(event) {
    event.preventDefault();
    if (!user) {
      openAuth('login');
      return;
    }
    setBusy(true);
    try {
      await api.sendMessage(text);
      setText('');
      notify('Message saved in your inbox');
      setOpen(false);
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat">
      {open && (
        <form className="chat-panel" onSubmit={send}>
          <strong>Customer support</strong>
          <p>Send a note to the demo inbox.</p>
          <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="How can we help?" rows={3} />
          <button className="btn btn-gold btn-block" type="submit" disabled={busy}>Send</button>
        </form>
      )}
      <button type="button" className="chat-btn" onClick={() => setOpen((value) => !value)} aria-label="Open chat">
        <Icon name="mail" size={22} />
      </button>
    </div>
  );
}
