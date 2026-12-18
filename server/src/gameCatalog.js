const { getGameApi } = require('./apiGames');

const CDN = 'https://d3h1yom8coubmj.cloudfront.net/content/design15/images';
const SCR88_LINK = 'https://m-918kiss.com/';
const FREE_EVENT_TYPES = [529, 530, 531, 554];
const SLOT_DESIGNS = ['design11', 'design12', 'design13', 'design14', 'design15', 'design16'];
const FAFA_COCK_DIRS = ['fafa88', 'fafa138', 'fafa678', 'fafa178', 'fafa123', 'fafa1x2'];

const GM_TEST_USERS = {
  2392: ['testicg88', 'testicg99'],
  2406: ['testicg88', 'testicg99'],
  2433: ['testicg99', 'testicg88', '9852214414'],
  2434: ['testicg99', 'testicg88'],
};
const GM_TEST_WEB_IDS = Object.keys(GM_TEST_USERS).map(Number);
const GM_JILI_SAME_AS_PG = [2014, 2015, 2016, 2017, 2059, 2058, 2023, 2013, 2197, 2136, 2306, 2313, 2392, 2406, 2020, 2067, 2026, 2033, 2079, 2034, 2035, 2036, 2193, 2127, 2422, 2434];
const GM_PPLAY_WEB_IDS = [2014, 2015, 2017, 2059, 2058, 2023, 2013, 2197, 2392, 2193, 2127, 2020, 2067, 2026, 2033, 2079, 2034, 2035, 2036, 2306];
const GM_SPRIBE_WEB_IDS = [2000];
const GM_REPLACE_WEB_IDS = [2086, 2109, 2044, 2111, 2108, 2110, 2252, 2270, 2313, 2402, 2393, 2401, 2042, 2400, 2396, 2422];
const GM_REPLACE_USERS = {
  2015: ['014856321', '01236521478'],
  2016: ['0145236521', '0785214523'],
  2017: ['04852145214', '05632145214'],
  2095: ['02514632541', '07452365214'],
  2201: ['98754654654', '052145632'],
  2059: ['0125632145', '05236652145'],
  2058: ['021454236', '0213652145'],
  2085: ['045213652', '0456325145'],
};

const SWITCHES = [
  'AFB Sports', 'AFB2 Sports', 'AFB1188 Sports', 'IBC Sports', 'SBO Sports', 'TF ESports', 'Horse Race', 'WE Sports', 'CMD Sports',
  'PP Casino', 'DG99 Casino', 'WM Casino', 'Sexy Casino', 'AG Casino', 'All Bet', 'W88 Casino', 'SA Gaming', 'EVO Gaming', 'EVO Casino',
  'HongBo Casino', 'N2live Casino', 'MIKI', 'HG Gaming', 'Yeebet', 'Supernowa', 'Royal CASINO', 'WE CASINO', 'OFA Casino', 'TGA Casino',
  'GD Casino ', 'BG Gaming', 'DB Casino', 'Playtech Casino',
  'Fishing', 'UU Slots', 'GM-PP', 'PPlay Slots', 'BestGamer', 'PlayTech Slots', 'MICRO GAMING', 'Haba Slots', 'W88 Slots', 'Joker123',
  'SAgaming Slots', 'Netent Slots', 'Playstar Slots', 'Dragoon Soft', 'GM-PG', 'PG Slots', 'Betsoft Slots', 'BBIN Slots', 'NEXTGEN Slots',
  'CQ9 Slots', 'ICG Slots', 'FC Slots', 'GM-Jili', 'JiLi Slots', 'KA Gaming', 'Leap Gaming', 'Rich88', 'Spade', 'Platipus', 'NextSpin',
  'Live22', '918Kiss Slots', 'MEGA88', 'PUSSY88', 'Red Tiger', 'NLC Slots', 'Netent Gaming', 'BTG Slots', 'PNG Slots', 'Relax Slots',
  'Genesis', 'HSW Slots', 'CG Slots', 'JDB Slots', 'AP Slots', 'BigPot Slots', 'GM-Spribe', 'Spribe', 'Pegasus', 'FastSpin', 'KM Slots',
  'Play8 Slots', 'YesBingo', 'YL Slots', 'BNG Slots', 'Lucky365', 'SmartSoft', 'Naga Slots', 'Popok Slots', '9G Slots', 'AMG Game',
  'Mega H5', 'Vplus Slots', 'Imoon Slots', 'VPower Slots', 'Aviatrix', 'HotDog', 'Askmeslot', 'AI Gaming', 'GM Slots', 'PGS Slots',
  'UU Slots(PT)', 'Mega H5(PT)', 'AFB Slots(PT)', 'VA Slots', 'Playtech', 'Crowdplay', '5G Slots', 'JiLi2 Slots',
  'Crashbang', 'GM-OMG', 'GM-Minigame', 'GM-Hacksaw', 'GM-Tada', 'GM-CP', 'GM-Askme', 'Passion PG', 'Passion PG(PT)', 'Inout', 'SCRH5',
  'Auto Number', 'Live Number', 'Keno', 'Keno New',
  'SB24CF', 'KFC369', 'CF361', 'CF88', 'S128', 'DGV99', 'GA28CF', 'V99',
  'LOTTERY', 'THAILAND1', 'VN LOTTERY', '4D LOTTERY', 'Agogo Togel', 'VN LOTTERY2', 'FAFA LOTTO', 'FF LOTTERY',
  'KH3 Poker', 'KH Gaming3', 'KaiYuan', 'We1 Poker', 'FFYL Games', 'LT Marbles', 'FF GAMES', 'FFF Marbles',
];

const CRASH_URLS = new Set(['slots_aviatrix', 'slots_crashbang', 'slots_inout', 'spribe_slots', 'slots_gmspribe']);
const FISH_URLS = new Set(['slots_fish', 'slots_kagaming', 'slots_joker123', 'slots_dragoonsoft', 'slots_cq9', 'slots_icg', 'slots_fc', 'slots_jili', 'slots_spadegaming', 'slots_live22', 'slots_jdb']);

function hasCount(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (value && typeof value === 'object') return Object.keys(value).length > 0;
  return false;
}

function includesId(list, id) {
  return list.map(Number).includes(Number(id));
}

function readSession(input = {}) {
  const switches = new Set(Array.isArray(input.gamesSwitch) ? input.gamesSwitch : SWITCHES);
  const webId = input.webId == null || input.webId === '' ? null : Number(input.webId);
  const currency = input.currency == null || input.currency === '' ? null : Number(input.currency);
  const username = input.username || '';
  const dir = input.dir || '';
  const on = (name) => switches.has(name);
  const testUsers = webId != null && GM_TEST_USERS[webId] ? GM_TEST_USERS[webId] : [];
  const isGMTestUser = testUsers.includes(username);
  const isGMReplace = webId != null && (
    includesId(GM_REPLACE_WEB_IDS, webId)
    || (GM_REPLACE_USERS[webId] || []).includes(username)
  );
  const isGMPG = currency === 4 || input.currencyOpt === 'THB' || (webId != null && includesId(GM_JILI_SAME_AS_PG, webId));
  const isGMJILI = webId != null
    && includesId(GM_JILI_SAME_AS_PG, webId)
    && !includesId(GM_TEST_WEB_IDS, webId)
    && (currency === 1 || input.currencyOpt === 'USD');
  const caDirs = input.caDirs || [];
  const caDomains = input.caDomains || [];
  return {
    dir,
    lang: input.lang || 'en',
    currency,
    currencyOpt: input.currencyOpt || '',
    webId,
    username,
    design: input.design || '',
    pageUrl: input.pageUrl || '',
    provider: input.provider || '',
    host: input.host || '',
    loggedIn: Boolean(input.loggedIn),
    on,
    fafacock: FAFA_COCK_DIRS.includes(dir) && (input.lang === 'th' || currency === 4),
    jili2: on('Jili2 Open') ? 1 : 0,
    isGMReplace,
    isGMTestUser,
    isGMPG,
    isGMJILI,
    isGMPplay: webId != null && includesId(GM_PPLAY_WEB_IDS, webId),
    isGMSpribeUser: webId != null && includesId(GM_SPRIBE_WEB_IDS, webId),
    caDirs,
    caDomains,
    maintenance: input.maintenance || {},
    gamesLimit: input.gamesLimit || {},
    gamesFreeLimit: input.gamesFreeLimit || {},
    modGamesStatus: input.modGamesStatus || [],
  };
}

function entry(url, lang, img, extra = {}) {
  return { url, lang, img, provider: url, ...extra };
}

function blocked(map, type2) {
  if (!hasCount(map)) return false;
  const key = type2 == null ? '' : String(type2);
  const value = map[key] ?? map[type2];
  return String(value ?? '') !== key;
}

function markMaintenance(row, url) {
  return { ...row, provider: row.provider || row.url, url };
}

function limitRows(rows, session, mode) {
  return rows.map((row) => {
    const type2 = row.type2;
    let next = row;
    if (type2 != null && type2 !== '' && Object.prototype.hasOwnProperty.call(session.maintenance, type2)) {
      next = markMaintenance(row, 'maintenance');
    } else if (mode === 'free') {
      if (blocked(session.gamesFreeLimit, type2)) next = markMaintenance(row, 'maintenance3');
    } else if (mode === 'slot' && [257, 400, 399, 529, 530, 531].includes(type2)) {
      if ([529, 530, 531].includes(type2) && blocked(session.gamesFreeLimit, type2)) {
        next = markMaintenance(row, 'maintenance3');
      }
    } else if (blocked(session.gamesLimit, type2)) {
      next = markMaintenance(row, 'maintenance2');
    }
    if (mode === 'casino' && session.dir === 'royal338' && next.url === 'afb_casino') {
      next = markMaintenance(next, 'maintenance');
    }
    if (mode === 'slot' && [257, 400, 399].includes(type2) && blocked(session.gamesLimit, 34)) {
      next = markMaintenance(next, 'maintenance2');
    }
    return next;
  });
}

function buildGameCatalog(input = {}) {
  const session = readSession(input);
  const sports = [];
  const casinos = [];
  const slots = [];
  const numbers = [];
  const lotteries = [];
  const pokers = [];
  const cocks = [];
  const fishingAlias = [];
  const providerMap = {};
  const { on } = session;

  if (on('AFB Sports')) sports.push(entry('sports', 'AFB Sports', 'afb', { report: 'afb_report_list', id_bonus: 4, type2: 52, id_turnover: 112 }));
  if (on('AFB2 Sports') || on('AFB1188 Sports')) sports.push(entry('afbsports2', 'AFB1188', 'afb2', { report: 'afb2_report_list', id_bonus: 42, type2: 61, id_turnover: 1 }));
  if (on('IBC Sports')) sports.push(entry('saba_sports', 'SABA', 'ibc', { report: 'saba_report_list', id_bonus: 17, type2: 98, id_turnover: 3 }));
  if (on('SBO Sports')) sports.push(entry('sbo_sports', 'SBO', 'sbo', { report: 'sbo_report_list', id_bonus: 19, type2: 100, id_turnover: 2 }));
  if (on('TF ESports')) sports.push(entry('tf_sports', 'TF ESports', 'tf', { report: 'tfe_report_list', id_bonus: 46, type2: 361, id_turnover: 52 }));
  if (on('Horse Race')) sports.push(entry('horse_racing', 'Horse Race', 'horse', { report: 'statement_list_horse', id_bonus: 63, type2: 373, id_turnover: 63 }));
  if (on('WE Sports')) sports.push(entry('we_sports', 'WE Sports', 'wesports', { report: 'wesport_report_list', id_bonus: 101, type2: 455, id_turnover: 104 }));
  if (on('CMD Sports')) sports.push(entry('cmd_sports', 'CMD Sports', 'cmd_sports', { report: 'cmdsport_report_list', id_bonus: '', type2: 572, id_turnover: 219 }));

  if (on('PP Casino')) casinos.push(entry('casino_pplay', 'PP Casino', 'pp_ca', { report: 'pplay_casino_report_list', id_bonus: 64, type2: 383, id_turnover: 66 }));
  if (on('DG99 Casino')) casinos.push(entry('dg99_casino', 'DG99', 'dg99', { report: 'dg99_report_list', id_bonus: 21, type2: 136, id_turnover: 6 }));
  if (on('WM Casino')) casinos.push(entry('wm_casino', 'WM Casino', 'wm', { report: 'statement_list_wm', id_bonus: 27, type2: 247, id_turnover: 10 }));
  if (on('Sexy Casino')) casinos.push(entry('sexy', 'Sexy Casino', 'sexy', { report: 'statement_list_sexy', id_bonus: 24, type2: 208, id_turnover: 7 }));
  if (on('AG Casino')) casinos.push(entry('ag_casino', 'AG Casino', 'ag', { report: 'ag_report_list', id_bonus: 16, type2: 96, id_turnover: 5 }));
  if (on('All Bet')) casinos.push(entry('casino_allbet', session.lang === 'cn' && session.dir === 'afbcash' ? '欧博真人娱乐城' : 'All Bet', 'allbet', { report: 'allbet_report_list', id_bonus: 20, type2: 129, id_turnover: 9 }));
  if (on('W88 Casino')) casinos.push(entry('w88_casino', 'W88 Casino', 'w88', { id_turnover: 4 }));
  if (on('SA Gaming')) casinos.push(entry('sagaming', session.lang === 'cn' && session.dir === 'afbcash' ? '沙龙真人娱乐城' : 'SA Gaming', 'sa', { type2: 188, id_turnover: 12 }));
  if (on('EVO Gaming') || on('EVO Casino')) casinos.push(entry('evo_casino', 'EVO Casino', 'evo', { report: 'evogaming_report_list', id_bonus: 33, type2: 263, id_turnover: 43 }));
  if (on('HongBo Casino')) casinos.push(entry('hbo_casino', session.lang === 'cn' && session.dir === 'afbcash' ? '红博真人娱乐城' : 'HongBo Casino', 'hbo'));
  if (on('N2live Casino')) casinos.push(entry('n2live_casino', 'N2Live', 'n2live', { report: 'n2live_report_list', id_bonus: 44, type2: 332, id_turnover: 50 }));
  if (on('MIKI')) casinos.push(entry('miki', 'MIKI', 'miki', { report: 'miki_report_list', id_bonus: 45, type2: 331, id_turnover: 49 }));
  if (on('HG Gaming')) casinos.push(entry('hg_casino', 'HG Gaming', 'hg'));
  if (on('Yeebet')) casinos.push(entry('yeebet_casino', 'Yeebet', 'yeebet', { report: 'statement_list_yeebet', id_bonus: 61, type2: 381, id_turnover: 100 }));
  if (on('Supernowa')) casinos.push(entry('supernowa_casino', 'Supernowa', 'supernowa', { type2: 392, id_turnover: 61 }));
  if (on('Royal CASINO')) casinos.push(entry('royal_casino', 'Royal Casino', 'royal', { report: 'statement_list_royal', id_bonus: 66, type2: 393, id_turnover: 68 }));
  if (on('WE CASINO')) casinos.push(entry('welive_casino', 'WE Casino', 'welive', { report: 'statement_list_welive', id_bonus: 67, type2: 394, id_turnover: 69 }));
  if (on('OFA Casino')) casinos.push(entry('ofa_casino', 'OFA Casino', 'ofa_casino', { report: 'ofacasino_report_list', id_bonus: 131, id_turnover: 123, type2: 544 }));
  if (on('TGA Casino')) casinos.push(entry('afb_casino', 'TGA Casino', 'tga', { report: 'afbcasino_report_list', id_bonus: 47, type2: 372, id_turnover: 53 }));
  if (on('GD Casino ') || on('GD Casino')) casinos.push(entry('casino', session.lang === 'cn' && session.dir === 'afbcash' ? '青龙真人娱乐城' : 'GD Casino', 'gd', { report: 'casion_report', id_bonus: 3, type2: 53, id_turnover: 8 }));
  if (on('BG Gaming') && session.dir === '855test') casinos.push(entry('bg_casino', 'BG Casino', 'bg_casino', { report: 'bg_casino_report_list', id_bonus: '', type2: 579, id_turnover: 579 }));
  if (on('DB Casino')) casinos.push(entry('db_casino', 'DB Casino', 'db_casino', { report: 'db_casino_report_list', id_bonus: '', type2: 580, id_turnover: 580 }));
  if (on('Playtech Casino')) casinos.push(entry('playtech_casino', 'Playtech Casino', 'playtech_casino', { report: 'pt_casino_report_list', id_bonus: '', id_turnover: 582, type2: 582 }));

  if (on('Fishing')) slots.push(entry('slots_fish', 'Fishing', 'fishing', { report: 'fishing_report', id_bonus: '', type2: 134, id_turnover: '' }));
  if (on('UU Slots')) slots.push(entry('slots_uuslots', 'UU Slots', 'slots_uuslots', { report: 'uuslots_report_list', id_bonus: 117, type2: 525, id_turnover: 115 }));
  if ((session.isGMReplace || session.isGMTestUser || session.isGMPplay) && on('GM-PP')) {
    slots.push(entry('slots_gmpp', 'Pragmatic Play', 'pplay', { report: 'gm_pp_report_list', id_bonus: '', id_turnover: 565, type2: 565 }));
    providerMap.slots_pplay = 'slots_gmpp';
  } else if (on('PPlay Slots')) {
    slots.push(entry('slots_pplay', 'Pragmatic Play', 'pplay', { report: 'pplay_report_list', id_bonus: 32, type2: 253, id_turnover: 32 }));
  }
  if (on('BestGamer')) slots.push(entry('slots_afbgaming', 'AFB Gaming', 'afb', { report: 'bestgamer_report_list', id_bonus: 14, type2: 94, id_turnover: 20 }));
  if (on('PlayTech Slots')) slots.push(entry('slots_pt', 'Playtech', 'pt', { type2: 132, id_turnover: 14 }));
  if (on('MICRO GAMING')) slots.push(entry('slots_mg', 'Microgaming', 'mg', { type2: 51, id_turnover: 15 }));
  if (on('Haba Slots')) slots.push(entry('slots_haba_index', 'Habanero', 'hb', { report: 'haba_report_list', id_bonus: 18, type2: 99, id_turnover: 18 }));
  if (on('W88 Slots')) slots.push(entry('slots_w88', 'W88 Slots', 'w88', { type2: 394, id_turnover: 16 }));
  if (on('Joker123')) slots.push(entry('slots_joker123', 'Joker123', 'joker', { report: 'joker123_report_list', id_bonus: 28, type2: 246, id_turnover: 21 }));
  if (on('SAgaming Slots')) slots.push(entry('slots_sagaming', 'SA Gaming', 'sa', { id_turnover: '' }));
  if (on('Netent Slots')) slots.push(entry('slots_netent', 'NetEnt', 'netent', { type2: 250, id_turnover: 44 }));
  if (on('Playstar Slots')) slots.push(entry('slots_playstar', 'Playstar', 'playstar', { report: 'playstar_report_list', id_bonus: 38, type2: 268, id_turnover: 45 }));
  if (on('Dragoon Soft')) slots.push(entry('slots_dragoonsoft', 'Dragoon Soft', 'dragoon', { report: 'dragoon_report_list', id_bonus: 39, type2: 269, id_turnover: 46 }));
  if (((session.isGMReplace || session.isGMPG || session.isGMTestUser) && on('GM-PG'))) {
    slots.push(entry('slots_gmpg', 'PG Slots', 'pg', { report: 'gm_pg_report_list', id_bonus: '', id_turnover: 573, type2: 573 }));
    providerMap.slots_pg = 'slots_gmpg';
  } else if (on('PG Slots') || session.dir === 'csc18') {
    slots.push(entry('slots_pg', 'PG Slots', 'pg', { report: 'pg_report_list', id_bonus: 40, type2: 327, id_turnover: 48 }));
  }
  if (on('Betsoft Slots')) slots.push(entry('slots_betsoft', 'Betsoft', 'bestsoft', { type2: '', id_turnover: '' }));
  if (on('BBIN Slots')) slots.push(entry('slots_bbin', 'BBIN', 'bbin', { type2: '' }));
  if (on('NEXTGEN Slots')) slots.push(entry('slots_nextgen', 'NextGen', 'nextgent', { report: 'nextgen_report_list', id_bonus: 62, type2: '', id_turnover: '' }));
  if (on('CQ9 Slots')) slots.push(entry('slots_cq9', 'CQ9', 'cq9', { report: 'cq9_report_list', id_bonus: 48, type2: 379, id_turnover: 54 }));
  if (on('ICG Slots')) slots.push(entry('slots_icg', 'ICG', 'icg', { type2: '', id_turnover: '' }));
  if (on('FC Slots')) slots.push(entry('slots_fc', 'FC Slots', 'fc', { report: 'fc_report_list', id_bonus: 51, type2: 382, id_turnover: 56 }));
  if ((session.isGMReplace || session.isGMJILI || session.isGMTestUser) && on('GM-Jili')) {
    slots.push(entry('slots_gmjili', 'JILI', 'jili', { report: 'gmjili_report_list', id_bonus: '', id_turnover: 564, type2: 564 }));
    providerMap.slots_jili = 'slots_gmjili';
  } else if (on('JiLi Slots')) {
    const jili2 = session.jili2 === 1;
    slots.push(entry('slots_jili', 'JILI', 'jili', {
      report: jili2 ? 'jili2_report_list' : 'jili_report_list',
      id_bonus: jili2 ? 135 : 53,
      type2: jili2 ? 548 : 385,
      id_turnover: jili2 ? 208 : 57,
    }));
  }
  if (on('KA Gaming')) slots.push(entry('slots_kagaming', 'KA Gaming', 'kaslots', { report: 'kagaming_report_list', id_bonus: 54, type2: 386, id_turnover: 58 }));
  if (on('Leap Gaming')) slots.push(entry('slots_leapgaming', 'Leap Gaming', 'leapslots', { report: 'leapgaming_report_list', id_bonus: 55, type2: '', id_turnover: 59 }));
  if (on('Rich88')) slots.push(entry('slots_rich88', 'Rich88', 'rich88', { report: 'rich88_report_list', id_bonus: 56, type2: 388, id_turnover: 60 }));
  if (on('Spade')) slots.push(entry('slots_spadegaming', 'Spade', 'spadegaming', { report: 'spadegaming_report_list', id_bonus: 58, type2: 391, id_turnover: 62 }));
  if (on('Platipus')) slots.push(entry('slots_platipus', 'Platipus', 'platipus', { report: 'platipus_report_list', id_bonus: 65, type2: 390, id_turnover: 67 }));
  if (on('NextSpin')) slots.push(entry('slots_nextspin', 'NextSpin', 'nextspin', { report: 'nextspin_report_list', id_bonus: 69, type2: 396, id_turnover: 71 }));
  if (on('Live22')) slots.push(entry('slots_live22', 'Live22', 'live22', { report: 'live22_report_list', id_bonus: 71, type2: 401, id_turnover: 72 }));
  if (on('918Kiss Slots')) slots.push(entry('918kiss_slots', '918KISS', '918kiss', { page: 'single', type2: 257, id_turnover: '' }));
  if (on('MEGA88')) slots.push(entry('mega_slots', 'MEGA88', 'mega88', { page: 'single', type2: 399 }));
  if (on('PUSSY88')) slots.push(entry('pussy888_slots', 'PUSSY88', 'pussy888', { page: 'single', type2: 400 }));
  if (on('Red Tiger')) slots.push(entry('slots_redtiger', 'Red Tiger', 'rtg', { report: 'redtiger_report_list', id_bonus: 75, type2: 411, id_turnover: 81 }));
  if (on('NLC Slots')) slots.push(entry('slots_nlc', 'NLC', 'nlc', { report: 'nlc_report_list', id_bonus: 76, type2: 412, id_turnover: 82 }));
  if (on('Netent Gaming')) slots.push(entry('slots_netgaming', 'NetEnt', 'netent', { report: 'netent_report_list', id_bonus: 77, type2: 413, id_turnover: 83 }));
  if (on('BTG Slots')) slots.push(entry('slots_btg', 'BTG', 'btg', { report: 'btg_report_list', id_bonus: 78, type2: 414, id_turnover: 84 }));
  if (on('PNG Slots')) slots.push(entry('slots_playngo', 'Play\'n Go', 'png', { report: 'png_report_list', id_bonus: 72, type2: 406, id_turnover: 85 }));
  if (on('Relax Slots')) slots.push(entry('slots_relax', 'Relax', 'relax', { report: 'relax_report_list', id_bonus: 74, type2: 408, id_turnover: 87 }));
  if (on('Genesis')) slots.push(entry('slots_genesis', 'Genesis', 'genesis', { report: 'genesis_report_list', id_bonus: 70, type2: 397, id_turnover: 86 }));
  if (on('HSW Slots')) slots.push(entry('slots_hacksaw', 'Hacksaw', 'hacksaw', { report: 'relax_report_list', id_bonus: 80, type2: 409, id_turnover: 88 }));
  if (on('CG Slots')) slots.push(entry('slots_cgslots', 'CG Slots', 'cg', { report: 'cgslots_report_list', id_bonus: 81, type2: 416, id_turnover: 89 }));
  if (on('JDB Slots')) slots.push(entry('slots_jdb', 'JDB', 'jdb', { report: 'jdb_report_list', id_bonus: 82, type2: 417, id_turnover: 90 }));
  if (on('AP Slots')) slots.push(entry('slots_advantplay', 'AdvantPlay', 'ap', { report: 'ap_report_list', id_bonus: 83, type2: 418, id_turnover: 91 }));
  if (on('BigPot Slots')) slots.push(entry('slots_bigpot', 'BigPot', 'bp', { report: 'bigpot_report_list', id_bonus: 84, type2: 419, id_turnover: 94 }));
  if (session.isGMSpribeUser && on('GM-Spribe')) {
    slots.push(entry('slots_gmspribe', 'SPRIBE', 'spribe', { report: 'gm_spribe_report_list', id_bonus: '', type2: 581, id_turnover: 581 }));
    providerMap.spribe_slots = 'slots_gmspribe';
  } else if (on('Spribe')) {
    slots.push(entry('spribe_slots', 'SPRIBE', 'spribe', { report: 'spribe_report_list', id_bonus: 85, type2: 425, id_turnover: 93 }));
    delete providerMap.spribe_slots;
  }
  if (on('Pegasus')) slots.push(entry('pegasus_slots', 'PEGASUS', 'pegasus', { report: '', page: 'single', type2: 435 }));
  if (on('FastSpin')) slots.push(entry('slots_fastspin', 'FastSpin', 'fastspin', { report: 'fastspin_report_list', id_bonus: 88, type2: 446, id_turnover: 96 }));
  if (on('KM Slots')) slots.push(entry('slots_kingmaker', 'KingMaker', 'kmslots', { report: 'km_report_list', id_bonus: 89, type2: 447, id_turnover: 97 }));
  if (on('Play8 Slots')) slots.push(entry('slots_play8', 'Play8', 'play8', { report: 'play8_report_list', id_bonus: 90, type2: 448, id_turnover: 98 }));
  if (on('YesBingo')) slots.push(entry('slots_yesbingo', 'YesBingo', 'yesbingo', { report: 'yesbingo_report_list', id_bonus: 91, type2: 449, id_turnover: 99 }));
  if (on('YL Slots')) slots.push(entry('slots_yl', 'YL Slots', 'ylslots', { report: 'yl_report_list', id_bonus: 92, type2: 450, id_turnover: 102 }));
  if (on('BNG Slots')) slots.push(entry('slots_bng', 'BNG', 'bng', { report: 'bng_report_list', id_bonus: 93, type2: 452, id_turnover: 103 }));
  if (on('SmartSoft')) slots.push(entry('slots_smartsoft', 'SMARTSOFT', 'smartsoft', { report: 'smartsoft_report_list', id_bonus: 102, type2: 454, id_turnover: 106 }));
  if (on('Naga Slots')) slots.push(entry('slots_naga', 'Naga', 'nagaslots', { report: 'nagaslot_report_list', id_bonus: 105, type2: 510, id_turnover: 107 }));
  if (on('Popok Slots')) slots.push(entry('slots_popok', 'Popok', 'popok', { report: 'popok_report_list', id_bonus: 106, type2: 511, id_turnover: 108 }));
  if (on('9G Slots')) slots.push(entry('slots_9g', '9G Slots', '9gslots', { report: '9gs_report_list', id_bonus: 108, type2: 514, id_turnover: 109 }));
  if (on('AMG Game')) slots.push(entry('slots_dfwgame', 'AMG Slots', 'slots_dfwgame', { report: '', id_bonus: 113, type2: 521, id_turnover: 113 }));
  if (on('Mega H5')) slots.push(entry('slots_megah5', 'MEGAH5 Slots', 'slots_megah5', { report: 'megah5_report_list', id_bonus: 116, type2: 524, id_turnover: 114 }));
  if (on('Vplus Slots')) slots.push(entry('slots_vplus', 'VPLUS Slots', 'slots_vplus', { report: 'vplus_report_list', id_bonus: 118, type2: 527, id_turnover: 116 }));
  if (on('Imoon Slots')) slots.push(entry('slots_imoon', 'IMOON Slots', 'slots_imoon', { report: 'imoon_report_list', id_bonus: 122, type2: 533, id_turnover: 117 }));
  if (on('VPower Slots')) slots.push(entry('slots_vpower', 'VPOWER Slots', 'slots_vpower', { report: 'vpower_report_list', id_bonus: 124, type2: 534, id_turnover: 118 }));
  if (on('Aviatrix')) slots.push(entry('slots_aviatrix', 'AVIATRIX Slots', 'slots_aviatrix', { report: 'aviatrix_report_list', id_bonus: 119, type2: 528, id_turnover: 119, target: 'blank' }));
  if (on('HotDog')) slots.push(entry('slots_hotdog', 'HOTDOG Slots', 'slots_hotdog', { report: 'hotdog_report_list', id_bonus: 125, type2: 535, id_turnover: '200', target: 'blank' }));
  if (on('Askmeslot')) slots.push(entry('slots_askmeslot', 'ASKMESLOT Slots', 'slots_askmeslot', { report: 'askmeslot_report_list', id_bonus: 126, type2: 536, id_turnover: '201' }));
  if (on('AI Gaming')) slots.push(entry('slots_gam', 'AI GAMING', 'slots_gam', { report: 'gam_report_list', id_bonus: 127, type2: 537, id_turnover: '202' }));
  if (on('GM Slots')) slots.push(entry('slots_gm', 'GM Slots', 'slots_gm', { report: 'gm_report_list', id_bonus: 127, type2: 538, id_turnover: '203' }));
  if (on('PGS Slots')) slots.push(entry('slots_pgs', 'PGS Slots', 'slots_pgs', { report: 'pgs_report_list', id_bonus: '', type2: 542, id_turnover: '204' }));
  if (on('UU Slots(PT)')) slots.push(entry('slots_uuslots_pt', 'UU Slots', 'slots_uuslots', { report: 'uuslots_report_list_pt', id_bonus: 120, type2: 529, id_turnover: 120 }));
  if (on('Mega H5(PT)')) slots.push(entry('slots_megah5_pt', 'MEGAH5 Slots', 'slots_megah5', { report: 'megah5_report_list_pt', id_bonus: 121, type2: 530, id_turnover: 121 }));
  if (on('AFB Slots(PT)')) slots.push(entry('slots_bestgamer_pt', 'AFB Slots', 'afb', { report: 'afb_report_list_pt', id_bonus: 122, type2: 531, id_turnover: 122 }));
  if (on('VA Slots')) slots.push(entry('slots_vas', 'VA Slots', 'slots_vas', { report: 'vas_report_list', id_bonus: 133, id_turnover: 124, type2: 546 }));
  if (on('Playtech')) slots.push(entry('slots_playtech', 'PLAYTECH Slots', 'slots_playtech', { report: 'playtech_report_list', id_bonus: 134, id_turnover: 205, type2: 547 }));
  if (on('Crowdplay')) slots.push(entry('slots_crowdplay', 'CROWDPLAY Slots', 'slots_crowdplay', { report: 'crowdplay_report_list', id_bonus: '', id_turnover: 206, type2: 545, target: 'blank', win_type: 'new_tab' }));
  if (on('5G Slots')) slots.push(entry('slots_5g', '5G Slots', 'slots_5g', { report: '5g_report_list', id_bonus: '', id_turnover: '207', type2: 543 }));
  if ((on('JiLi2 Slots') || on('Jili2 Open')) && session.dir === '855test' && session.design === 'design1') {
    slots.push(entry('slots_jili2', 'JILI2 Slots', 'slots_jili2', { report: 'jili2_report_list', id_bonus: 135, id_turnover: '208', type2: 548 }));
  }
  if (on('Crashbang')) slots.push(entry('slots_crashbang', 'CRASHBANG Slots', 'slots_crashbang', { report: 'crashbang_report_list', id_bonus: 136, id_turnover: '209', type2: 549, target: 'blank', win_type: 'new_tab' }));
  if (on('GM-OMG')) slots.push(entry('slots_gmomg', 'GM-OMG', 'slots_gmomg', { report: 'gm_omg_report_list', id_bonus: '', id_turnover: 566, type2: 566 }));
  if (on('GM-Minigame')) slots.push(entry('slots_gmminigame', 'GM-MINI GAME', 'slots_gmminigame', { report: 'gm_minigame_report_list', id_bonus: '', id_turnover: 567, type2: 567 }));
  if (on('GM-Hacksaw')) slots.push(entry('slots_gmhacksaw', 'GM-HACKSAW GAMING', 'slots_gmhacksaw', { report: 'gm_hacksaw_report_list', id_bonus: '', id_turnover: 568, type2: 568 }));
  if (on('GM-Tada')) slots.push(entry('slots_gmtada', 'GM-TADA GAMING', 'slots_gmtada', { report: 'gm_tada_report_list', id_bonus: '', id_turnover: 569, type2: 569 }));
  if (on('GM-CP')) slots.push(entry('slots_gmcp', 'GM-CP.GAMES', 'slots_gmcp', { report: 'gm_cp_report_list', id_bonus: '', id_turnover: 570, type2: 570 }));
  if (on('GM-Askme')) slots.push(entry('slots_gmaskme', 'GM-ASKMESLOTS', 'slots_gmaskme', { report: 'gm_askme_report_list', id_bonus: '', id_turnover: 571, type2: 571 }));
  if (on('Passion PG') && session.dir === '855test') slots.push(entry('slots_pgpassion', 'PASSION PG', 'slots_pgpassion', { report: 'pgpassion_report_list', id_bonus: '', id_turnover: 520, type2: 520 }));
  if (on('Passion PG(PT)') && session.dir === '855test') slots.push(entry('slots_pgpassion_pt', 'PASSION PG', 'slots_pgpassion_pt', { report: 'pgpassion_pt_report_list', id_bonus: '', id_turnover: 554, type2: 554 }));
  if (on('Inout')) slots.push(entry('slots_inout', 'INOUT', 'slots_inout', { report: 'inout_report_list', id_bonus: '', id_turnover: 574, type2: 574 }));
  if (on('SCRH5')) slots.push(entry('slots_scrh5', 'SCRH5', 'slots_scrh5', { report: 'scrh5_report_list', id_bonus: '', id_turnover: 575, type2: 575 }));

  if (on('Auto Number') && session.currency !== 5) numbers.push(entry('auto_numbers', 'Number', 'number', { type2: 9 }));
  if (on('Live Number') && session.currency !== 5) {
    const liveName = (session.lang === 'cn' || session.lang === 'tw') && session.dir === 'libo' ? '數字遊戲' : 'Live Number';
    numbers.push(entry('live_numbers', liveName, 'livenumber', { type2: 9 }));
  }
  if (on('Keno') && session.currency !== 5) numbers.push(entry('keno', 'Keno', 'keno', { type2: 9 }));
  if (on('Keno New') && session.currency !== 5) {
    const kenoName = (session.lang === 'cn' || session.lang === 'tw') && session.dir === 'libo' ? '新基諾' : 'New Keno';
    numbers.push(entry('keno_new', kenoName, 'keno_new', { type2: 10 }));
  }

  if (on('SB24CF')) cocks.push(entry('sb24cf_fight', 'SABONG24', 'sb24cf', { report: 'sb24cf_report_list', id_bonus: '', id_turnover: 210, type2: 563 }));
  if (on('KFC369')) cocks.push(entry('kfc369_fight', 'KFC369', 'kfc369', { report: 'kfc369_report_list', id_bonus: 114, type2: 523, id_turnover: '' }));
  if (on('CF361') && !session.fafacock) cocks.push(entry('cf361_fight', 'CF361', 'cf361', { report: 'cf361_report_list', id_bonus: 100, type2: 453, id_turnover: 95 }));
  if (on('CF88')) cocks.push(entry('fight', 'SV388', 'sv388', { type2: 138, id_turnover: 29 }));
  if (on('S128')) cocks.push(entry('s128', 'S128', 's128', { type2: 256, id_turnover: '' }));
  if (on('DGV99')) cocks.push(entry('dgv99_fight', 'DGV99', 'dgv99', { report: 'dgv99_report_list', id_bonus: 79, type2: 410, id_turnover: 92 }));
  if (on('GA28CF')) cocks.push(entry('ga28cf_fight', 'GA28CF', 'ga28cf', { report: 'ga28cf_report_list', id_bonus: '', type2: 578, id_turnover: 578 }));
  if (on('V99') || session.dir === '855test') cocks.push(entry('v99_fight', 'V99', 'v99_fight', { report: 'v99_report_list', id_bonus: '', type2: 579, id_turnover: 579 }));

  if (on('LOTTERY')) lotteries.push(entry('lott_4d', 'Lottery', 'lottery', { type2: 9 }));
  if (on('4D LOTTERY')) lotteries.push(entry('4d_lott_launch', '4D Lottery', '4d_lottery', { type2: 10 }));
  if (on('Agogo Togel') && session.currency === 11) lotteries.push(entry('agogotogel', 'Agogo Lottery', 'agogo', { type2: 9 }));
  if (on('VN LOTTERY2') && session.currency !== 5) lotteries.push(entry('vn_lottery2', 'VN2 Lottery', 'vn2_lottery', { type2: 10 }));
  if (on('FF LOTTERY')) lotteries.push(entry('ffgames_lottery', 'FFGame Lottery', 'ffgames_lotttery', { id_bonus: 110, report: 'ffgames_lottery_report', type2: 516, id_turnover: 111 }));

  if (on('KH3 Poker')) pokers.push(entry('kh3_poker', 'KH3 Poker', 'kh3poker', { report: 'kh3_poker_report_list', id_bonus: 138, type2: 555 }));
  const khSite = session.caDirs.includes(session.dir) || session.caDomains.includes(session.host) || session.dir === '855test' || [2309, 2139, 2369].includes(session.webId);
  const khOpen = !session.loggedIn || session.currency === 1 || session.dir === '855test' || [2309, 2369].includes(session.webId);
  if (on('KH Gaming3') && khSite && khOpen) {
    const kg = [
      ['1', 'Ongdo', 'ongdo'],
      ['3', 'Poke', 'poke'],
      ['5', 'Ham', 'ham'],
      ['2', 'Tienlen', 'tienlen'],
      ['4', 'Kla Klouk', 'klaklouk'],
      ['6', 'Sikuthai', 'sikuthai'],
      ['7', 'Kate', 'kate'],
    ];
    kg.forEach(([gameid, lang, img]) => {
      pokers.push(entry(`index.php?page=kg_games&gameid=${gameid}`, lang, img, { type2: 264 }));
    });
  }
  if (on('KaiYuan')) pokers.push(entry('kaiyuan', 'Kaiyuan', 'kaiyuan', { report: 'kaiyuan_report_list', type2: 328, id_turnover: 1000 }));
  if (on('We1 Poker')) pokers.push(entry('we1poker', 'We1Poker', 'we1poker', { report: 'we1poker_report_list', type2: 341, id_turnover: 70 }));
  if (on('FFYL Games')) pokers.push(entry('ffyl', 'FFYL', 'ffyl', { type2: 261, id_turnover: 42 }));
  if (on('LT Marbles')) pokers.push(entry('lightning_poker', 'LT Marbles', 'lightning_poker', { type2: 512, id_turnover: '' }));
  if (on('FF GAMES')) pokers.push(entry('ffgames_poker', 'FFGame Poker', 'ffgames_poker', { type2: 515, id_turnover: 110, report: 'ffgames_report' }));
  if (on('FFF Marbles')) pokers.push(entry('marble_poker', 'Marble Poker', 'marble_poker', { type2: 518 }));

  if (on('Fishing')) {
    const alias = [
      [on('KA Gaming'), 'slots_kagaming', 'KAGAMING', 'kaslots'],
      [on('Joker123'), 'slots_joker123', 'JOKER123', 'joker'],
      [on('Dragoon Soft'), 'slots_dragoonsoft', 'DRAGOONSOFT', 'dragoon'],
      [on('CQ9 Slots'), 'slots_cq9', 'CQ9', 'cq9'],
      [on('ICG Slots'), 'slots_icg', 'ICG', 'icg'],
      [on('FC Slots'), 'slots_fc', 'FC', 'fc'],
      [on('JiLi Slots'), 'slots_jili', 'JILI', 'jili'],
      [on('Spade'), 'slots_spadegaming', 'SPADEGAMING', 'spadegame'],
      [on('Live22'), 'slots_live22', 'LIVE22', 'live22'],
      [on('JDB Slots') && session.currency !== 4, 'slots_jdb', 'JDB', 'jdb'],
    ];
    alias.forEach(([ok, url, lang, img]) => {
      if (ok) fishingAlias.push(entry(url, lang, img));
    });
  }

  const slotsFree = [];
  const paidSlots = [];
  slots.forEach((item) => {
    if (FREE_EVENT_TYPES.includes(item.type2)) slotsFree.push(item);
    else paidSlots.push(item);
  });
  let slotList = slots;
  if (SLOT_DESIGNS.includes(session.design) && session.pageUrl !== 'auto_slots') slotList = paidSlots;

  const checked = {};
  const sportsOut = limitRows(sports, session, 'sport');
  const casinosOut = limitRows(casinos, session, 'casino');
  const slotsOut = limitRows(slotList, session, 'slot');
  const freeOut = limitRows(slotsFree, session, 'free');
  const pokersOut = limitRows(pokers, session, 'poker');
  const cocksOut = limitRows(cocks, session, 'cock');
  const lotteriesOut = limitRows(lotteries, session, 'lottery');
  const numbersOut = limitRows(numbers, session, 'number');
  [...sportsOut, ...casinosOut, ...slotsOut, ...freeOut, ...pokersOut, ...cocksOut, ...lotteriesOut, ...numbersOut].forEach((row) => {
    if (row.url === 'maintenance' || row.url === 'maintenance2' || row.url === 'maintenance3') {
      checked[row.provider] = row.url;
    }
  });
  if (on('FAFA LOTTO') && blocked(session.gamesLimit, 407)) checked.amb_lottery = 'maintenance2';
  if (blocked(session.gamesLimit, 1000)) checked['9wickets'] = 'maintenance2';
  if (session.dir === 'jp789') checked.amb_lottery = 'maintenance';

  const provide = {
    Sports: sportsOut,
    Casino: casinosOut,
    Slots: slotsOut,
    Slots_free: freeOut,
    Lottery: lotteriesOut,
    Number: numbersOut,
    Poker: pokersOut,
    Cock: cocksOut,
  };
  if (session.pageUrl === 'update_bonus_list') {
    provide.Lottery = [...provide.Lottery, { id_bonus: 73, lang: 'FAFA LOTTO' }];
  }
  if (session.pageUrl === 'turnover') {
    delete provide.Number;
    provide.Lottery = [...provide.Lottery, { id_turnover: 22, lang: 'Khmer Gaming' }];
  }

  const fishingDeep = {};
  fishingAlias.forEach((item) => { fishingDeep[item.url] = 1; });
  const lottFirst = (session.modGamesStatus || []).find((item) => item.web_id == session.webId && item.type1 == 5 && item.status == 1);
  let redirectProvider = '';
  if (session.pageUrl === 'auto_slots' && session.provider && providerMap[session.provider]) {
    redirectProvider = providerMap[session.provider];
  }

  return {
    scr88Link: SCR88_LINK,
    fafacock: session.fafacock,
    jili2: session.jili2,
    providerMap,
    checkGameLimit: checked,
    fishingDeep,
    lottFirstId: lottFirst ? lottFirst.type2 : '',
    redirectProvider,
    provide,
  };
}

function imageFor(img, group) {
  const folder = {
    Sports: 'sports',
    Casino: 'casinos',
    Slots: 'provider',
    Slots_free: 'provider',
    Cock: 'cocks',
    Lottery: 'lottery',
    Number: 'lottery',
    Poker: 'provider',
  }[group] || 'provider';
  return `${CDN}/${folder}/${img}.png`;
}

function kindFor(group, row) {
  const key = row.provider || row.url;
  if (CRASH_URLS.has(key)) return 'crash';
  if (key === 'slots_fish') return 'fish';
  if (group === 'Sports') return 'sport';
  if (group === 'Casino') return 'table';
  if (group === 'Cock') return 'fight';
  if (group === 'Lottery' || group === 'Number') return 'lottery';
  if (group === 'Poker') return 'table';
  return 'slot';
}

function categoryFor(group, row) {
  const key = row.provider || row.url;
  if (group === 'Slots_free') return 'free';
  if (group === 'Casino') return 'live';
  if (group === 'Cock') return 'cockfight';
  if (group === 'Sports') return 'sports';
  if (group === 'Lottery' || group === 'Number') return 'lottery';
  if (CRASH_URLS.has(key)) return 'crash';
  if (key === 'slots_fish') return 'fishing';
  if (group === 'Poker') return 'poker';
  return 'slots';
}

function toPlayGame(row, group, jili2) {
  if (!row || !row.lang || !row.img) return null;
  const key = row.provider || row.url;
  const closed = row.url === 'maintenance' || row.url === 'maintenance2' || row.url === 'maintenance3';
  return {
    id: key,
    name: row.lang,
    categories: [categoryFor(group, row)],
    kind: kindFor(group, row),
    provider: row.lang,
    hot: false,
    image: imageFor(row.img, group),
    logo: '',
    frame: 'poster',
    colors: ['#24180c', '#5a3d12'],
    mark: '',
    api: key,
    apiUrl: getGameApi(key, { jili2: jili2 === 1 }),
    status: closed ? row.url : '',
    type2: row.type2,
    id_bonus: row.id_bonus,
    id_turnover: row.id_turnover,
    report: row.report || '',
  };
}

function catalogGames(category, input) {
  const catalog = buildGameCatalog(input);
  const groups = Object.entries(catalog.provide);
  const games = [];
  groups.forEach(([group, rows]) => {
    rows.forEach((row) => {
      const game = toPlayGame(row, group, catalog.jili2);
      if (game) games.push(game);
    });
  });
  if (category === 'fishing') {
    const fish = games.filter((game) => game.categories.includes('fishing') || FISH_URLS.has(game.id));
    return fish.map((game) => ({ ...game, categories: ['fishing'] }));
  }
  if (!category) return games;
  return games.filter((game) => game.categories.includes(category));
}

module.exports = {
  SWITCHES,
  SCR88_LINK,
  buildGameCatalog,
  catalogGames,
};
