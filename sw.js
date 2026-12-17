/* Service Worker：应用外壳预缓存 + 导航回退，离线可用 */
const CACHE = 'amz-onboarding-v4';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/viz.js',
  './js/data.js',
  './js/data0.js',
  './js/dataW.js',
  './js/data1.js',
  './js/data2.js',
  './js/data4.js',
  './js/data3.js',
  './js/data5.js',
  './js/quizextra.js',
  './js/dataOf.js',
  './js/dataCoach.js',
  './js/dataTrain.js',
  './js/dataExam.js',
  './js/ai.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS).catch(() => { }))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // 导航请求：网络优先，失败回退到缓存的 index.html（保证离线可打开）
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => { });
        return r;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // 静态资源：缓存优先，后台更新
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) {
        fetch(req).then(r => {
          if (r && r.status === 200 && r.type === 'basic') {
            caches.open(CACHE).then(c => c.put(req, r.clone())).catch(() => { });
          }
        }).catch(() => { });
        return hit;
      }
      return fetch(req).then(r => {
        if (r && r.status === 200 && r.type === 'basic') {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
        }
        return r;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
