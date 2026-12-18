const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, save, nextId, getSecret } = require('./store');
const { listGames, getGame } = require('./games');
const { apiGames, getDesktopApi, getGameApi } = require('./apiGames');
const { buildGameCatalog } = require('./gameCatalog');
const { resolve, round2 } = require('./play');

const PORT = process.env.PORT || 4000;
const CURRENCIES = ['SGD', 'USD', 'MYR', 'THB', 'IDR', 'VND', 'KHR', 'PHP'];
const METHODS = ['paynow', 'uob', 'ocbc', 'maybank', 'usdt'];

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: true }));
app.use(express.json({ limit: '32kb' }));

function vipInfo(user) {
  const tiers = [
    { name: 'Bronze', min: 0, next: 1000 },
    { name: 'Silver', min: 1000, next: 10000 },
    { name: 'Gold', min: 10000, next: 50000 },
    { name: 'Platinum', min: 50000, next: null },
  ];
  const done = user.turnoverDone || 0;
  let tier = tiers[0];
  for (const item of tiers) {
    if (done >= item.min) tier = item;
  }
  const progress = tier.next == null
    ? 100
    : Math.min(100, Math.floor(((done - tier.min) / (tier.next - tier.min)) * 100));
  return { tier: tier.name, progress, spark: Math.floor(done), next: tier.next };
}

function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    phone: user.phone,
    currency: user.currency,
    mainBalance: user.mainBalance,
    freeBalance: user.freeBalance,
    turnoverDone: user.turnoverDone,
    turnoverRequired: user.turnoverRequired,
    welcomeClaimed: user.welcomeClaimed,
    createdAt: user.createdAt,
    vip: vipInfo(user),
  };
}

function sign(user) {
  return jwt.sign({ sub: user.id, username: user.username }, getSecret(), { expiresIn: '7d' });
}

function requireUser(req, res) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    res.status(401).json({ error: 'Please sign in' });
    return null;
  }
  try {
    const payload = jwt.verify(token, getSecret());
    const user = db.users.find((item) => item.id === payload.sub);
    if (!user) {
      res.status(401).json({ error: 'Please sign in' });
      return null;
    }
    return user;
  } catch {
    res.status(401).json({ error: 'Session expired' });
    return null;
  }
}

function validUsername(name) {
  return typeof name === 'string' && /^[A-Za-z0-9_]{4,16}$/.test(name);
}

function validPassword(password) {
  return typeof password === 'string' && password.length >= 6 && password.length <= 32;
}

function validPhone(phone) {
  return typeof phone === 'string' && /^[0-9+\-\s]{6,20}$/.test(phone.trim());
}

function parseAmount(value, min, max) {
  const amount = round2(value);
  if (!Number.isFinite(amount) || amount < min || amount > max) return null;
  return amount;
}

function addTx(user, data) {
  const tx = {
    id: nextId('tx'),
    userId: user.id,
    createdAt: new Date().toISOString(),
    status: 'completed',
    ...data,
  };
  db.transactions.push(tx);
  return tx;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/games', (req, res) => {
  res.json({ games: listGames(req.query.category ? String(req.query.category) : '') });
});

app.get('/api/game-catalog', (req, res) => {
  const gamesSwitch = req.query.switch
    ? String(req.query.switch).split(',').map((item) => item.trim()).filter(Boolean)
    : undefined;
  res.json(buildGameCatalog({
    dir: req.query.dir,
    lang: req.query.lang,
    currency: req.query.currency,
    currencyOpt: req.query.currencyOpt,
    webId: req.query.webId,
    username: req.query.username,
    design: req.query.design,
    pageUrl: req.query.page,
    provider: req.query.provider,
    host: req.query.host,
    loggedIn: req.query.login === '1',
    gamesSwitch,
  }));
});

app.get('/api/game-apis', (req, res) => {
  const jili2 = String(req.query.jili2 || '') === '1';
  const games = { ...apiGames };
  if (jili2) games.slots_jili = getGameApi('slots_jili', { jili2: true });
  res.json({ apiUrl: getDesktopApi(), games });
});

app.get('/api/games/:id', (req, res) => {
  const game = getGame(req.params.id);
  if (!game) return res.status(404).json({ error: 'Game not found' });
  res.json({ game });
});

app.post('/api/auth/register', async (req, res) => {
  const username = String(req.body.username || '').trim();
  const password = req.body.password || '';
  const confirm = req.body.confirm || '';
  const phone = String(req.body.phone || '').trim();
  const currency = req.body.currency || 'SGD';
  if (!validUsername(username)) {
    return res.status(400).json({ error: 'Account name must be 4–16 letters, numbers, or underscores' });
  }
  if (!validPassword(password)) {
    return res.status(400).json({ error: 'Password must be 6–32 characters' });
  }
  if (password !== confirm) return res.status(400).json({ error: 'Passwords do not match' });
  if (!validPhone(phone)) return res.status(400).json({ error: 'Enter a valid mobile number' });
  if (!CURRENCIES.includes(currency)) return res.status(400).json({ error: 'Choose a supported currency' });
  if (db.users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
    return res.status(400).json({ error: 'That account name is already taken' });
  }
  const user = {
    id: nextId('user'),
    username,
    passwordHash: await bcrypt.hash(password, 10),
    phone,
    currency,
    mainBalance: 0,
    freeBalance: 0,
    turnoverDone: 0,
    turnoverRequired: 0,
    welcomeClaimed: false,
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  save();
  res.json({ token: sign(user), user: publicUser(user) });
});

app.post('/api/auth/login', async (req, res) => {
  const username = String(req.body.username || '').trim();
  const password = req.body.password || '';
  const user = db.users.find((item) => item.username.toLowerCase() === username.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(400).json({ error: 'Account name or password is incorrect' });
  }
  res.json({ token: sign(user), user: publicUser(user) });
});

app.post('/api/auth/forgot', async (req, res) => {
  const username = String(req.body.username || '').trim();
  const phone = String(req.body.phone || '').trim();
  const password = req.body.password || '';
  const user = db.users.find((item) => item.username.toLowerCase() === username.toLowerCase());
  if (!user || user.phone !== phone) {
    return res.status(400).json({ error: 'Account name and mobile number do not match' });
  }
  if (!validPassword(password)) return res.status(400).json({ error: 'Password must be 6–32 characters' });
  user.passwordHash = await bcrypt.hash(password, 10);
  save();
  res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  res.json({ user: publicUser(user) });
});

app.post('/api/account/profile', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const phone = String(req.body.phone || '').trim();
  if (!validPhone(phone)) return res.status(400).json({ error: 'Enter a valid mobile number' });
  user.phone = phone;
  save();
  res.json({ user: publicUser(user) });
});

app.post('/api/account/password', async (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const current = req.body.current || '';
  const next = req.body.next || '';
  if (!(await bcrypt.compare(current, user.passwordHash))) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }
  if (!validPassword(next)) return res.status(400).json({ error: 'New password must be 6–32 characters' });
  user.passwordHash = await bcrypt.hash(next, 10);
  save();
  res.json({ ok: true });
});

app.post('/api/wallet/deposit', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const amount = parseAmount(req.body.amount, 1, 100000);
  const method = String(req.body.method || '');
  if (!METHODS.includes(method)) return res.status(400).json({ error: 'Choose a payment method' });
  if (amount == null) return res.status(400).json({ error: 'Enter an amount between 1 and 100,000' });
  user.mainBalance = round2(user.mainBalance + amount);
  user.turnoverRequired = round2((user.turnoverRequired || 0) + amount);
  const transaction = addTx(user, {
    type: 'deposit',
    wallet: 'main',
    amount,
    method,
    detail: 'Play-money deposit',
  });
  save();
  res.json({ user: publicUser(user), transaction });
});

app.post('/api/wallet/withdraw', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const wallet = req.body.wallet === 'free' ? 'free' : 'main';
  const amount = parseAmount(req.body.amount, 1, 100000);
  const accountName = String(req.body.accountName || '').trim();
  const accountNumber = String(req.body.accountNumber || '').trim();
  const bank = String(req.body.bank || '').trim();
  if (!bank) return res.status(400).json({ error: 'Choose a bank' });
  if (accountName.length < 2) return res.status(400).json({ error: 'Enter the bank account name' });
  if (!/^[0-9]{6,20}$/.test(accountNumber)) {
    return res.status(400).json({ error: 'Account number must be 6–20 digits' });
  }
  if (amount == null) return res.status(400).json({ error: 'Enter an amount between 1 and 100,000' });
  const field = wallet === 'free' ? 'freeBalance' : 'mainBalance';
  if (user[field] < amount) return res.status(400).json({ error: 'Insufficient balance' });
  if (wallet === 'main' && (user.turnoverDone || 0) + 0.001 < (user.turnoverRequired || 0)) {
    const left = round2(user.turnoverRequired - user.turnoverDone);
    return res.status(400).json({
      error: `Turnover remaining ${user.currency} ${left.toFixed(2)}. Place more bets before withdrawing.`,
    });
  }
  user[field] = round2(user[field] - amount);
  const transaction = addTx(user, {
    type: 'withdraw',
    wallet,
    amount: -amount,
    method: bank,
    detail: `${accountName} · ${accountNumber}`,
    status: 'processing',
  });
  save();
  res.json({ user: publicUser(user), transaction });
});

app.post('/api/wallet/transfer', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const from = req.body.from === 'free' ? 'free' : 'main';
  const to = req.body.to === 'free' ? 'free' : 'main';
  if (from === to) return res.status(400).json({ error: 'Choose two different wallets' });
  const amount = parseAmount(req.body.amount, 1, 100000);
  if (amount == null) return res.status(400).json({ error: 'Enter an amount between 1 and 100,000' });
  const source = from === 'free' ? 'freeBalance' : 'mainBalance';
  const target = to === 'free' ? 'freeBalance' : 'mainBalance';
  if (user[source] < amount) return res.status(400).json({ error: 'Insufficient balance' });
  user[source] = round2(user[source] - amount);
  user[target] = round2(user[target] + amount);
  addTx(user, {
    type: 'transfer',
    wallet: from,
    amount,
    method: `${from} → ${to}`,
    detail: 'Wallet transfer',
  });
  save();
  res.json({ user: publicUser(user) });
});

app.post('/api/wallet/welcome', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const code = String(req.body.code || '').trim().toUpperCase();
  if (code !== 'WELCOME') return res.status(400).json({ error: 'Promo code is not valid' });
  if (user.welcomeClaimed) return res.status(400).json({ error: 'Welcome reward already claimed' });
  user.welcomeClaimed = true;
  user.freeBalance = round2(user.freeBalance + 10);
  addTx(user, {
    type: 'bonus',
    wallet: 'free',
    amount: 10,
    method: 'WELCOME',
    detail: 'Welcome reward',
  });
  save();
  res.json({ user: publicUser(user) });
});

app.get('/api/wallet/transactions', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const transactions = db.transactions
    .filter((item) => item.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 50);
  res.json({ transactions });
});

app.get('/api/bets', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const bets = db.bets
    .filter((item) => item.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 50);
  res.json({ bets });
});

app.post('/api/play', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const game = getGame(String(req.body.gameId || ''));
  if (!game) return res.status(404).json({ error: 'Game not found' });
  const bet = parseAmount(req.body.bet, 1, 1000);
  if (bet == null) return res.status(400).json({ error: 'Bet must be between 1 and 1,000' });
  const field = game.categories.includes('free') ? 'freeBalance' : 'mainBalance';
  if (user[field] < bet) return res.status(400).json({ error: 'Insufficient balance' });
  let result;
  try {
    result = resolve(game.kind, bet, req.body.pick);
  } catch (err) {
    return res.status(err.status || 400).json({ error: err.message });
  }
  user[field] = round2(user[field] - bet + result.payout);
  if (field === 'mainBalance') user.turnoverDone = round2((user.turnoverDone || 0) + bet);
  const record = {
    id: nextId('bet'),
    userId: user.id,
    gameId: game.id,
    gameName: game.name,
    bet,
    payout: result.payout,
    detail: result.detail,
    wallet: field === 'freeBalance' ? 'free' : 'main',
    createdAt: new Date().toISOString(),
  };
  db.bets.push(record);
  save();
  res.json({ user: publicUser(user), result: { ...result, win: result.payout >= bet && result.payout > 0 }, bet: record });
});

app.get('/api/messages', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const messages = db.messages
    .filter((item) => item.userId === user.id)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .slice(-50);
  res.json({ messages });
});

app.post('/api/messages', (req, res) => {
  const user = requireUser(req, res);
  if (!user) return;
  const text = String(req.body.text || '').trim();
  if (text.length < 2 || text.length > 500) {
    return res.status(400).json({ error: 'Message should be 2–500 characters' });
  }
  const now = new Date().toISOString();
  db.messages.push({ id: nextId('msg'), userId: user.id, from: 'user', text, createdAt: now });
  db.messages.push({
    id: nextId('msg'),
    userId: user.id,
    from: 'support',
    text: 'Thanks for writing in. This demo inbox stores your note — a live agent is not connected.',
    createdAt: new Date().toISOString(),
  });
  save();
  const messages = db.messages.filter((item) => item.userId === user.id).slice(-50);
  res.json({ messages });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`HCGAMES API on http://localhost:${PORT}`);
});
