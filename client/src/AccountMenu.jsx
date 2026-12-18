import { NavLink } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Icon } from './icons';

export const ACCOUNT_MENU = [
  { to: '/account/basic', label: 'Basic Information', icon: 'user' },
  { to: '/account/vip', label: 'VIP', icon: 'crown' },
  { to: '/account/password', label: 'Change Password', icon: 'lock' },
  { to: '/deposit', label: 'Deposit', icon: 'plus' },
  { to: '/withdraw', label: 'Withdrawal', icon: 'minus' },
  { to: '/account/transfer', label: 'Transfer', icon: 'swap' },
  { to: '/account/bets', label: 'Bet Reports', icon: 'list' },
  { to: '/account/statements', label: 'Statements', icon: 'doc' },
  { to: '/account/bonus', label: 'Bonus', icon: 'gift' },
  { to: '/account/turnover', label: 'Turnover Checking', icon: 'check' },
  { to: '/account/messages', label: 'Messages', icon: 'mail' },
];

export function AccountMenu() {
  return (
    <aside className="side-menu">
      {ACCOUNT_MENU.map((item) => (
        <NavLink key={item.to} to={item.to} className={({ isActive }) => `menu-link${isActive ? ' active' : ''}`}>
          <Icon name={item.icon} size={16} />
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}

export function Gate({ children }) {
  const { user, ready, openAuth } = useAuth();
  if (!ready) return <div className="page-loading">Loading…</div>;
  if (!user) {
    return (
      <div className="gate">
        <h2>Sign in to continue</h2>
        <p>Wallets, bets, and profile pages open after you register or sign in. Balances are play money.</p>
        <div className="row-btns">
          <button type="button" className="btn btn-gold" onClick={() => openAuth('login')}>Sign in</button>
          <button type="button" className="btn btn-dark" onClick={() => openAuth('register')}>Create account</button>
        </div>
      </div>
    );
  }
  return children;
}
