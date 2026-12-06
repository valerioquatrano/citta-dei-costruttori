// La città installata come app (utente 27/11/2026: "Sì, falla"): il gioco si apre dall'icona e va anche se a scuola cade internet.
// - il gioco (index.html) si chiede sempre prima a internet: il pezzo nuovo della settimana arriva subito; senza internet si usa la copia salvata
// - figure, modelli, suoni e voci: si usa la copia salvata e intanto si scarica quella nuova
// - all'apertura il gioco chiede di salvare tutti i file di offline.json (strumenti/elenco-offline.py): se l'elenco è cambiato li riscarica
// In locale (localhost) si chiede sempre prima a internet, così chi lavora al gioco vede subito ogni modifica.
const CASSA = 'citta-v1';
const LOCALE = ['localhost', '127.0.0.1'].includes(self.location.hostname);

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CASSA).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icona-192.png', './icona-512.png']).catch(() => {}))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function prima_internet(req) {
  const c = await caches.open(CASSA);
  try { const r = await fetch(req, { cache: 'no-cache' }); if (r.ok) c.put(req, r.clone()); return r; }
  catch (err) { const s = await c.match(req, { ignoreSearch: req.mode === 'navigate' }) || (req.mode === 'navigate' && await c.match('./index.html')); if (s) return s; throw err; }
}
async function prima_copia(req, e) {
  const c = await caches.open(CASSA), s = await c.match(req);
  const nuova = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; });
  if (s) { e.waitUntil(nuova.catch(() => {})); return s; }
  return nuova;
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url), mio = u.origin === self.location.origin;
  if (!mio && u.hostname !== 'cdn.jsdelivr.net') return;
  if (u.pathname.endsWith('/offline.json')) return;
  const gioco = req.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/') || u.pathname.endsWith('/indice.json');   // l'elenco delle voci sempre il più nuovo: con quello vecchio le frasi nuove non trovavano la registrazione e parlava la voce di donna del computer (Dracula, 06/12/2026)
  e.respondWith(LOCALE || gioco ? prima_internet(req) : prima_copia(req, e));
});

// salva tutti i file del gioco, a gruppi di 8; se l'elenco ha un numero nuovo li riscarica tutti
self.addEventListener('message', e => { if (e.data === 'salva-tutto') e.waitUntil(salvaTutto()); });
async function salvaTutto() {
  let el; try { el = await (await fetch('./offline.json', { cache: 'no-cache' })).json(); } catch (err) { return; }
  const c = await caches.open(CASSA), vers = await c.match('./versione-salvata'), vecchia = vers ? await vers.text() : '';
  const tutti = el.versione !== vecchia, file = el.file.slice();
  while (file.length) await Promise.all(file.splice(0, 8).map(async f => { try { if (!tutti && await c.match(f)) return; const r = await fetch(f, { cache: 'reload' }); if (r.ok) await c.put(f, r); } catch (err) {} }));
  await c.put('./versione-salvata', new Response(el.versione));
}
