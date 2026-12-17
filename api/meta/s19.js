const fs = require('fs');
const path = require('path');
const { fetchLiveMetaComps } = require('../../lib/opgg_s19');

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
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  try {
    const data = await fetchLiveMetaComps();
    // Vercel Edge CDN 快取 15 分鐘，背景自動更新（人多也不會打爆 OP.GG）
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).json(data);
  } catch (err) {
    const fallback = readBundledFallback();
    if (fallback) {
      res.setHeader('Cache-Control', 'public, s-maxage=120');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.status(200).json({ ...fallback, isFallback: true });
      return;
    }
    res.status(502).json({ error: err.message || 'OP.GG fetch failed' });
  }
};
