const CACHE_NAME = 'ascend-rpg-v1';
            self.addEventListener('install', (e) => {
                self.skipWaiting();
            });
            self.addEventListener('activate', (e) => {
                e.waitUntil(clients.claim());
            });
            self.addEventListener('fetch', (e) => {
                e.respondWith(
                    fetch(e.request).catch(() => caches.match(e.request))
                );
            });
            self.addEventListener('notificationclick', (event) => {
                const questId = event.notification.data ? event.notification.data.questId : null;
                if (event.action === 'complete' && questId) {
                    event.notification.close();
                    event.waitUntil(
                        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
                            for (const client of clientList) {
                                client.postMessage({ type: 'COMPLETE_QUEST_FROM_NOTIF', questId });
                                return client.focus();
                            }
                            if (clients.openWindow) return clients.openWindow('./');
                        })
                    );
                } else {
                    event.notification.close();
                    event.waitUntil(
                        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
                            if (clientList.length > 0) return clientList[0].focus();
                            if (clients.openWindow) return clients.openWindow('./');
                        })
                    );
                }
            });