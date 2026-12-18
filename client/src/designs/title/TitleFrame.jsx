import { Link } from 'react-router-dom';
import { Icon } from '../../icons';

export function TitleFrame({ designId, title, icon, crumb, count, query, setQuery }) {
  return (
    <div className={`page-head title-${designId}`}>
      <div>
        <p className="crumb"><Link to="/">Home</Link> / {crumb}</p>
        <h1><Icon name={icon} size={20} /> {title} <span>{count}</span></h1>
      </div>
      <label className="search">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find your game" aria-label="Find your game" />
        <Icon name="search" size={16} />
      </label>
    </div>
  );
}
