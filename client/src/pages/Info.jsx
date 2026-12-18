import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../AuthContext';

const PAGES = {
  terms: {
    title: 'Terms and Conditions',
    body: [
      'HCGAMES is an entertainment demo. Balances are play money and have no cash value.',
      'Deposit and withdrawal forms update that play balance only. They do not contact a bank, card network, or crypto network.',
      'You must be 18 or older to use the demo. Game results are random and are not a promise of future outcomes.',
    ],
  },
  general: {
    title: 'General',
    body: [
      'The lobby groups tables, slots, sports, crash, fishing, lottery, and color matchups.',
      'Main-wallet deposits ask for 1× turnover in bets before a withdrawal is accepted.',
      'Free-event games spend the separate free-event balance.',
    ],
  },
  about: {
    title: 'About Us',
    body: [
      'HCGAMES is a React and Node demo of a casino lobby, account menu, and play-money wallet.',
      'It is not a licensed gambling operator and does not offer real-money wagering.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    body: [
      'How do I get a balance? Register, open Deposit, and submit an amount. The play balance updates immediately.',
      'Why was my withdrawal declined? The main wallet must finish 1× turnover on deposits. The turnover page shows what is left.',
      'What does WELCOME do? It adds 10 to the free-event wallet one time.',
    ],
  },
  affiliate: {
    title: 'Affiliate',
    body: [
      'The affiliate desk in this demo explains the idea of a partner link. It does not track commissions or pay partners.',
      'Your referral code is your account name. Share it from the referral page after you sign in.',
    ],
  },
  download: {
    title: 'Download App',
    body: [
      'Mobile apps are not distributed with this demo.',
      'Use the site in a phone browser. The lobby, wallet, and games collapse to a smaller layout.',
    ],
  },
  contact: {
    title: 'Contact Us',
    body: [
      'Open the chat button and send a note. It is stored in your message inbox with an automatic reply.',
      'There is no live agent on this demo.',
    ],
  },
  missing: {
    title: 'Page not found',
    body: ['That address is not part of the lobby.'],
  },
};

export function Info({ topic }) {
  const params = useParams();
  const key = topic || params.topic;
  const page = PAGES[key] || PAGES.missing;
  useEffect(() => {
    document.title = `${page.title} · HCGAMES`;
  }, [page.title]);
  return (
    <article className="page prose">
      <p className="crumb"><Link to="/">Home</Link> / {page.title}</p>
      <h1>{page.title}</h1>
      {page.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {key === 'missing' && <Link className="btn btn-gold" to="/">Back to lobby</Link>}
    </article>
  );
}

export function Promo() {
  const { user, setUser, openAuth, notify } = useAuth();
  const [code, setCode] = useState('WELCOME');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = 'Promotions · HCGAMES';
  }, []);

  async function claim(event) {
    event.preventDefault();
    if (!user) {
      openAuth('register');
      return;
    }
    setBusy(true);
    try {
      const data = await api.welcome({ code });
      setUser(data.user);
      notify('Welcome reward added to the free-event wallet');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <p className="crumb"><Link to="/">Home</Link> / Free Promo</p>
      <h1 className="section-title">Free Promo</h1>
      <div className="offers">
        <article>
          <h2>Wager rewards</h2>
          <p>The lobby offer is $1 in reward credit for every $100 of eligible play. This demo tracks turnover instead of paying that credit in cash.</p>
        </article>
        <article>
          <h2>Welcome code</h2>
          <p>New accounts can claim WELCOME once for 10.00 in the free-event wallet.</p>
        </article>
        <article>
          <h2>Free-event games</h2>
          <p>Spend that balance on the free-event floor. It does not convert to a real payout.</p>
          <Link to="/free-event">Open free event</Link>
        </article>
      </div>
      <form className="panel promo-form" onSubmit={claim}>
        <label className="stack">Promo code
          <input value={code} onChange={(event) => setCode(event.target.value)} />
        </label>
        <button className="btn btn-gold" disabled={busy || user?.welcomeClaimed}>
          {user?.welcomeClaimed ? 'Already claimed' : user ? 'Claim' : 'Sign up to claim'}
        </button>
      </form>
    </div>
  );
}
