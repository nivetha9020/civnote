const USERS_KEY = 'civnote_auth_users_v1';
const SESSION_KEY = 'civnote_auth_session_v1';

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

export function getPasswordStrength(password) {
  const pw = String(password || '');
  if (!pw) return { score: 0, label: '', color: 'var(--border)' };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d|[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score: 1, label: 'Weak', color: 'var(--danger)' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'var(--warning)' };
  if (score === 3) return { score: 3, label: 'Good', color: 'var(--primary)' };
  return { score: 4, label: 'Strong', color: 'var(--success)' };
}

export async function hashPassword(password, salt = 'civnote_local_salt_v1') {
  const input = `${salt}:${password}`;
  try {
    if (window.crypto?.subtle) {
      const bytes = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback below
  }
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}

export function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota issues
  }
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota issues
  }
}

export function validateAuthForm({ mode, name, email, password }) {
  const errors = {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const pw = String(password || '');

  if (mode === 'register') {
    if (!cleanName) {
      errors.name = 'Please enter your full name.';
    } else if (cleanName.length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    }
  }

  if (!cleanEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(cleanEmail)) {
    errors.email = 'Enter a valid email address (e.g., you@example.com).';
  }

  if (!pw) {
    errors.password = 'Please enter your password.';
  } else if (mode === 'register' && pw.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export async function registerUser({ name, email, password }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const users = loadUsers();

  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, field: 'email', error: 'An account with this email already exists. Try signing in.' };
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    id: `u-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  saveUsers([...users, newUser]);

  const session = {
    userId: newUser.id,
    name: newUser.name,
    email: newUser.email,
    isGuest: false,
    signedInAt: new Date().toISOString()
  };
  saveSession(session);
  return { ok: true, session };
}

export async function loginUser({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const users = loadUsers();
  const match = users.find((u) => u.email === cleanEmail);

  if (!match) {
    return { ok: false, field: 'email', error: 'No account found with that email. Please register first.' };
  }

  const passwordHash = await hashPassword(password);
  if (match.passwordHash !== passwordHash) {
    return { ok: false, field: 'password', error: 'Incorrect password. Please try again.' };
  }

  const session = {
    userId: match.id,
    name: match.name,
    email: match.email,
    isGuest: false,
    signedInAt: new Date().toISOString()
  };
  saveSession(session);
  return { ok: true, session };
}

export function createGuestSession() {
  const session = {
    userId: 'guest',
    name: 'Guest Resident',
    email: '',
    isGuest: true,
    signedInAt: new Date().toISOString()
  };
  saveSession(session);
  return session;
}

export function clearSession() {
  saveSession(null);
}
