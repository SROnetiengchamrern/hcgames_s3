import { Link } from 'react-router-dom';
import { Logo } from '../../icons';
import { FOOT_BRANDS, FOOT_CASH, FOOT_SERVICE, imageUrl } from '../design1/images';

export default function FooterDesign1() {
  return (
    <footer className="d1-foot">
      <div className="d1-foot-top">
        <div className="d1-foot-brands">
          {FOOT_BRANDS.map((file) => (
            <span key={file} className="d1-foot-brand">
              <img src={imageUrl(file)} alt="" />
            </span>
          ))}
        </div>
        <div className="d1-foot-demo">
          <strong>Play money</strong>
          <p>Demo wallet only. Balances have no cash value, and no bank or crypto payment is collected.</p>
        </div>
        <div className="d1-foot-service">
          {FOOT_SERVICE.map((item) => (
            <span key={item.label} className="d1-foot-svc" title={item.label}>
              <img src={imageUrl(item.icon)} alt={item.label} />
            </span>
          ))}
        </div>
      </div>

      <div className="d1-foot-about">
        <div className="d1-foot-mark">
          <Logo />
        </div>
        <div className="d1-foot-about-copy">
          <p>HCGAMES is a play-money casino demo. Tables, slots, and sports use a demo balance with no cash value.</p>
          <p>Register to open the demo wallet, try the lobby, and use the support inbox. Deposits and withdrawals stay inside the play balance.</p>
        </div>
        <div className="d1-foot-cash">
          {FOOT_CASH.map((file) => (
            <img key={file} src={imageUrl(file)} alt="" />
          ))}
        </div>
      </div>

      <div className="d1-copy">
        <img className="d1-suit d1-suit-diamond" src={imageUrl('ico/diamond_suit_color.svg')} alt="" />
        <img className="d1-suit d1-suit-club" src={imageUrl('ico/club_suit_color.svg')} alt="" />
        <span>Copyright © HCGAMES 2026, All Rights Reserved. | 18+</span>
        <Link to="/info/faq">Frequently Asked Questions</Link>
        <Link to="/info/about">About Us</Link>
        <Link to="/info/general">General</Link>
        <Link to="/info/terms">Terms & Condition</Link>
      </div>
    </footer>
  );
}
