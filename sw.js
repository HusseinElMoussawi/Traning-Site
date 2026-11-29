/* LA PUISSANCE — service worker: receives web push and shows notifications */
self.addEventListener("push", function(event){
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch(e){ data = { body: event.data ? event.data.text() : "" }; }
  const title = data.title || "LA PUISSANCE";
  const options = {
    body: data.body || "",
    icon: data.icon || "icon-192.png",
    badge: "icon-192.png",
    data: { url: data.url || "./" },
    tag: data.tag || undefined
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function(event){
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list){
      for (const c of list){ if ("focus" in c) return c.focus(); }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});
