const { attachApi } = require('./apiGames');
const { catalogGames } = require('./gameCatalog');

const CDN = 'https://d3h1yom8coubmj.cloudfront.net/content/design15/images';

function g(id, name, categories, kind, file, provider, hot = false, logoFile = '') {
  return {
    id,
    name,
    categories,
    kind,
    provider,
    hot,
    image: `${CDN}/${file}`,
    logo: logoFile ? `${CDN}/${logoFile}` : '',
    frame: logoFile ? 'banner' : 'poster',
    colors: ['#24180c', '#5a3d12'],
    mark: '',
  };
}

const games = [
  g('crazy-time', 'Crazy Time', ['popular'], 'wheel', 'new-game/crazy_time.webp', 'EVO', true),
  g('funky-time', 'Funky Time', ['popular'], 'wheel', 'new-game/funky_time.webp', 'EVO'),
  g('ice-fishing', 'Ice Fishing', ['popular'], 'fish', 'new-game/ice_fishing.webp', 'EVO'),
  g('monopoly-big-baller', 'Monopoly Big Baller', ['popular'], 'wheel', 'new-game/monopoly_big_baller.webp', 'EVO'),
  g('crazy-balls', 'Crazy Balls', ['popular'], 'lottery', 'new-game/crazy_balls.webp', 'EVO'),
  g('baccarat', 'Baccarat', ['popular'], 'table', 'new-game/baccarat.webp', 'SEXY'),
  g('roulette', 'Roulette', ['popular'], 'wheel', 'new-game/roulette.webp', 'SEXY'),
  g('dragon-tiger', 'Dragon Tiger', ['popular'], 'table', 'new-game/dragon_tiger.webp', 'SEXY'),

  g('evo-casino', 'EVO Casino', ['live'], 'table', 'casinos/evo.png', 'EVO', true),
  g('pp-casino', 'PP Casino', ['live'], 'table', 'casinos/pp_ca.png', 'PP'),
  g('dg99-casino', 'DG99 Casino', ['live'], 'table', 'casinos/dg99.png', 'DG99'),
  g('wm-casino', 'WM Casino', ['live'], 'table', 'casinos/wm.png', 'WM'),
  g('sexy-casino', 'Sexy Casino', ['live'], 'table', 'casinos/sexy.png', 'SEXY'),
  g('sa-casino', 'SA Casino', ['live'], 'table', 'casinos/sa.png', 'SA'),
  g('yeebet', 'Yeebet', ['live'], 'table', 'casinos/yeebet.png', 'YEEBET'),
  g('ofa-casino', 'OFA Casino', ['live'], 'table', 'casinos/ofa_casino.png', 'OFA'),

  g('pragmatic-play', 'Pragmatic Play', ['slots'], 'slot', 'provider/pplay.png', 'PP', true, 'provider/slots_pplay.png'),
  g('jili', 'JILI', ['slots'], 'slot', 'provider/jili.png', 'JILI', false, 'provider/slots_jili.png'),
  g('joker', 'Joker', ['slots'], 'slot', 'provider/joker.png', 'JOKER', false, 'provider/slots_joker.png'),
  g('cq9', 'CQ9', ['slots'], 'slot', 'provider/cq9.png', 'CQ9', false, 'provider/slots_cq9.png'),
  g('playstar', 'Playstar', ['slots'], 'slot', 'provider/playstar.png', 'PLAYSTAR', false, 'provider/slots_playstar.png'),
  g('dragoon', 'Dragoon', ['slots'], 'slot', 'provider/dragoon.png', 'DRAGOON', false, 'provider/slots_dragoon.png'),
  g('fastspin', 'Fastspin', ['slots'], 'slot', 'provider/fastspin.png', 'FASTSPIN', false, 'provider/slots_fastspin.png'),
  g('hacksaw', 'Hacksaw', ['slots'], 'slot', 'provider/hacksaw.png', 'HACKSAW', false, 'provider/slots_hacksaw.png'),
  g('netent', 'NetEnt', ['slots'], 'slot', 'provider/netent.png', 'NETENT', false, 'provider/slots_netent.png'),
  g('relax', 'Relax', ['slots'], 'slot', 'provider/relax.png', 'RELAX', false, 'provider/slots_relax.png'),
  g('btg', 'Big Time Gaming', ['slots'], 'slot', 'provider/btg.png', 'BTG', false, 'provider/slots_btg.png'),
  g('live22', 'Live22', ['slots'], 'slot', 'provider/live22.png', 'LIVE22', false, 'provider/slots_live22.png'),

  g('afb-sports', 'AFB Sports', ['sports'], 'sport', 'sports/afb2.png', 'AFB', true),
  g('cmd-sports', 'CMD368 Sports', ['sports'], 'sport', 'sports/cmd_sports.png', 'CMD'),
  g('horse-racing', 'Horse Racing', ['sports'], 'sport', 'sports/horse.png', 'HORSE'),
  g('tf-gaming', 'TF Gaming', ['sports'], 'sport', 'sports/tf.png', 'TF'),

  g('fishing', 'Fishing', ['fishing'], 'fish', 'provider/fishing.png', 'FISH', true, 'provider/slots_fishing.png'),

  g('aviatrix', 'Aviatrix', ['crash'], 'crash', 'provider/slots_aviatrix.png', 'AVX', true, 'provider/slots_slots_aviatrix.png'),
  g('crash-bang', 'Crash Bang', ['crash'], 'crash', 'provider/slots_crashbang.png', 'CRASH', false, 'provider/slots_slots_crashbang.png'),
  g('inout', 'InOut', ['crash'], 'crash', 'provider/slots_inout.png', 'INOUT', false, 'provider/slots_slots_inout.png'),

  g('4d-lottery', '4D Lottery', ['lottery'], 'lottery', 'lottery/4d_lottery.png', '4D', true),

  g('cf361', 'CF361', ['cockfight'], 'fight', 'cocks/cf361.png', 'CF361'),
  g('ga28', 'GA28', ['cockfight'], 'fight', 'cocks/ga28cf.png', 'GA28'),
  g('sb24', 'SB24', ['cockfight'], 'fight', 'cocks/sb24cf.png', 'SB24'),
  g('sv388', 'SV388', ['cockfight'], 'fight', 'cocks/sv388.png', 'SV388', true),

  g('welcome-wheel', 'Welcome Wheel', ['free'], 'wheel', 'new-game/crazy_time.webp', 'HCG', true),
  g('free-spin-vault', 'Free Spin Vault', ['free'], 'slot', 'provider/pplay.png', 'HCG'),
  g('daily-spark', 'Daily Spark', ['free'], 'wheel', 'new-game/roulette.webp', 'HCG'),
];

function listGames(category) {
  if (!category) {
    const demo = games.filter((game) => game.categories.includes('popular') || game.categories.includes('free'));
    return [...demo.map((game) => attachApi(game)), ...catalogGames()];
  }
  if (category === 'popular') {
    return games.filter((game) => game.categories.includes('popular')).map((game) => attachApi(game));
  }
  if (category === 'free') {
    const demo = games.filter((game) => game.categories.includes('free')).map((game) => attachApi(game));
    return [...demo, ...catalogGames('free')];
  }
  const fromCatalog = catalogGames(category);
  if (fromCatalog.length) return fromCatalog;
  return games.filter((game) => game.categories.includes(category)).map((game) => attachApi(game));
}

function getGame(id) {
  const game = games.find((item) => item.id === id);
  if (game) return attachApi(game);
  return catalogGames().find((item) => item.id === id) || null;
}

module.exports = { games, listGames, getGame, CDN };
