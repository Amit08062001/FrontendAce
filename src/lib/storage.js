// Lightweight localStorage-backed persistence layer.
// In a real production app these calls would hit a backend API; here we
// emulate a durable store so sessions, accounts and progress survive reloads.

const KEYS = {
  users: 'fa_users',
  session: 'fa_session',
  progress: 'fa_progress',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / privacy mode errors */
  }
}

// --- Users -----------------------------------------------------------------
export function getUsers() {
  return read(KEYS.users, {});
}

export function findUser(email) {
  const users = getUsers();
  return users[email.toLowerCase()] || null;
}

export function createUser({ name, email, password }) {
  const users = getUsers();
  const key = email.toLowerCase();
  if (users[key]) {
    throw new Error('An account with this email already exists.');
  }
  const user = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name,
    email: key,
    password, // demo only — never store plaintext passwords in production
    plan: 'free',
    createdAt: new Date().toISOString(),
  };
  users[key] = user;
  write(KEYS.users, users);
  return user;
}

export function verifyUser(email, password) {
  const user = findUser(email);
  if (!user) throw new Error('No account found with this email.');
  if (user.password !== password) throw new Error('Incorrect password.');
  return user;
}

export function upsertOAuthUser({ name, email, provider }) {
  const users = getUsers();
  const key = email.toLowerCase();
  if (!users[key]) {
    users[key] = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name,
      email: key,
      password: null,
      provider,
      plan: 'free',
      createdAt: new Date().toISOString(),
    };
    write(KEYS.users, users);
  }
  return users[key];
}

// --- Session ---------------------------------------------------------------
export function getSession() {
  return read(KEYS.session, null);
}

export function setSession(user) {
  const safe = { id: user.id, name: user.name, email: user.email, plan: user.plan };
  write(KEYS.session, safe);
  return safe;
}

export function clearSession() {
  try {
    localStorage.removeItem(KEYS.session);
  } catch {
    /* ignore */
  }
}

// --- Progress (per user) ---------------------------------------------------
const defaultProgress = () => ({
  solvedProblems: [],
  mcq: { answered: 0, correct: 0, byTopic: {} },
  challenges: { completed: [] },
  interviews: [],
  notes: [],
  streak: 1,
  lastActive: new Date().toISOString().slice(0, 10),
  xp: 0,
});

export function getProgress(userId) {
  const all = read(KEYS.progress, {});
  return all[userId] || defaultProgress();
}

export function saveProgress(userId, progress) {
  const all = read(KEYS.progress, {});
  all[userId] = progress;
  write(KEYS.progress, all);
}
