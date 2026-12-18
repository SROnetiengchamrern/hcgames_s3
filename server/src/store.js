const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const file = path.join(__dirname, '..', 'data', 'db.json');

function empty() {
  return { users: [], transactions: [], bets: [], messages: [], seq: 0, meta: {} };
}

function load() {
  try {
    if (fs.existsSync(file)) {
      return { ...empty(), ...JSON.parse(fs.readFileSync(file, 'utf8')) };
    }
  } catch (err) {
    console.error('Database unreadable, starting fresh.', err.message);
  }
  return empty();
}

const db = load();

function save() {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(db, null, 2));
}

function nextId(prefix) {
  db.seq += 1;
  return `${prefix}_${db.seq}`;
}

function getSecret() {
  if (!db.meta.secret) {
    db.meta.secret = crypto.randomBytes(32).toString('hex');
    save();
  }
  return db.meta.secret;
}

module.exports = { db, save, nextId, getSecret };
