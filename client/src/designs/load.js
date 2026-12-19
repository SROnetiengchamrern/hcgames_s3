const headers = import.meta.glob('./header/header_design*.jsx', { eager: true });
const footers = import.meta.glob('./footer/footer_design*.jsx', { eager: true });
const indexes = import.meta.glob('./index/index_design*.jsx', { eager: true });
const titles = import.meta.glob('./title/title_design*.jsx', { eager: true });
const registers = import.meta.glob('./register/register_design*.jsx', { eager: true });
const lobbies = import.meta.glob('./lobby/**/*_design*.jsx', { eager: true });

function pick(table, key) {
  const mod = table[key];
  if (!mod?.default) throw new Error(`Missing design file ${key}`);
  return mod.default;
}

export function headerFor(id) {
  return pick(headers, `./header/header_${id}.jsx`);
}

export function footerFor(id) {
  return pick(footers, `./footer/footer_${id}.jsx`);
}

export function indexFor(id) {
  return pick(indexes, `./index/index_${id}.jsx`);
}

export function titleFor(id) {
  return pick(titles, `./title/title_${id}.jsx`);
}

export function registerFor(id) {
  return pick(registers, `./register/register_${id}.jsx`);
}

const LOBBY_FILE = {
  casino: 'casino_lobby/casino_lobby',
  cockfight: 'cock_lobby/cock_lobby',
  slots: 'slots_lobby/slots_lobby',
  sports: 'sports_lobby/sports_lobby',
  crash: 'crash_lobby/crash_lobby',
  lottery: 'lottery_lobby/lottery_lobby',
  number: 'number_lobby/number_lobby',
  fishing: 'fishing_lobby/fishing_lobby',
  free: 'free_event/free_event_lobby',
  arcade: 'arcade_lobby/arcade_lobby',
  poker: 'poker_lobby/poker_lobby',
};

const LOBBY_FALLBACK = {
  lottery: 'number_lobby/number_lobby',
  number: 'number_lobby/number_lobby',
  arcade: 'slots_lobby/slots_lobby',
  poker: 'casino_lobby/casino_lobby',
};

export function lobbyFor(kind, id) {
  const file = LOBBY_FILE[kind];
  if (!file) throw new Error(`Missing lobby folder for ${kind}`);
  const key = `./lobby/${file}_${id}.jsx`;
  if (lobbies[key]?.default) return lobbies[key].default;
  const fallback = LOBBY_FALLBACK[kind];
  if (fallback) return pick(lobbies, `./lobby/${fallback}_${id}.jsx`);
  return pick(lobbies, key);
}
