import { useEffect, useState } from 'react';
import { api, CURRENCIES } from './api';
import { useAuth } from './AuthContext';
import { useDesign } from './designs/DesignContext';
import { registerFor } from './designs/load';
import { Icon, Logo } from './icons';

export function AuthModal() {
  const { authOpen, authTab, closeAuth, setUser, notify } = useAuth();
  const { design } = useDesign();
  const Register = registerFor(design.id);
  const [mode, setMode] = useState(authTab);
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    username: localStorage.getItem('remember') || '',
    password: '',
    confirm: '',
    phone: '',
    currency: 'SGD',
    remember: Boolean(localStorage.getItem('remember')),
  });

  useEffect(() => {
    if (authOpen) {
      setMode(authTab);
      setError('');
    }
  }, [authOpen, authTab]);

  useEffect(() => {
    if (!authOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') closeAuth();
    };
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [authOpen, closeAuth]);

  if (!authOpen) return null;

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'forgot') {
        await api.forgot({ username: form.username, phone: form.phone, password: form.password });
        notify('Password updated. Sign in with the new one.');
        setMode('login');
        return;
      }
      const payload = mode === 'register' && design.id === 'design10'
        ? { ...form, confirm: form.password }
        : form;
      const data = mode === 'register'
        ? await api.register(payload)
        : await api.login({ username: form.username, password: form.password });
      localStorage.setItem('token', data.token);
      if (form.remember) localStorage.setItem('remember', form.username);
      else localStorage.removeItem('remember');
      setUser(data.user);
      closeAuth();
      notify(mode === 'register' ? 'Account created' : 'Welcome back');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="overlay" onClick={closeAuth} role="presentation">
      <div className={`modal${design.id === 'design10' ? ' modal-d10' : ''}${design.id === 'design1' ? ' modal-d1' : ''}`} role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal-art">
          <div className="art-glow" />
          <Logo />
          <p className="art-kicker">WELCOME TO</p>
          <h2>HCGAMES</h2>
          <p>Play-money tables, slots, and sports. Nothing here has cash value.</p>
        </div>
        <form className="modal-form" onSubmit={onSubmit}>
          <button type="button" className="modal-x" onClick={closeAuth} aria-label="Close">
            <Icon name="close" />
          </button>
          {design.id === 'design10' && mode !== 'forgot' && (
            <p className="d10-switch">
              {mode === 'register' ? 'Already have an account? ' : 'New here? '}
              <button type="button" onClick={() => { setMode(mode === 'register' ? 'login' : 'register'); setError(''); }}>
                {mode === 'register' ? 'Login' : 'Register'}
              </button>
            </p>
          )}
          {mode !== 'forgot' && (
            <div className="auth-tabs">
              <button type="button" className={mode === 'register' ? 'on' : ''} onClick={() => { setMode('register'); setError(''); }}>Sign Up</button>
              <button type="button" className={mode === 'login' ? 'on' : ''} onClick={() => { setMode('login'); setError(''); }}>Sign In</button>
            </div>
          )}
          <p id="auth-title" className="welcome-line">Welcome to</p>
          <Logo word />
          {mode !== 'forgot' && design.id !== 'design1' && (
            <div className="socials">
              <button type="button" onClick={() => notify('Use the account form in this demo.', 'warn')}>
                <span className="g">G</span>Google
              </button>
              <button type="button" onClick={() => notify('Use the account form in this demo.', 'warn')}>
                <span className="t">✈</span>Telegram
              </button>
              {mode === 'register' && (
                <button type="button" onClick={() => notify('Use the account form in this demo.', 'warn')}>
                  <span className="o">⚡</span>Oneclick
                </button>
              )}
            </div>
          )}
          {mode === 'forgot' && <h3 className="forgot-title">Reset password</h3>}
          <label className="field">
            <input aria-label="Account name" placeholder={design.id === 'design1' ? 'Username' : 'Account Name'} value={form.username} onChange={(event) => set('username', event.target.value)} autoComplete="username" />
          </label>
          {mode !== 'login' && design.id !== 'design1' && (
            <label className="field">
              <input aria-label="Mobile phone" placeholder="Mobile Phone" value={form.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" />
            </label>
          )}
          <label className="field field-secret">
            <input aria-label={mode === 'forgot' ? 'New password' : 'Password'} placeholder={mode === 'forgot' ? 'New Password' : 'Password'} type={show ? 'text' : 'password'} value={form.password} onChange={(event) => set('password', event.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            <button type="button" className="eye" onClick={() => setShow((value) => !value)} aria-label="Toggle password visibility">
              <Icon name={show ? 'eye-off' : 'eye'} size={16} />
            </button>
          </label>
          {mode === 'register' && <Register form={form} set={set} show2={show2} setShow2={setShow2} />}
          {mode !== 'login' && design.id === 'design1' && (
            <label className="field">
              <input aria-label="Contact number" placeholder="Contact Number" value={form.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" />
            </label>
          )}
          {mode === 'register' && design.id === 'design1' && (
            <label className="field">
              <select aria-label="Currency" value={form.currency} onChange={(event) => set('currency', event.target.value)}>
                {CURRENCIES.map((code) => <option key={code}>{code}</option>)}
              </select>
            </label>
          )}
          {mode === 'login' && (
            <div className="login-extra">
              <label>
                <input type="checkbox" checked={form.remember} onChange={(event) => set('remember', event.target.checked)} />
                Remember me
              </label>
              <button type="button" className="linkish" onClick={() => { setMode('forgot'); setError(''); }}>Forgot Password?</button>
            </div>
          )}
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-gold btn-block" type="submit" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'register' ? (design.id === 'design1' ? 'Submit' : 'Register') : mode === 'forgot' ? 'Update password' : 'Sign in'}
          </button>
          {mode === 'forgot' && (
            <button type="button" className="linkish center" onClick={() => setMode('login')}>Back to sign in</button>
          )}
          {mode === 'register' && <p className="fine">18+ entertainment demo. Play money has no cash value.</p>}
        </form>
      </div>
    </div>
  );
}
