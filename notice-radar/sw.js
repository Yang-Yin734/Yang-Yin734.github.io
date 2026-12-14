// 旧地址 /notice-radar/ 的自注销 Service Worker。
// 桌面端已安装应用残留的旧 SW 更新时会拿到这个文件：清缓存、注销自己、刷新页面，
// 之后旧地址只剩 index.html 内嵌加载新站，不再有旧外壳拦截。
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
