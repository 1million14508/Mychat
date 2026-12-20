self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
  if(l.some(c=>c.visibilityState==='visible'&&c.focused))return;
  const call=d.tag==='call';
  return self.registration.showNotification(d.title||'mychat',{body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',renotify:true,requireInteraction:call,vibrate:call?[500,200,500,200,500,200,500]:[200,100,200]})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
