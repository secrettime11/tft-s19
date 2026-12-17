const fs = require('fs');
const path = require('path');
const { fetchLiveMetaComps } = require('../../../lib/opgg_s19');

// 溫機快取防洗請求保護（20 秒內重複按更新直接回傳剛抓好的最新資料）
let warmCache = null;
let warmCacheAt = 0;
const COOLDOWN_MS = 20000;

function readBundledFallback() {
  try {
    const fallbackPath = path.join(process.cwd(), 'meta_s19_live.json');
    if (fs.existsSync(fallbackPath)) {
      return JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    }
  } catch (_) { }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const now = Date.now();
  if (warmCache && (now - warmCacheAt) < COOLDOWN_MS) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).json(warmCache);
    return;
  }

  try {
    const fresh = await fetchLiveMetaComps();
    warmCache = fresh;
    warmCacheAt = Date.now();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).json(fresh);
  } catch (err) {
    const fallback = warmCache || readBundledFallback();
    if (fallback) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.status(200).json({ ...fallback, isFallback: true });
      return;
    }
    res.status(502).json({ error: err.message || 'OP.GG refresh failed' });
  }
};
