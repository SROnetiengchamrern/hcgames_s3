import { CURRENCIES } from '../../api';
import { Icon } from '../../icons';

export function RegisterFrame({ designId, form, set, show2, setShow2 }) {
  return (
    <div className={`register-fields register-${designId}`}>
      <label className="field field-secret">
        <input aria-label="Confirm password" placeholder="Confirm Password" type={show2 ? 'text' : 'password'} value={form.confirm} onChange={(event) => set('confirm', event.target.value)} autoComplete="new-password" />
        <button type="button" className="eye" onClick={() => setShow2((value) => !value)} aria-label="Toggle confirm password visibility">
          <Icon name={show2 ? 'eye-off' : 'eye'} size={16} />
        </button>
      </label>
      <label className="field">
        <select aria-label="Currency" value={form.currency} onChange={(event) => set('currency', event.target.value)}>
          {CURRENCIES.map((code) => <option key={code}>{code}</option>)}
        </select>
      </label>
    </div>
  );
}
