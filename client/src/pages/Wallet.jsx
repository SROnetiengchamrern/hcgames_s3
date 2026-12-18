import { useEffect, useState } from 'react';
import { api, money } from '../api';
import { AccountMenu, Gate } from '../AccountMenu';
import { useAuth } from '../AuthContext';
import { Icon } from '../icons';

const BANKS = [
  { id: 'paynow', name: 'PayNow', accountName: 'HCGAMES DEMO', accountNo: '81234567' },
  { id: 'uob', name: 'UOB', accountName: 'HCGAMES DEMO', accountNo: '3578123401' },
  { id: 'ocbc', name: 'OCBC', accountName: 'HCGAMES DEMO', accountNo: '5501239876' },
  { id: 'maybank', name: 'Maybank', accountName: 'HCGAMES DEMO', accountNo: '041234556677' },
];

const WITHDRAW_BANKS = ['UOB', 'OCBC', 'Maybank', 'DBS', 'POSB'];

export function Deposit() {
  return (
    <div className="page">
      <Gate>
        <div className="split">
          <AccountMenu />
          <DepositPanel />
        </div>
      </Gate>
    </div>
  );
}

export function Withdraw() {
  return (
    <div className="page">
      <Gate>
        <div className="split">
          <AccountMenu />
          <WithdrawPanel />
        </div>
      </Gate>
    </div>
  );
}

function DepositPanel() {
  const { user, setUser, notify } = useAuth();
  const [tab, setTab] = useState('deposit');
  const [method, setMethod] = useState('');
  const [amount, setAmount] = useState('100');
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const online = method === 'online';
  const selected = BANKS.find((bank) => bank.id === method);

  useEffect(() => {
    document.title = 'Deposit · HCGAMES';
  }, []);

  useEffect(() => {
    if (tab !== 'list') return;
    api.transactions().then((data) => {
      setRows(data.transactions.filter((item) => item.type === 'deposit'));
    }).catch((err) => notify(err.message, 'warn'));
  }, [tab, notify]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.deposit({ amount: Number(amount), method: tab === 'usdt' ? 'usdt' : online ? 'paynow' : method });
      setUser(data.user);
      notify(`Play balance credited ${user.currency} ${money(amount)}`);
      setTab('list');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel">
      <div className="tabs">
        <button type="button" className={tab === 'deposit' ? 'on' : ''} onClick={() => setTab('deposit')}>DEPOSIT</button>
        <button type="button" className={tab === 'usdt' ? 'on' : ''} onClick={() => setTab('usdt')}>USDT</button>
        <button type="button" className={tab === 'list' ? 'on' : ''} onClick={() => setTab('list')}>DEPOSIT LIST</button>
      </div>
      {tab === 'list' ? (
        <TxTable rows={rows} currency={user.currency} />
      ) : (
        <form onSubmit={submit} className="wallet-form">
          {tab === 'deposit' ? (
            <>
              <p className="kicker">Online Payment</p>
              <button type="button" className={`paynow${online ? ' on' : ''}`} onClick={() => setMethod('online')}>PAY NOW</button>
              {online && (
                <>
                  <AmountField currency={user.currency} amount={amount} setAmount={setAmount} />
                  <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit deposit'}</button>
                  <DepositNotice />
                </>
              )}
              <p className="kicker">Deposit</p>
              <div className="banks">
                {BANKS.map((bank) => (
                  <button type="button" key={bank.id} className={method === bank.id ? 'on' : ''} onClick={() => setMethod(bank.id)}>
                    {bank.name}
                  </button>
                ))}
              </div>
              {selected && (
                <>
                  <CopyLine label="Account name" value={selected.accountName} />
                  <CopyLine label="Account number" value={selected.accountNo} />
                  <AmountField currency={user.currency} amount={amount} setAmount={setAmount} />
                  <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit deposit'}</button>
                  <DepositNotice />
                </>
              )}
            </>
          ) : (
            <>
              <p className="kicker">USDT · TRC20 demo address</p>
              <CopyLine label="Address" value="TDemoHCGAMES8w7k2pQ9" />
              <AmountField currency={user.currency} amount={amount} setAmount={setAmount} />
              <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit deposit'}</button>
              <DepositNotice />
            </>
          )}
        </form>
      )}
    </section>
  );
}

function WithdrawPanel() {
  const { user, setUser, notify } = useAuth();
  const [tab, setTab] = useState('main');
  const [bank, setBank] = useState(WITHDRAW_BANKS[0]);
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const wallet = tab === 'free' ? 'free' : 'main';

  useEffect(() => {
    document.title = 'Withdraw · HCGAMES';
  }, []);

  function load() {
    api.transactions().then((data) => {
      setRows(data.transactions.filter((item) => item.type === 'withdraw'));
    }).catch((err) => notify(err.message, 'warn'));
  }

  useEffect(() => {
    if (tab === 'list') load();
  }, [tab]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api.withdraw({
        wallet,
        bank,
        accountName,
        accountNumber,
        amount: Number(amount),
      });
      setUser(data.user);
      notify('Withdrawal recorded. Play balance updated.');
      setAmount('');
      setTab('list');
    } catch (err) {
      notify(err.message, 'warn');
    } finally {
      setBusy(false);
    }
  }

  const remaining = Math.max(0, (user.turnoverRequired || 0) - (user.turnoverDone || 0));

  return (
    <section className="panel">
      <div className="tabs">
        <button type="button" className={tab === 'main' ? 'on' : ''} onClick={() => setTab('main')}>WITHDRAWAL</button>
        <button type="button" className={tab === 'free' ? 'on' : ''} onClick={() => setTab('free')}>WITHDRAW FREE EVENT</button>
        <button type="button" className={tab === 'list' ? 'on' : ''} onClick={() => setTab('list')}>WITHDRAWAL LIST</button>
      </div>
      {tab === 'list' ? (
        <TxTable rows={rows} currency={user.currency} />
      ) : (
        <form onSubmit={submit} className="wallet-form">
          <p className="kicker">Bank</p>
          <div className="banks">
            {WITHDRAW_BANKS.map((name) => (
              <button type="button" key={name} className={bank === name ? 'on' : ''} onClick={() => setBank(name)}>{name}</button>
            ))}
          </div>
          <Field label="Bank Account Name" value={accountName} onChange={setAccountName} placeholder="Name on the account" />
          <Field label="Bank Account Number" value={accountNumber} onChange={setAccountNumber} placeholder="Account number" />
          <Field label="Amount" value={amount} onChange={setAmount} numeric placeholder="0.00" />
          <p className="hint">
            Available {wallet === 'free' ? 'free event' : 'main'} balance: {user.currency} {money(wallet === 'free' ? user.freeBalance : user.mainBalance)}
            {wallet === 'main' && remaining > 0 ? ` · Turnover left ${user.currency} ${money(remaining)}` : ''}
          </p>
          <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'SUBMIT'}</button>
          <Notice title="HCGAMES WITHDRAWAL — IMPORTANT NOTICE">
            <li>Withdrawals in this demo only reduce play balance. No payout is sent to a bank.</li>
            <li>Main-wallet withdrawals wait until deposit turnover is finished. Free-event balance does not.</li>
            <li>Sample account numbers stay inside the demo and are not forwarded anywhere.</li>
          </Notice>
        </form>
      )}
    </section>
  );
}

const QUICK_AMOUNTS = [5, 10, 20, 50, 100];

function AmountField({ currency, amount, setAmount }) {
  return (
    <>
      <label className="stack">
        Amount ({currency})
        <input value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="decimal" />
      </label>
      <div className="amounts">
        {QUICK_AMOUNTS.map((value) => (
          <button type="button" key={value} className={Number(amount) === value ? 'on' : ''} onClick={() => setAmount(String(value))}>
            {value}
          </button>
        ))}
      </div>
    </>
  );
}

function DepositNotice() {
  return (
    <Notice title="HCGAMES DEPOSIT — IMPORTANT NOTICE">
      <li>This is a play-money demo. Submitting credits your balance immediately. No bank or crypto transfer is made.</li>
      <li>Deposits add a 1× turnover requirement before a main-wallet withdrawal.</li>
      <li>Use a personal name only if you are rehearsing the form. Do not send real funds to the sample account details.</li>
    </Notice>
  );
}

function Field({ label, value, onChange, numeric, placeholder }) {
  return (
    <label className="stack">
      <span>{label}</span>
      <input value={value} placeholder={placeholder} inputMode={numeric ? 'decimal' : 'text'} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function CopyLine({ label, value }) {
  const { notify } = useAuth();
  return (
    <div className="copyline">
      <span>{label}</span>
      <strong>{value}</strong>
      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(value).then(() => notify('Copied'))}
      >
        Copy
      </button>
    </div>
  );
}

function TxTable({ rows, currency }) {
  if (!rows.length) return <p className="empty">No records yet.</p>;
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{new Date(row.createdAt).toLocaleString()}</td>
              <td>{row.method}</td>
              <td>{currency} {money(Math.abs(row.amount))}</td>
              <td className="status">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Notice({ title, children }) {
  return (
    <div className="notice">
      <h3><Icon name="warning" size={16} /> {title}</h3>
      <ul>{children}</ul>
    </div>
  );
}
