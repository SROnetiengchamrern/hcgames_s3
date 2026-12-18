import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { Logo } from '../../icons';

const FOOT_GAMES = [
  ['Popular Games', '/'],
  ['Slots', '/slots'],
  ['Live Casino', '/casino'],
  ['Sport', '/sports'],
  ['Fishing', '/fishing'],
  ['Crash', '/crash'],
  ['Cockfight', '/cockfight'],
  ['Lottery', '/lottery'],
];

const FOOT_SPECIAL = [
  ['Affiliate', '/affiliate'],
  ['Referral', '/account/referral'],
  ['VIP', '/account/vip'],
  ['Achievement', '/account/vip'],
  ['Wheel Spin', '/play/welcome-wheel'],
  ['Gifts Points', '/account/bonus'],
  ['Promo Code', '/promo'],
];

const FOOT_INFO = [
  ['Terms and Conditions', '/info/terms'],
  ['General', '/info/general'],
  ['About Us', '/info/about'],
  ['Frequently Asked Questions', '/info/faq'],
];

export function FooterFrame({ designId }) {
  const { notify } = useAuth();
  return (
    <footer className={`footer footer-${designId}`}>
      <div className="foot-grid">
        <FootCol title="Game Category" links={FOOT_GAMES} />
        <FootCol title="Specials" links={FOOT_SPECIAL} />
        <FootCol title="Informations" links={FOOT_INFO} />
        <div>
          <h3>Follow us</h3>
          <div className="social-row">
            {['WhatsApp', 'Telegram', 'Facebook', 'Instagram'].map((name) => (
              <button key={name} type="button" aria-label={name} onClick={() => notify(`${name} is not connected in this demo.`, 'warn')}>
                {name.slice(0, 1)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="powered">
        <span>Powered By</span>
        <Logo />
      </div>
      <p className="legal">18+ entertainment demo. Play money has no cash value and no real payment is collected.</p>
    </footer>
  );
}

function FootCol({ title, links }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {links.map(([label, to]) => (
          <li key={label}><Link to={to}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
