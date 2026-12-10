/* 健康生活地圖 occu.health — 離線快取
   每次更新網站時，把下面的版本號改掉（例如 v1.0.1），使用者就會拿到新版。 */
const CACHE = 'occu-health-v1.0.4';
const CORE = ['./', './index.html', './config.js', './custom.css', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-48.png', './images/occu-patient-avatar.png', './privacy.html', './terms.html'];

self.addEventListener('install', e => {
  // 個別加入快取：某個檔案缺少時不影響其他檔案與離線功能
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 只快取本站檔案；Google 登入、雲端硬碟、地圖等外部請求一律直接連線
  if (url.origin !== location.origin) return;
  // 網路優先：有網路就拿最新版，離線時改用快取
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
