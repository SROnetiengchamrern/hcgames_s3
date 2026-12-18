import { useEffect, useMemo, useState } from 'react';
import { api } from '../../api';
import { useDesign } from '../DesignContext';
import { GameCard } from '../../GameCard';
import { imageUrl, lobbyCards } from '../design10/images';
import { PromoStrip } from '../design10/PromoStrip';

const D10_TITLE = {
  live: ['Casino', 'icon/casino.png'],
  slots: ['Slot', 'icon/slot.png'],
  sports: ['Sport', 'icon/sport.png'],
  crash: ['Crash', 'icon/slot.png'],
  fishing: ['Fishing', 'icon/slot.png'],
  lottery: ['Number', 'icon/number.png'],
  cockfight: ['Cockfight', 'icon/cockfight.png'],
  free: ['Free Event', 'gift.gif'],
};

const META = {
  live: ['Live Casinos', 'cards', 'Live Casinos'],
  slots: ['Slots', 'slots', 'Slots'],
  sports: ['Sports', 'ball', 'Sports'],
  crash: ['Crash', 'rocket', 'Crash'],
  fishing: ['Fishing', 'fish', 'Fishing'],
  lottery: ['Lottery', 'ticket', 'Lottery'],
  cockfight: ['Cockfight', 'medal', 'Cockfight'],
  free: ['Free Event', 'gift', 'Free Event'],
};

export function LobbyFrame({ id, Title }) {
  const { design } = useDesign();
  const [title, icon, crumb] = META[id];
  const [games, setGames] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setQuery('');
    document.title = `${title} · HCGAMES`;
    if (design.id === 'design10') {
      setGames(lobbyCards(id));
      setLoading(false);
      return undefined;
    }
    api.games(id)
      .then((data) => setGames(data.games))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    return undefined;
  }, [design.id, id, title]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return games;
    return games.filter((game) => game.name.toLowerCase().includes(needle));
  }, [games, query]);

  const banners = design.game === 'banners' || (design.game === 'lobby' && (id === 'slots' || id === 'fishing' || id === 'crash'));

  return (
    <div className={`page lobby-${id}`}>
      {design.id === 'design10' ? (
        <p className="d10-lobby-title">
          <img src={imageUrl(D10_TITLE[id][1])} alt="" />
          <span>{D10_TITLE[id][0]}</span>
        </p>
      ) : (
        <Title
          title={title}
          icon={icon}
          crumb={crumb}
          count={loading ? '' : `${visible.length} Games`}
          query={query}
          setQuery={setQuery}
        />
      )}
      {design.id !== 'design10' && id === 'cockfight' && <p className="hint">Color matchups only. This demo has no live animal content.</p>}
      {design.id !== 'design10' && id === 'free' && <p className="hint">These games stake the free-event wallet. Claim code WELCOME on the promo page.</p>}
      {error && <p className="form-error">{error}</p>}
      <div className={`ggrid${banners ? ' banners' : ''}${design.game === 'list' ? ' game-list' : ''}`}>
        {loading
          ? Array.from({ length: 6 }, (_, index) => <div key={index} className="gcard skeleton" />)
          : visible.map((game) => <GameCard key={game.image || game.id} game={game} layout={design.game} />)}
      </div>
      {!loading && visible.length === 0 && <p className="empty">No games match that search.</p>}
      {design.id === 'design10' && <PromoStrip />}
    </div>
  );
}
