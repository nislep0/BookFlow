const attempts = new Map();

function getKey(req, email = '') {
  return `${email.toLowerCase()}::${req.ip}`;
}

function getAttempt(req, email) {
  const key = getKey(req, email);
  const entry = attempts.get(key);
  if (!entry) return { count: 0, lockedUntil: 0 };
  if (entry.lockedUntil && entry.lockedUntil < Date.now()) {
    attempts.delete(key);
    return { count: 0, lockedUntil: 0 };
  }
  return entry;
}

function registerFailedLogin(req, email) {
  const limit = Number(process.env.LOGIN_ATTEMPT_LIMIT) || 5;
  const lockMinutes = Number(process.env.LOGIN_LOCK_MINUTES) || 15;
  const key = getKey(req, email);
  const current = getAttempt(req, email);
  const nextCount = current.count + 1;
  attempts.set(key, {
    count: nextCount,
    lockedUntil: nextCount >= limit ? Date.now() + lockMinutes * 60 * 1000 : 0
  });
}

function clearLoginAttempts(req, email) {
  attempts.delete(getKey(req, email));
}

function assertNotLocked(req, email) {
  const current = getAttempt(req, email);
  if (current.lockedUntil && current.lockedUntil > Date.now()) {
    const secondsLeft = Math.ceil((current.lockedUntil - Date.now()) / 1000);
    const error = new Error(`Забагато невдалих спроб входу. Спробуйте через ${secondsLeft} секунд`);
    error.status = 429;
    throw error;
  }
}

module.exports = {
  assertNotLocked,
  registerFailedLogin,
  clearLoginAttempts
};
