/* O site antigo (Treino Semanal) registrava um service worker que guardava páginas em cache.
   Esta versão apaga esses caches e se desregistra, para que os visitantes vejam o site novo. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const chaves = await caches.keys();
    await Promise.all(chaves.map(k => caches.delete(k)));
    await self.registration.unregister();
    const abas = await self.clients.matchAll({ type: 'window' });
    abas.forEach(c => c.navigate(c.url));
  })());
});
