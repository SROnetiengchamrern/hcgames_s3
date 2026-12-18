const fs = require('fs');

const JILI = 'https://game-link.api-a4.com/s3/source-sys301/jili-mem.mexora.xyz';
const JILI2 = 'https://game-link.api-a4.com/s3/source-sys309/jilislots.855link.com';

const apiGames = {
  casino: 'https://gd88.api-a3.com',
  casino_allbet: 'https://allbet.api-a3.com',
  miki: 'https://miki.855link.com',
  n2live: 'https://n2live.855link.com',
  fight: 'https://game-link.api-a4.com/s3/source-sys306/sv388-mem.mluxara.xyz',
  sexy: 'https://game-link.api-a4.com/s3/source-sys303/sexy-mem.peuralix.xyz',
  wm_casino: 'https://game-link.api-a4.com/s3/source-sys301/wm-mem.mexora.xyz',
  slots_dragoonsoft: 'https://ds-mem.mexora.xyz',
  slots_bestgamer: 'https://afbslots-mem.auantyx.xyz',
  slots_playstar: 'https://game-link.api-a4.com/s3/source-sys303/ps-mem.peuralix.xyz',
  casino_tga: 'https://afbcasino.api-a3.com',
  afb_casino: 'https://afbcasino.api-a3.com',
  dg99_casino: 'https://game-link.api-a4.com/s3/source-sys304/dg99-mem.mexora.xyz',
  afbsports2: 'https://game-link.api-a4.com/s3/source-sys301/afb2-mem.auantyx.xyz',
  cmd_sports: 'https://game-link.api-a4.com/s3/source-sys307/cmd-mem.zlgoryn.xyz',
  saba_sports: 'https://game-link.api-a4.com/s3/source-sys305/saba.api-a3.com',
  tf_sports: 'https://game-link.api-a4.com/s3/source-sys306/tf-mem.mluxara.xyz',
  evo_casino: 'https://evo-mem.zlgoryn.xyz',
  slots_jili: JILI,
  slots_jili2: JILI2,
  slots_fc: 'https://game-link.api-a4.com/s3/source-sys304/fc-mem.mexora.xyz',
  slots_pplay: 'https://game-link.api-a4.com/s3/source-sys301/pplay-mem.auantyx.xyz',
  slots_cq9: 'https://cq9-mem.peuralix.xyz',
  slots_live22: 'https://game-link.api-a4.com/s3/source-sys305/l22-mem.myvera.xyz',
  slots_jdb: 'https://jdb-mem.peuralix.xyz',
  slots_haba_index: 'https://game-link.api-a4.com/s3/source-sys305/haba-mem.myvera.xyz',
  slots_fastspin: 'https://awc-mem.zlgoryn.xyz',
  slots_kingmaker: 'https://awc-mem.zlgoryn.xyz',
  slots_play8: 'https://awc-mem.zlgoryn.xyz',
  slots_yesbingo: 'https://awc-mem.zlgoryn.xyz',
  slots_yl: 'https://awc-mem.zlgoryn.xyz',
  slots_spadegaming: 'https://game-link.api-a4.com/s3/source-sys306/spade-mem.mluxara.xyz',
  slots_platipus: 'https://game-link.api-a4.com/s3/source-sys308/platipus-mem.mloudova.xyz',
  slots_playngo: 'https://png-mem.mloudova.xyz',
  slots_hacksaw: 'https://game-link.api-a4.com/s3/source-sys305/hsw-mem.myvera.xyz',
  slots_advantplay: 'https://game-link.api-a4.com/s3/source-sys307/apslots-mem.peuralix.xyz',
  slots_cgslots: 'https://cg-mem.bynthora.xyz',
  slots_bigpot: 'https://game-link.api-a4.com/s3/source-sys307/bigpot-mem.bynthora.xyz',
  slots_smartsoft: 'https://game-link.api-a4.com/s3/source-sys306/smt-mem.zlgoryn.xyz',
  slots_bng: 'https://game-link.api-a4.com/s3/source-sys307/bng-mem.bynthora.xyz',
  slots_naga: 'https://game-link.api-a4.com/s3/source-sys305/naga-mem.xenbyte.xyz',
  slots_nextspin: 'https://game-link.api-a4.com/s3/source-sys308/ns-mem.xenbyte.xyz',
  slots_nextspin_free_lobby: 'https://ns-mem.xenbyte.xyz',
  slots_popok: 'https://game-link.api-a4.com/s3/source-sys308/popok-mem.mloudova.xyz',
  slots_dfwgame: 'https://game-link.api-a4.com/s3/source-sys307/dfw-mem.zlgoryn.xyz',
  slots_pgs: 'https://game-link.api-a4.com/s3/source-sys308/pgs-mem.xenbyte.xyz',
  slots_vas: 'https://va-mem.mluxara.xyz',
  slots_playtech: 'https://game-link.api-a4.com/s3/source-sys308/pt-mem.mloudova.xyz',
  slots_joker123: 'https://game-link.api-a4.com/s3/source-sys302/jk123-mem.auantyx.xyz',
  yeebet_casino: 'https://yeebet-mem.myvera.xyz',
  sagaming: 'https://sa-mem.mloudova.xyz',
  sbo_sports: 'https://game-link.api-a4.com/s3/source-sys302/sbo-mem.auantyx.xyz',
  aec_sports: 'https://ace.855link.com',
  ggcs_sports: 'https://game-link.api-a4.com/s3/source-sys305/ggcs-mem.myvera.xyz',
  v8poker: 'https://v8poker.855link.com',
  marble_poker: 'https://ffmarble.855link.com',
  ffgames_lottery: 'https://ffmarble.855link.com',
  welive_casino: 'https://welive.api-a3.com',
  we_sports: 'https://wesports.855link.com',
  cf361_fight: 'https://cf361-mem.bynthora.xyz',
  casino_pplay: 'https://game-link.api-a4.com/s3/source-sys301/pplay-mem.auantyx.xyz',
  ffgames_poker: 'https://ffgames.855link.com',
  ofa_casino: 'https://game-link.api-a4.com/s3/source-sys308/ofa-mem.xenbyte.xyz',
  sb24cf_fight: 'https://sb24.api-a3.com',
  slots_pg: 'https://game-link.api-a4.com/s3/source-sys302/pgsite.api-a3.com',
  slots_vplus: 'https://vplus.855link.com',
  ga28cf_fight: 'https://game-link.api-a4.com/s3/source-sys309/ga28cf.855link.com',
  bg_casino: 'https://game-link.api-a4.com/s3/source-sys306/bg.api-a3.com',
  v99_fight: 'https://v99.855link.com',
  db_casino: 'https://dbcasino.api-a3.com',
  playtech_casino: 'https://ptcasino.855link.com',
};

const lobbyApi = {
  'evo-casino': 'evo_casino',
  'pp-casino': 'casino_pplay',
  'dg99-casino': 'dg99_casino',
  'wm-casino': 'wm_casino',
  'sexy-casino': 'sexy',
  'sa-casino': 'sagaming',
  yeebet: 'yeebet_casino',
  'ofa-casino': 'ofa_casino',
  'pragmatic-play': 'slots_pplay',
  jili: 'slots_jili',
  joker: 'slots_joker123',
  cq9: 'slots_cq9',
  playstar: 'slots_playstar',
  dragoon: 'slots_dragoonsoft',
  fastspin: 'slots_fastspin',
  hacksaw: 'slots_hacksaw',
  live22: 'slots_live22',
  'afb-sports': 'afbsports2',
  'cmd-sports': 'cmd_sports',
  'tf-gaming': 'tf_sports',
  cf361: 'cf361_fight',
  ga28: 'ga28cf_fight',
  sb24: 'sb24cf_fight',
  sv388: 'fight',
};

function getDesktopApi() {
  if (process.env.API_URL) return process.env.API_URL;
  try {
    const raw = fs.readFileSync('/etc/s3-member/upstreams.json', 'utf8');
    const parsed = JSON.parse(raw);
    return typeof parsed.desktop === 'string' ? parsed.desktop : '';
  } catch {
    return '';
  }
}

function getGameApi(key, options = {}) {
  if (key === 'slots_jili' && options.jili2) return JILI2;
  return apiGames[key] || '';
}

function attachApi(game, options = {}) {
  const api = lobbyApi[game.id];
  if (!api) return game;
  return { ...game, api, apiUrl: getGameApi(api, options) };
}

module.exports = {
  apiGames,
  lobbyApi,
  getDesktopApi,
  getGameApi,
  attachApi,
};
