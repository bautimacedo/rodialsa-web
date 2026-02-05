/**
 * Rate limiting in-memory por IP (para uso en serverless/Express).
 * En producción con múltiples instancias, usar Redis u otro store externo.
 */

const WINDOW_MS = 60 * 1000; // 1 minuto
const MAX_CONTACT_PER_WINDOW = 5;
const MAX_CAREERS_PER_WINDOW = 3;

const contactCounts = new Map(); // ip -> { count, resetAt }
const careersCounts = new Map();

function getClientIp(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

function checkLimit(map, ip, maxPerWindow) {
  const now = Date.now();
  let entry = map.get(ip);
  if (!entry) {
    map.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (now >= entry.resetAt) {
    entry = { count: 1, resetAt: now + WINDOW_MS };
    map.set(ip, entry);
    return true;
  }
  if (entry.count >= maxPerWindow) return false;
  entry.count += 1;
  return true;
}

function checkContactLimit(req) {
  return checkLimit(contactCounts, getClientIp(req), MAX_CONTACT_PER_WINDOW);
}

function checkCareersLimit(req) {
  return checkLimit(careersCounts, getClientIp(req), MAX_CAREERS_PER_WINDOW);
}

module.exports = { checkContactLimit, checkCareersLimit, getClientIp };
