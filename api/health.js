module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({
    ok: true,
    service: 'tft-s19-live-updater',
    platform: 'vercel',
    timestamp: new Date().toISOString()
  });
};
