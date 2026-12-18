import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

const ABOUT = [
  ['Terms and Conditions', '/info/terms'],
  ['Deposit and withdraw', '/deposit'],
  ['My account', '/account/basic'],
  ['Play', '/'],
  ['Affiliate', '/affiliate'],
];

const PRODUCT = [
  ['Our games', '/'],
  ['Sports', '/sports'],
  ['Casino', '/casino'],
  ['Lottery', '/lottery'],
];

const METHODS = ['PayNow', 'UOB', 'OCBC', 'Maybank', 'USDT'];

export default function FooterDesign10() {
  const { notify } = useAuth();
  return (
    <footer className="footer footer-design10 d10-foot">
      <div className="d10-foot-grid">
        <div>
          <h3>About Us</h3>
          <ul>
            {ABOUT.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Product Information</h3>
          <ul>
            {PRODUCT.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Follow Us</h3>
          <div className="social-row">
            {['WhatsApp', 'Telegram', 'Facebook'].map((name) => (
              <button key={name} type="button" aria-label={name} onClick={() => notify(`${name} is not connected in this demo.`, 'warn')}>
                {name.slice(0, 1)}
              </button>
            ))}
          </div>
          <p className="d10-note">Play-money demo. No gaming license is claimed here.</p>
        </div>
        <div>
          <h3>Payment Methods</h3>
          <div className="d10-methods">
            {METHODS.map((name) => <span key={name}>{name}</span>)}
          </div>
          <p className="d10-note">Sample labels only. No real payment is collected.</p>
        </div>
      </div>
      <p className="d10-copy">HCGAMES play-money demo. 18+. Balances have no cash value.</p>
    </footer>
  );
}
