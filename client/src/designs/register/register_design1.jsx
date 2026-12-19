import { Icon } from '../../icons';

export default function RegisterDesign1({ form, set, show2, setShow2 }) {
  return (
    <label className="field field-secret">
      <input aria-label="Confirm password" placeholder="Confirm Password" type={show2 ? 'text' : 'password'} value={form.confirm} onChange={(event) => set('confirm', event.target.value)} autoComplete="new-password" />
      <button type="button" className="eye" onClick={() => setShow2((value) => !value)} aria-label="Toggle confirm password visibility">
        <Icon name={show2 ? 'eye-off' : 'eye'} size={16} />
      </button>
    </label>
  );
}
