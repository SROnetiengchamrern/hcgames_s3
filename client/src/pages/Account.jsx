import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, money } from '../api';
import { AccountMenu, Gate } from '../AccountMenu';
import { useAuth } from '../AuthContext';

export function Account() {
  const { section } = useParams();
  useEffect(() => {
    document.title = 'Account · HCGAMES';
  }, [section]);

  return (
    <div className="page">
      <Gate>
        <div className="split">
          <AccountMenu />
          <section className="panel">
            <Section section={section} />
          </section>
        </div>
      </Gate>
    </div>
  );
}

function Section({ section }) {
  const { user, setUser, notify } = useAuth();
  const [phone, setPhone] = useState(user.phone);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [transfer, setTransfer] = useState({ from: 'main', to: 'free', amount: '' });
  const [code, setCode] = useState('WELCOME');
  const [rows, setRows] = useState([]);
  const [bets, setBets] = useState([]);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { setPhone(user.phone); }, [user.phone]);

  useEffect(() => {
    if (section === 'statements') {
      api.transactions().then((data) => setRows(data.transactions)).catch((err) => notify(err.message, 'warn'));
    }
    if (section === 'bets') {
      api.bets().then((data) => setBets(data.bets)).catch((err) => notify(err.message, 'warn'));
    }
    if (section === 'messages') {
      api.messages().then((data) => setMessages(data.messages)).catch((err) => notify(err.message, 'warn'));
    }
  }, [section, notify]);

  async function savePhone(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.updateProfile({ phone });
      setUser(data.user);
      notify('Profile saved');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  async function savePassword(event) {
    event.preventDefault();
    if (passwords.next !== passwords.confirm) {
      notify('New passwords do not match', 'warn');
      return;
    }
    setBusy(true);
    try {
      await api.changePassword({ current: passwords.current, next: passwords.next });
      setPasswords({ current: '', next: '', confirm: '' });
      notify('Password changed');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  async function doTransfer(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.transfer({ ...transfer, amount: Number(transfer.amount) });
      setUser(data.user);
      setTransfer((current) => ({ ...current, amount: '' }));
      notify('Transfer complete');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  async function claim(event) {
    event.preventDefault();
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

  async function send(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.sendMessage(draft);
      setMessages(data.messages);
      setDraft('');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  if (section === 'basic') {
    return (
      <form onSubmit={savePhone} className="stack-form">
        <h2>Basic Information</h2>
        <Info label="Account name" value={user.username} />
        <Info label="Currency" value={user.currency} />
        <Info label="Member since" value={new Date(user.createdAt).toLocaleDateString()} />
        <label className="copyline">
          <span>Mobile phone</span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} aria-label="Mobile phone" inputMode="tel" autoComplete="tel" />
        </label>
        <button className="btn btn-gold" disabled={busy}>Save</button>
      </form>
    );
  }

  if (section === 'vip') {
    const tiers = [
      ['Bronze', '0'],
      ['Silver', '1,000'],
      ['Gold', '10,000'],
      ['Platinum', '50,000'],
    ];
    return (
      <div>
        <h2>VIP</h2>
        <p className="hint">Spark points match turnover placed with the main wallet.</p>
        <div className="progress fat"><span style={{ width: `${user.vip.progress}%` }} /></div>
        <p>{user.vip.tier} · {user.vip.progress}% to next · Spark {user.vip.spark}</p>
        <div className="tiers">
          {tiers.map(([name, min]) => (
            <article key={name} className={user.vip.tier === name ? 'on' : ''}>
              <strong>{name}</strong>
              <span>From {min} turnover</span>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'password') {
    return (
      <form onSubmit={savePassword} className="stack-form">
        <h2>Change Password</h2>
        <label className="stack">Current password
          <input type="password" autoComplete="current-password" placeholder="Enter current password" value={passwords.current} onChange={(event) => setPasswords({ ...passwords, current: event.target.value })} />
        </label>
        <label className="stack">New password
          <input type="password" autoComplete="new-password" placeholder="At least 6 characters" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} />
        </label>
        <label className="stack">Confirm new password
          <input type="password" autoComplete="new-password" placeholder="Repeat the new password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} />
        </label>
        <button className="btn btn-gold" disabled={busy}>Update</button>
      </form>
    );
  }

  if (section === 'transfer') {
    return (
      <form onSubmit={doTransfer} className="stack-form">
        <h2>Transfer</h2>
        <div className="wallet-pair">
          <div><small>Main</small><strong>{money(user.mainBalance)}</strong></div>
          <div><small>Free event</small><strong>{money(user.freeBalance)}</strong></div>
        </div>
        <label className="stack">From
          <select value={transfer.from} onChange={(event) => setTransfer({ ...transfer, from: event.target.value, to: event.target.value === 'main' ? 'free' : 'main' })}>
            <option value="main">Main balance</option>
            <option value="free">Free event balance</option>
          </select>
        </label>
        <label className="stack">Amount
          <input value={transfer.amount} onChange={(event) => setTransfer({ ...transfer, amount: event.target.value })} inputMode="decimal" />
        </label>
        <button className="btn btn-gold" disabled={busy}>Transfer to {transfer.to === 'free' ? 'free event' : 'main'}</button>
      </form>
    );
  }

  if (section === 'bets') {
    return (
      <div>
        <h2>Bet Reports</h2>
        {!bets.length ? <p className="empty">No bets yet.</p> : (
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Date</th><th>Game</th><th>Bet</th><th>Payout</th><th>Result</th></tr></thead>
              <tbody>
                {bets.map((bet) => (
                  <tr key={bet.id}>
                    <td>{new Date(bet.createdAt).toLocaleString()}</td>
                    <td>{bet.gameName}</td>
                    <td>{money(bet.bet)}</td>
                    <td>{money(bet.payout)}</td>
                    <td>{bet.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  if (section === 'statements') {
    return (
      <div>
        <h2>Statements</h2>
        {!rows.length ? <p className="empty">No wallet activity yet.</p> : (
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Date</th><th>Type</th><th>Detail</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>{new Date(row.createdAt).toLocaleString()}</td>
                    <td>{row.type}</td>
                    <td>{row.detail}</td>
                    <td>{money(row.amount)}</td>
                    <td>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  if (section === 'bonus') {
    return (
      <form onSubmit={claim} className="stack-form">
        <h2>Bonus</h2>
        <p className="hint">Code WELCOME adds {user.currency} 10.00 to the free-event wallet once.</p>
        <label className="stack">Promo code
          <input value={code} onChange={(event) => setCode(event.target.value)} />
        </label>
        <button className="btn btn-gold" disabled={busy || user.welcomeClaimed}>
          {user.welcomeClaimed ? 'Already claimed' : 'Claim'}
        </button>
      </form>
    );
  }

  if (section === 'turnover') {
    const required = user.turnoverRequired || 0;
    const done = user.turnoverDone || 0;
    const pct = required === 0 ? 100 : Math.min(100, Math.floor((done / required) * 100));
    return (
      <div>
        <h2>Turnover Checking</h2>
        <div className="progress fat"><span style={{ width: `${pct}%` }} /></div>
        <ul className="kv">
          <li><span>Required</span><strong>{user.currency} {money(required)}</strong></li>
          <li><span>Completed</span><strong>{user.currency} {money(done)}</strong></li>
          <li><span>Remaining</span><strong>{user.currency} {money(Math.max(0, required - done))}</strong></li>
        </ul>
        <p className="hint">Each deposit asks for the same amount in main-wallet bets before withdrawal.</p>
      </div>
    );
  }

  if (section === 'messages') {
    return (
      <div>
        <h2>Messages</h2>
        <div className="inbox">
          {messages.length === 0 && <p className="empty">Your inbox is empty.</p>}
          {messages.map((message) => (
            <article key={message.id} className={message.from}>
              <small>{message.from === 'support' ? 'Support' : 'You'} · {new Date(message.createdAt).toLocaleString()}</small>
              <p>{message.text}</p>
            </article>
          ))}
        </div>
        <form onSubmit={send} className="stack-form">
          <textarea value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} placeholder="Write a message" />
          <button className="btn btn-gold" disabled={busy}>Send</button>
        </form>
      </div>
    );
  }

  if (section === 'referral') {
    const link = `${window.location.origin}/?ref=${user.username}`;
    return (
      <div className="stack-form">
        <h2>Referral</h2>
        <p className="hint">Share your demo link. This build does not pay referral commission.</p>
        <div className="copyline">
          <span>Code</span>
          <strong>{user.username}</strong>
          <button type="button" onClick={() => navigator.clipboard.writeText(user.username).then(() => notify('Copied'))}>Copy</button>
        </div>
        <div className="copyline">
          <span>Link</span>
          <strong>{link}</strong>
          <button type="button" onClick={() => navigator.clipboard.writeText(link).then(() => notify('Copied'))}>Copy</button>
        </div>
      </div>
    );
  }

  return <p className="empty">That account page does not exist.</p>;
}

function Info({ label, value }) {
  return <div className="copyline"><span>{label}</span><strong>{value}</strong></div>;
}
