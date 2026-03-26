const AUTH_KEY = 'librarysys:auth:v1';
const ADMIN_USER = 'wxy';
const ADMIN_PASS = '0104';

function generateToken() {
  const a = Date.now().toString(36);
  const b = Math.random().toString(36).slice(2);
  return `${a}.${b}`;
}

export function login(username, password) {
  if (username !== ADMIN_USER || password !== ADMIN_PASS) return false;
  localStorage.setItem(AUTH_KEY, generateToken());
  return true;
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function isLoggedIn() {
  return Boolean(localStorage.getItem(AUTH_KEY));
}
