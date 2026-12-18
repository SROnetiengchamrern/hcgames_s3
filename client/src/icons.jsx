import { useDesign } from './designs/DesignContext';

export function Icon({ name, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  switch (name) {
    case 'menu':
      return <svg {...props}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case 'home':
      return <svg {...props}><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" /></svg>;
    case 'cards':
      return <svg {...props}><rect x="3" y="5" width="12" height="14" rx="2" /><path d="M9 5.5 14 3.5a2 2 0 0 1 2.6 1.1L20 14" /></svg>;
    case 'slots':
      return <svg {...props}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 4v16M16 4v16M3 9h18M3 15h18" /></svg>;
    case 'ball':
      return <svg {...props}><circle cx="12" cy="12" r="8" /><path d="M12 4c2 2.2 2 13.8 0 16M4 12h16M6.5 7.5c3 1 8 1 11 0M6.5 16.5c3-1 8-1 11 0" /></svg>;
    case 'rocket':
      return <svg {...props}><path d="M14 4c3 2 5 6 5 9-3 1-6 1-8 0-1-3 0-7 3-9z" /><path d="M8 14l-2 6 5-2M9 10h.01" /></svg>;
    case 'fish':
      return <svg {...props}><path d="M4 12s3-5 9-5 7 5 7 5-1 5-7 5-9-5-9-5z" /><path d="M20 12l2.5-3v6zM9 12h.01" /></svg>;
    case 'ticket':
      return <svg {...props}><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" /></svg>;
    case 'medal':
      return <svg {...props}><circle cx="12" cy="14" r="5" /><path d="M9 4h6l-1 6H10z" /></svg>;
    case 'gift':
      return <svg {...props}><rect x="4" y="10" width="16" height="9" rx="1" /><path d="M4 10h16V7H4zM12 7v12M12 7c-2 0-3-3-1.5-3S12 6 12 7zM12 7c2 0 3-3 1.5-3S12 6 12 7z" /></svg>;
    case 'megaphone':
      return <svg {...props}><path d="M5 10v4l12 4V6zM5 12H3M8 14.5V18a2 2 0 0 0 2 2h1" /></svg>;
    case 'download':
      return <svg {...props}><path d="M12 4v10M8 10l4 4 4-4M5 19h14" /></svg>;
    case 'headset':
      return <svg {...props}><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1" /><rect x="17" y="13" width="4" height="6" rx="1" /></svg>;
    case 'search':
      return <svg {...props}><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></svg>;
    case 'eye':
      return <svg {...props}><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="2.5" /></svg>;
    case 'eye-off':
      return <svg {...props}><path d="M4 5l16 14M9.5 9.7A6 6 0 0 0 6 12M14.5 14.2A4 4 0 0 1 10 10" /><path d="M3 12s3.5-6 9-6c1.2 0 2.3.3 3.3.8M21 12s-1.4 2.4-3.8 4.2" /></svg>;
    case 'bell':
      return <svg {...props}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5z" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>;
    case 'wallet':
      return <svg {...props}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16 14h2" /></svg>;
    case 'refresh':
      return <svg {...props}><path d="M20 12a8 8 0 1 1-2.2-5.5" /><path d="M20 4v5h-5" /></svg>;
    case 'user':
      return <svg {...props}><circle cx="12" cy="8" r="3" /><path d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19" /></svg>;
    case 'crown':
      return <svg {...props}><path d="M4 16 6 8l4 4 2-6 2 6 4-4 2 8z" /></svg>;
    case 'lock':
      return <svg {...props}><rect x="6" y="11" width="12" height="8" rx="1.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case 'plus':
      return <svg {...props}><path d="M12 6v12M6 12h12" /></svg>;
    case 'minus':
      return <svg {...props}><path d="M6 12h12" /></svg>;
    case 'swap':
      return <svg {...props}><path d="M7 7h11l-3-3M17 17H6l3 3" /></svg>;
    case 'list':
      return <svg {...props}><path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01" /></svg>;
    case 'doc':
      return <svg {...props}><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" /><path d="M14 3v6h6M8 13h8M8 17h6" /></svg>;
    case 'check':
      return <svg {...props}><circle cx="12" cy="12" r="8" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>;
    case 'mail':
      return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
    case 'logout':
      return <svg {...props}><path d="M10 7V5H5v14h5v-2M10 12h9M16 9l3 3-3 3" /></svg>;
    case 'close':
      return <svg {...props}><path d="M6 6l12 12M18 6 6 18" /></svg>;
    case 'speaker':
      return <svg {...props}><path d="M4 10h3l4-3v10l-4-3H4zM16 9a4 4 0 0 1 0 6" /></svg>;
    case 'chevron':
      return <svg {...props}><path d="m9 6 6 6-6 6" /></svg>;
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2 2.5 2 13.5 0 16M12 4c-2 2.5-2 13.5 0 16" /></svg>;
    case 'warning':
      return <svg {...props}><path d="M12 4 3 19h18z" /><path d="M12 10v4M12 16.5h.01" /></svg>;
    case 'send':
      return <svg {...props}><path d="m4 12 16-7-6 16-2-6z" /></svg>;
    case 'copy':
      return <svg {...props}><rect x="8" y="8" width="11" height="11" rx="1.5" /><path d="M5 15V5h10" /></svg>;
    case 'fire':
      return <svg {...props}><path d="M12 3s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-3-1 3 2 3 2 5 0-4 1-6 1-10z" /></svg>;
    default:
      return null;
  }
}

const dirLogos = import.meta.glob('./content/*/images/logo/logo_*.png', { eager: true, import: 'default' });

function dirLogo(designId, dir) {
  if (!dir) return '';
  const exact = dirLogos[`./content/${designId}/images/logo/logo_${dir}.png`];
  if (exact) return exact;
  const found = Object.entries(dirLogos).find(([path]) => path.endsWith(`/logo_${dir}.png`));
  return found ? found[1] : '';
}

export function Logo({ word = true }) {
  const { design, dir } = useDesign();
  const src = dirLogo(design.id, dir);
  if (src) {
    return (
      <span className="logo">
        <img className="logo-dir" src={src} alt={dir} />
      </span>
    );
  }
  return (
    <span className="logo">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="24,1.5 45,13.5 45,34.5 24,46.5 3,34.5 3,13.5" fill="#f6c445" />
        <polygon points="24,8 38.5,16.4 38.5,31.6 24,40 9.5,31.6 9.5,16.4" fill="#17140c" />
        <text x="24" y="29" textAnchor="middle" fontFamily="Manrope, Segoe UI, sans-serif" fontSize="12" fontWeight="800" fill="#f6c445">HC</text>
      </svg>
      {word && <span className="logo-type">HCGAMES</span>}
    </span>
  );
}
