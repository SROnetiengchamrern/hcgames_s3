function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function pickWeighted(pairs) {
  const total = pairs.reduce((sum, pair) => sum + pair[1], 0);
  let roll = Math.random() * total;
  for (const [value, weight] of pairs) {
    roll -= weight;
    if (roll <= 0) return value;
  }
  return pairs[pairs.length - 1][0];
}

function bad(message) {
  const err = new Error(message);
  err.status = 400;
  throw err;
}

function reelFace(mult) {
  if (mult >= 25) return ['💎', '💎', '💎'];
  if (mult >= 12) return ['7️⃣', '7️⃣', '7️⃣'];
  if (mult >= 5) return ['🔔', '🔔', '🔔'];
  if (mult >= 2) return ['⭐', '⭐', '🍋'];
  if (mult >= 1) return ['🍒', '🍒', '🔔'];
  const pool = ['🍒', '🍋', '🔔', '⭐', '7️⃣'];
  return [pool[0], pool[1], pool[3]];
}

function slot(bet) {
  const mult = pickWeighted([
    [0, 70],
    [1, 16],
    [2, 8],
    [6, 4],
    [15, 1.5],
    [40, 0.5],
  ]);
  const reels = reelFace(mult);
  return {
    payout: round2(bet * mult),
    reels,
    detail: mult > 0 ? `${reels.join(' ')} · ${mult}x` : `${reels.join(' ')} · no win`,
    meta: { mult },
  };
}

function fish(bet) {
  const mult = pickWeighted([
    [0, 55],
    [1.2, 25],
    [2, 12],
    [4, 6],
    [8, 2],
  ]);
  return {
    payout: round2(bet * mult),
    detail: mult > 0 ? `Caught ${mult}x` : 'The net came up empty',
    meta: { mult },
  };
}

function wheel(bet) {
  const mult = pickWeighted([
    [0, 48],
    [0.5, 22],
    [1.2, 16],
    [2, 8],
    [5, 4],
    [12, 2],
  ]);
  return {
    payout: round2(bet * mult),
    detail: `Wheel landed ${mult}x`,
    meta: { mult },
  };
}

function table(bet, pick) {
  const choice = String(pick || '');
  if (!['player', 'banker', 'tie'].includes(choice)) bad('Choose player, banker, or tie');
  const outcome = pickWeighted([
    ['player', 45],
    ['banker', 46],
    ['tie', 9],
  ]);
  if (outcome === 'tie') {
    if (choice === 'tie') {
      return { payout: round2(bet * 9), detail: 'Tie · 8 to 1', meta: { outcome } };
    }
    return { payout: round2(bet), detail: 'Tie · stake returned', meta: { outcome } };
  }
  if (outcome === choice) {
    const mult = choice === 'banker' ? 1.95 : 2;
    return { payout: round2(bet * mult), detail: `${outcome} wins`, meta: { outcome } };
  }
  return { payout: 0, detail: `${outcome} wins`, meta: { outcome } };
}

function sport(bet, pick) {
  const choice = String(pick || '');
  const odds = { home: 1.9, draw: 3.2, away: 3.2 };
  if (!odds[choice]) bad('Choose home, draw, or away');
  const outcome = pickWeighted([
    ['home', 46],
    ['draw', 27],
    ['away', 27],
  ]);
  const labels = { home: 'Home', draw: 'Draw', away: 'Away' };
  if (outcome === choice) {
    return {
      payout: round2(bet * odds[choice]),
      detail: `${labels[outcome]} · ${odds[choice].toFixed(2)}`,
      meta: { outcome },
    };
  }
  return { payout: 0, detail: `Full time: ${labels[outcome]}`, meta: { outcome } };
}

function lottery(bet, pick) {
  const digits = String(pick ?? '').trim();
  if (!/^\d{4}$/.test(digits)) bad('Enter exactly 4 digits');
  const draw = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  let mult = 0;
  if (digits === draw) mult = 50;
  else if (digits.slice(2) === draw.slice(2)) mult = 5;
  else if (digits[3] === draw[3]) mult = 1;
  return {
    payout: round2(bet * mult),
    detail: `Draw ${draw}${mult ? ` · ${mult}x` : ''}`,
    meta: { draw, mult },
  };
}

function crash(bet, pick) {
  const target = Number(pick);
  if (!Number.isFinite(target) || target < 1.1 || target > 50) {
    bad('Cash out must be between 1.10 and 50');
  }
  const roll = Math.random();
  const crashAt = roll < 0.04 ? 1 : Math.min(1000, Math.max(1, Math.floor((0.96 / (1 - roll)) * 100) / 100));
  const win = crashAt >= target;
  return {
    payout: win ? round2(bet * target) : 0,
    detail: win ? `Cashed at ${target.toFixed(2)}x` : `Crashed at ${crashAt.toFixed(2)}x`,
    meta: { crashAt, target, win },
  };
}

function fight(bet, pick) {
  const choice = String(pick || '');
  if (!['red', 'blue'].includes(choice)) bad('Choose red or blue');
  const outcome = Math.random() < 0.5 ? 'red' : 'blue';
  const win = outcome === choice;
  return {
    payout: win ? round2(bet * 1.9) : 0,
    detail: `${outcome === 'red' ? 'Red' : 'Blue'} side · ${win ? '1.90' : 'loss'}`,
    meta: { outcome },
  };
}

function resolve(kind, bet, pick) {
  switch (kind) {
    case 'slot':
      return slot(bet);
    case 'fish':
      return fish(bet);
    case 'wheel':
      return wheel(bet);
    case 'table':
      return table(bet, pick);
    case 'sport':
      return sport(bet, pick);
    case 'lottery':
      return lottery(bet, pick);
    case 'crash':
      return crash(bet, pick);
    case 'fight':
      return fight(bet, pick);
    default:
      bad('This game is not available');
  }
}

module.exports = { resolve, round2 };
