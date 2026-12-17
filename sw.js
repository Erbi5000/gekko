// Bij elke update CACHE ophogen.
const CACHE = 'gekko-v3';
const FILES = [
  './',
  'index.html',
  'style.css',
  'data.js',
  'game.js',
  'manifest.webmanifest',
  'art/b_dalmatier.webp',
  'art/b_flame.webp',
  'art/b_harlekijn.webp',
  'art/bg_dierenarts.webp',
  'art/bg_kamer.webp',
  'art/fr_bar.webp',
  'art/fr_onder.webp',
  'art/g_dalmatier_lik.webp',
  'art/g_dalmatier_loop.webp',
  'art/g_dalmatier_rust.webp',
  'art/g_dalmatier_voor.webp',
  'art/g_flame_lik.webp',
  'art/g_flame_loop.webp',
  'art/g_flame_rust.webp',
  'art/g_flame_voor.webp',
  'art/g_harlekijn_lik.webp',
  'art/g_harlekijn_loop.webp',
  'art/g_harlekijn_rust.webp',
  'art/g_harlekijn_voor.webp',
  'art/i_bamboe.webp',
  'art/i_bladeren.webp',
  'art/i_kurkbuis.webp',
  'art/i_kurktak.webp',
  'art/i_legbak.webp',
  'art/i_liaan.webp',
  'art/i_pothos.webp',
  'art/i_voerrichel.webp',
  'art/i_waterbak.webp',
  'art/o_man.webp',
  'art/o_vrouw.webp',
  'art/s_kalk.webp',
  'art/s_krekels.webp',
  'art/s_meelwormen.webp',
  'art/s_meter.webp',
  'art/s_papje.webp',
  'art/s_poeder.webp',
  'art/s_spuit.webp',
  'art/s_uvb.webp',
  'art/s_weegschaal.webp',
  'art/z_boven.webp',
  'art/z_droog.webp',
  'art/z_staartloos.webp',
  'art/z_vervel.webp',
  'icons/icon-192.png',
  'icons/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
