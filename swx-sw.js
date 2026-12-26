/* SWX target-origin service worker. Served from https://7331.github.io/swx-target/swx-sw.js
   Default scope: https://7331.github.io/swx-target/ (script directory). */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

const SWX_PROOF_HTML = `<!doctype html>
<html><head><meta charset="utf-8"><title>SWX-FULL-CROSS-ORIGIN-SW-PROOF</title></head>
<body data-swx="proof">
<h1 id="swxmark">SWX-FULL-CROSS-ORIGIN-SW-PROOF</h1>
<p id="swxwhere"></p>
<script>
document.getElementById('swxwhere').textContent = 'origin=' + location.origin + ' href=' + location.href;
document.cookie = 'swx_from_sw=1; path=/swx-target/';
</script>
</body></html>`;

self.addEventListener('fetch', event => {
  let url;
  try { url = new URL(event.request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin || !url.pathname.startsWith('/swx-target/'))
    return;
  if (event.request.mode === 'navigate' || url.pathname.endsWith('/swx-proof')) {
    event.respondWith(new Response(SWX_PROOF_HTML, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-SWX': 'full-cross-origin-proof' }
    }));
  }
});

self.addEventListener('message', event => {
  if (event.data && event.data.kind === 'swx-ping') {
    const port = event.ports && event.ports[0];
    if (port)
      port.postMessage({kind: 'swx-pong', origin: self.location.origin,
                        scope: self.registration.scope, state: 'active'});
  }
});
