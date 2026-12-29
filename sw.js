self.addEventListener('push',e=>e.waitUntil((async()=>{
  const d=e.data.json();
  if(d.type==='msg'){
    await (await caches.open('inbox')).put('m-'+d.k,new Response(JSON.stringify(d)));
    (await clients.matchAll()).forEach(c=>c.postMessage('inbox'));
  }
  const saved=await (await caches.open('lang')).match('lang'), en=saved&&(await saved.text())==='en';
  await self.registration.showNotification(d.name,{
    body:d.type==='call'?(en?'Is calling you. Tap to answer':'Ti sta chiamando. Tocca per rispondere'):d.text,
    icon:'icon-192.png',tag:d.type==='call'?'call':d.k,requireInteraction:d.type==='call',vibrate:[400,200,400]
  });
})()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')));
});
