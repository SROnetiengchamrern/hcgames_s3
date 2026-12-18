import { CURRENCIES } from '../../api';

export default function RegisterDesign10({ form, set }) {
  return (
    <div className="register-fields register-design10">
      <label className="field">
        <select aria-label="Currency" value={form.currency} onChange={(event) => set('currency', event.target.value)}>
          {CURRENCIES.map((code) => <option key={code}>{code}</option>)}
        </select>
      </label>
      <label className="d10-terms">
        <input type="checkbox" required />
        <span>I confirm I am over 18 and this is a play-money demo.</span>
      </label>
    </div>
  );
}
