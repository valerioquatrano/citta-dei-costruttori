// ---------- settimana 16 (T080): le mura e la porta nel tunnel est (utente 01/12/2026: «A, tunnel est»), tre lezioni di logica nuove (l23 il cancello «se vedi… allora», l24 il goblin travestito «trova l'intruso», l25 la catapulta «più e meno») e il primo assedio ----------
// Utente 01/12/2026: «Ora va bene che vengano dal tunnel est, però quando incrociano il mercante lo saccheggiano, lo distruggono»: nell'assedio i goblin che incrociano il carro lo saccheggiano e lo fanno a pezzi (il mercante resta illeso), poi il carro si rimonta.
// Ogni lezione: 3 livelli, un clic per risposta, aiuto dopo 2 errori, errore in rosso e giusto in verde. Si apre dopo la l22; ?mura la apre subito. Frasi: FRASI_G16 (guardiano), FRASI_G16N (narratore) in strumenti/voci.py.
const FRASI_G16 = { invito: 'Ehi! Aiutami a difendere la porta!', presto: 'La porta si apre dopo la fiera degli animali! Torna presto.',
  r1: 'Regola del guardiano: se vedi un goblin, chiudi la porta! Chi arriva?', r2: 'Nuova regola! Se vedi un amico, apri. Se vedi un goblin, chiudi!', r3: 'Altra regola! Adesso il cattivo è il lupo: se vedi un lupo, chiudi!',
  giusta: 'Bravo! Così si fa!', cappello: 'Ahi! Il goblin mi ha rubato il cappello!', fuori: 'Oh no! L’amico è rimasto fuori!', lupo: 'Aiuto! Il lupo è entrato!',
  i1: 'Un goblin si è travestito! Chi è quello diverso?', i2: 'Più goblin! Chi è quello diverso?', i3: 'Guarda bene i colori! Chi è diverso?', lingua: 'Bleah! Quello è un goblin vero!',
  c1: 'Le torri hanno i goblin! La catapulta tira dove ce ne sono di più!', c2: 'Sono quasi uguali! Guarda bene: dove ce ne sono di più?', c3: 'Quattro torri! Dove ce ne sono di più?', splash: 'Splash! La torta è caduta sul prato!',
  a1: 'Attenzione! Arrivano i goblin dal tunnel!', a2: 'Chiudete la porta! Torte, tirate le torte!', a3: 'Evviva! Hanno rubato solo tre monete, e adesso te le restituisco!', bravi: 'Bravissimo! Hai difeso le mura!', ciao: 'Le mura sono pronte! Cliccami quando vuoi.' };
const FRASI_G16N = { apre: 'Il guardiano delle mura ti chiama! Segui la freccia gialla.', aiuto: 'Tocca quello che brilla!', etciu: 'Etciù! Il re starnutone vola fino al fiume!',
  n_goblin: 'Goblin', n_pecora: 'Pecora', n_contadino: 'Contadino', n_lupo: 'Lupo', n_chiudi: 'Chiudi la porta', n_apri: 'Apri la porta', n_torre: 'Torre', n_regola: 'La regola del guardiano', n_x: 'Chiudi', n_diverso: 'Goblin', n_visitatore: 'Chi arriva' };
const FRASI_G16_TUTTE = new Set([...Object.values(FRASI_G16), ...Object.values(FRASI_G16N)]);
const MU = Object.assign({ annuncio: false, liv: { 23: 1, 24: 1, 25: 1 }, fatte: {}, ult: 0, ass: 0 }, (() => { try { return JSON.parse(localStorage.getItem('citta-s16')) || {}; } catch (e) { return {}; } })());
const salvaMU = () => { try { const { aperta, inCorso, ...s } = MU; localStorage.setItem('citta-s16', JSON.stringify(s)); } catch (e) {} };
MU.aperta = false; MU.inCorso = false;
const muApre = () => vlFatta(22) || /[?&](mura|assedio)/.test(location.search);
const MU_I = EST - 5, MU_Z = wx(14.5), MU_X = wx(MU_I);
// ----- le mura: muro di pietra con merli, due torri, arco con la porta di legno, catapulta e guardiano (la porta guarda la strada grande) -----
const muG = new THREE.Group(); muG.position.set(MU_X, 0, 0); scene.add(muG);
const muPietra = [mt8(0x9da3a9), mt8(0x8e949a), mt8(0xa9aeb3)], muLegno = mt8(0x7a5230), muFerro = mt8(0x3a3a3f), muRosso = mt8(0xc8452f);
const muTorri = [wx(11), wx(18)];
{ const seg = (j0, j1) => { const c = wx((j0 + j1) / 2), L = j1 - j0; for (let k = 0; k < 3; k++) box8(muG, .9 - k * .02, 1.15, L, 0, .575 + k * 1.15, c, muPietra[k]);
    for (let z = j0 + .7; z < j1 - .3; z += 1.5) box8(muG, .9, .6, .7, 0, 3.75, wx(z), muPietra[(Math.round(z * 2)) % 3]); };
  seg(3, 12.4); seg(16.6, 26);
  for (const z of muTorri) { box8(muG, 2.7, 6.4, 2.7, 0, 3.2, z, muPietra[1]); box8(muG, 2.9, .5, 2.9, 0, 6.65, z, muPietra[2]);
    for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) box8(muG, .6, .55, .6, a * 1.15, 7.18, z + b * 1.15, muPietra[0]);
    box8(muG, .1, 1.6, .1, 0, 8.3, z, mt8(0x5a3a22)); box8(muG, .05, .7, 1.0, 0, 8.7, z + .5, muRosso); box8(muG, .55, 1.2, .08, -1.37, 4.7, z, mt8(0x2c2c2c)); }   // una finestrella scura per torre, dalla parte della città
  box8(muG, 1.1, .9, 4.6, 0, 3.8, MU_Z, muPietra[1]); box8(muG, .8, 1.0, 4.9, 0, 4.7, MU_Z, muPietra[2]); box8(muG, .35, .5, .35, 0, 5.35, MU_Z, muRosso); }   // l'arco sopra la porta e la coroncina rossa
const muFoglie = [12.5, 16.5].map((zj, k) => { const p = new THREE.Group(); p.position.set(0, 0, wx(zj)); muG.add(p); const f = new THREE.Group(); f.position.set(0, 1.6, k ? -1 : 1); p.add(f);
  box8(f, .26, 3.2, 2.0, 0, 0, 0, muLegno); for (const y of [-.9, .9]) box8(f, .3, .22, 2.04, 0, y, 0, muFerro); box8(f, .3, 3.2, .16, 0, 0, 0, mt8(0x5a3a22)); box8(f, .34, .3, .3, -.02, 0, k ? -.7 : .7, mt8(0xffc300)); return p; });
let muAng = 0.93;   // 0.93 = porta aperta (battenti lungo il muro verso la città), 0 = chiusa
const muPosa = a => { muAng = a; muFoglie[0].rotation.y = -a * Math.PI / 2; muFoglie[1].rotation.y = a * Math.PI / 2; };
muPosa(.93);
const muPorta = (chiusa, dur = .7) => { const da = muAng, a = chiusa ? 0 : .93; return anim(dur, u => muPosa(da + (a - da) * u)); };
// la catapulta: base di legno, ruote, braccio con il cestello
const muCat = new THREE.Group(); muCat.position.set(MU_X - 3.2, 0, wx(21.5)); scene.add(muCat);
{ box8(muCat, 2.2, .3, 1.6, 0, .55, 0, muLegno); for (const z of [-.9, .9]) { box8(muCat, .12, 1.2, .12, -.5, 1.1, z * .8, muLegno); box8(muCat, .12, 1.2, .12, .5, 1.1, z * .8, muLegno); const r = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .18, 10), mt8(0x4a3320)); r.rotation.x = Math.PI / 2; r.position.set(0, .45, z); r.castShadow = true; muCat.add(r); }
  box8(muCat, .12, .12, 1.8, 0, 1.7, 0, muLegno); }
const muBraccio = new THREE.Group(); muBraccio.position.set(0, 1.7, 0); muCat.add(muBraccio); box8(muBraccio, 2.8, .16, .16, -1.4, 0, 0, muLegno); box8(muBraccio, .7, .22, .7, -2.7, .12, 0, muLegno);
muBraccio.rotation.z = .5; muCat.rotation.y = 0;
const muTortaMesh = () => { const g = new THREE.Group(); box8(g, .55, .3, .55, 0, 0, 0, mt8(0xfff1d6)); box8(g, .45, .14, .45, 0, .2, 0, mt8(0xff8fb0)); box8(g, .16, .16, .16, 0, .35, 0, mt8(0xd62b3a)); g.traverse(m => { if (m.isMesh) m.raycast = () => {}; }); return g; };
// i personaggi: il guardiano col cappello da guardia (clic = missione), due arcieri sulle torri, i goblin e il loro re
const muGuardia = personaggio('male-c', MU_I - 3, 12, Math.PI / 2, { tipo: 'guardiano' }); muGuardia.g.scale.setScalar(1.05);
const muCappello = new THREE.Group(); { const c = mt8(0x4a5a8a); boxG(muCappello, .7, .12, .7, 0, 0, 0, c); boxG(muCappello, .46, .3, .46, 0, .2, 0, c); boxG(muCappello, .14, .14, .14, 0, .42, 0, mt8(0xffc300)); muCappello.position.y = 1.2;
  muCappello.traverse(m => { m.userData = { tipo: 'guardiano' }; }); muCappello.visible = false; muGuardia.g.add(muCappello); muGuardia.pronto.then(() => { muCappello.visible = true; }); }
const muArcieri = [['female-d', 0], ['male-a', 1]].map(([n, k]) => { const p = personaggio(n, MU_I, 11, Math.PI / 2, { tipo: 'guardiano' }); p.g.position.set(MU_X + .3, 6.9, muTorri[k]); p.g.scale.setScalar(.9); return p; });
const muTinta = (p, scala, re) => { p.pronto.then(() => { p.o.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set(re ? 0xd8c45a : 0x7fd05a); } });
  const verde = mt8(re ? 0xd8c45a : 0x6fbf4a); for (const s of [-1, 1]) { const o = boxG(p.g, .32, .12, .36, s * .36, 1.06, 0, verde); o.rotation.z = -s * .35; }
  if (re) { const c = new THREE.Group(); const o = mt8(0xffc300); boxG(c, .6, .18, .6, 0, 0, 0, o); for (const x of [-.22, 0, .22]) boxG(c, .14, .22, .14, x, .2, 0, o); c.position.y = 1.32; p.g.add(c); const m = boxG(p.g, .9, .9, .08, 0, .75, -.28, mt8(0xc8302a)); m.userData = {}; }
  p.g.scale.setScalar(scala); }); };
const muSacco = p => { const s = boxG(p.g, .55, .45, .5, 0, 1.55, 0, mt8(0x9a6b3a)); s.visible = false; s.raycast = () => {}; return s; };
const GOB = [...Array(6)].map(() => personaggio('male-f', 0, 0, -Math.PI / 2, {})), RE = personaggio('male-f', 0, 0, -Math.PI / 2, {});
GOB.forEach(p => { muTinta(p, .82, false); p.g.visible = false; p.sacco = muSacco(p); }); muTinta(RE, 1.1, true); RE.g.visible = false;
const muTutti = [muGuardia, ...muArcieri, ...GOB, RE];
for (let j = 3; j <= 26; j++) if (j < 13 || j > 16) occCitta.add(`${MU_I},${j},0`);
for (const j of [10, 11, 12, 17, 18, 19]) { occCitta.add(`${MU_I - 1},${j},0`); occCitta.add(`${MU_I + 1},${j},0`); }
for (const [a, b] of [[-3, 21], [-3, 22], [-4, 21], [-4, 22], [-3, 12], [-3, 13]]) occCitta.add(`${MU_I + a},${b},0`);
aggiornaLibero();
effetti.push(dt => { const vic = cam.position.distanceTo(muG.position) < 130; for (const p of muTutti) if (vic && p.g.visible && p.mixer) p.mixer.update(dt); muG.visible = muCat.visible = vic; if (!vic) return true;
  muArcieri.forEach((p, k) => { p.g.position.y = 6.9; p.g.rotation.y = Math.PI / 2 + Math.sin(tempo * 1.3 + k) * .25; }); return true; });
const posChiVecchio16 = posChi; posChi = function (chi) { if (chi === 'guardiano' && !window.__posVoce) return muGuardia.g.position; return posChiVecchio16(chi); };
// ----- figure della missione (disegnate, niente scritte) -----
const FIG = {
  goblin: (c = '#5aa83a', extra = '') => `<svg viewBox="0 0 48 48"><path d="M9 21 2 9l15 5zM39 21l7-12-15 5z" fill="${c}" stroke="#2d5a1a" stroke-width="1.6" stroke-linejoin="round"/><circle cx="24" cy="27" r="15" fill="${c}" stroke="#2d5a1a" stroke-width="2"/><circle cx="18" cy="24" r="3.4" fill="#fff"/><circle cx="30" cy="24" r="3.4" fill="#fff"/><circle cx="18.6" cy="24.6" r="1.6" fill="#222"/><circle cx="30.6" cy="24.6" r="1.6" fill="#222"/><path d="M15 33q9 7 18 0z" fill="#3a1a1a"/><path d="M18 33.4v2.6l2-2M30 33.4v2.6l-2-2" fill="#fff"/>${extra}</svg>`,
  occhiali: '<circle cx="18" cy="24" r="5.4" fill="none" stroke="#222" stroke-width="2"/><circle cx="30" cy="24" r="5.4" fill="none" stroke="#222" stroke-width="2"/><path d="M23.4 24h1.2" stroke="#222" stroke-width="2"/><path d="M14 31q10-4 20 0q-3 3-10 1q-7 2-10-1z" fill="#6a3a14"/>',
  cappello: '<path d="M12 14 24 -2l12 16z" fill="#7a3fb0" stroke="#3d1f5a" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="12" width="28" height="4" rx="2" fill="#5a2f8a"/>',
  pecora: '<svg viewBox="0 0 48 48"><g fill="#fff" stroke="#999" stroke-width="1.6"><circle cx="13" cy="22" r="8"/><circle cx="24" cy="15" r="9"/><circle cx="35" cy="22" r="8"/><circle cx="18" cy="31" r="8"/><circle cx="30" cy="31" r="8"/></g><ellipse cx="24" cy="30" rx="9" ry="10" fill="#3a3430"/><circle cx="20.4" cy="27" r="2.2" fill="#fff"/><circle cx="27.6" cy="27" r="2.2" fill="#fff"/><circle cx="20.8" cy="27.4" r="1" fill="#111"/><circle cx="27.2" cy="27.4" r="1" fill="#111"/><ellipse cx="24" cy="33.5" rx="2.4" ry="1.5" fill="#e6a0a0"/></svg>',
  contadino: '<svg viewBox="0 0 48 48"><circle cx="24" cy="28" r="13" fill="#f1c9a0" stroke="#8a5a2a" stroke-width="1.8"/><ellipse cx="24" cy="17" rx="19" ry="4.5" fill="#e8c66a" stroke="#8a6a1a" stroke-width="1.8"/><path d="M13 17q0-12 11-12t11 12z" fill="#e8c66a" stroke="#8a6a1a" stroke-width="1.8"/><rect x="13" y="14" width="22" height="3.4" fill="#d64545"/><circle cx="19" cy="27" r="1.8" fill="#222"/><circle cx="29" cy="27" r="1.8" fill="#222"/><path d="M18 34q6 5 12 0" fill="none" stroke="#7a2a1a" stroke-width="2" stroke-linecap="round"/></svg>',
  lupo: '<svg viewBox="0 0 48 48"><path d="M8 24 6 5l13 9zM40 24 42 5 29 14z" fill="#6f747c" stroke="#33363b" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 22q16-12 32 0q2 12-16 22Q6 34 8 22z" fill="#8a8f98" stroke="#33363b" stroke-width="2"/><circle cx="17" cy="25" r="2.8" fill="#ffd23a"/><circle cx="31" cy="25" r="2.8" fill="#ffd23a"/><circle cx="17" cy="25.4" r="1.2" fill="#111"/><circle cx="31" cy="25.4" r="1.2" fill="#111"/><ellipse cx="24" cy="35" rx="5" ry="3.6" fill="#33363b"/><path d="M19 38l1.6 4 2-3.4M29 38l-1.6 4-2-3.4" fill="#fff" stroke="#fff"/></svg>',
  chiudi: '<svg viewBox="0 0 48 48"><rect x="10" y="4" width="28" height="40" rx="3" fill="#8a5a32" stroke="#4a2c16" stroke-width="2.4"/><path d="M10 14h28M10 32h28" stroke="#3a3a3f" stroke-width="3"/><circle cx="32" cy="26" r="2.4" fill="#ffc300" stroke="#4a2c16" stroke-width="1"/><path d="M4 24h8m-3-4 3 4-3 4M44 24h-8m3-4-3 4 3 4" fill="none" stroke="#c8302a" stroke-width="3" stroke-linecap="round"/></svg>',
  apri: '<svg viewBox="0 0 48 48"><rect x="8" y="4" width="32" height="40" rx="3" fill="#2c2c2c"/><path d="M8 6 24 12v32L8 42z" fill="#8a5a32" stroke="#4a2c16" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="26" r="2" fill="#ffc300" stroke="#4a2c16" stroke-width="1"/><path d="M42 24h-9m3-4-3 4 3 4" fill="none" stroke="#1f8a3a" stroke-width="3.4" stroke-linecap="round"/></svg>',
  freccia: '<svg viewBox="0 0 32 20"><path d="M2 10h22m-7-7 8 7-8 7" fill="none" stroke="#2C2C2C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
const goblinDiv = (v, c) => v === 'occhiali' ? FIG.goblin(c, FIG.occhiali) : v === 'cappello' ? FIG.goblin(c, FIG.cappello) : FIG.goblin(c);
const torreSvg = n => `<div class="tw"><div class="gg">${'<i>' + FIG.goblin() + '</i>'.repeat(n)}</div><svg viewBox="0 0 60 70"><path d="M6 8h10v8h8V8h12v8h8V8h10v62H6z" fill="#9da3a9" stroke="#555a60" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 30h48M6 48h48M20 30v18M38 48v22M28 8v8" stroke="#6f757b" stroke-width="1.6"/><path d="M24 70v-14q6-8 12 0v14z" fill="#4a2c16"/></svg></div>`;
const muP = document.createElement('div'); muP.id = 'muP'; document.body.appendChild(muP);
{ const st = document.createElement('style'); st.textContent = `
#muP{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:25;display:none;flex-direction:column;align-items:center;gap:12px;background:rgba(244,245,228,.97);border:5px solid #2C2C2C;border-radius:22px;padding:14px 64px 14px 20px;box-shadow:0 8px 0 rgba(0,0,0,.25);max-width:94vw}
#muP .fila{display:flex;gap:10px;align-items:center;flex-wrap:nowrap}#muP .reg{background:#fff;border:4px solid #2C2C2C;border-radius:16px;padding:6px 12px;gap:6px}#muP .reg svg{width:46px;height:46px}#muP .reg .fr{width:30px;height:18px}
#muP .pun{display:flex;gap:7px}#muP .pun b{width:16px;height:16px;border-radius:50%;background:#d8d2c2;border:2px solid #8a6a4a}#muP .pun b.f{background:#FFC300;border-color:#2C2C2C}#muP .pun b.v{background:#1f8a3a;border-color:#145a26}
#muP .vis{width:118px;height:118px;border-radius:20px;background:#e9dfd2;border:4px solid #8a6a4a;display:flex;align-items:center;justify-content:center;box-sizing:border-box}#muP .vis svg{width:88px;height:88px}
#muP .vis.giusta,#muP .s.ok{border-color:#1f8a3a;background:#d5f2dc;box-shadow:0 0 0 6px #1f8a3a}#muP .vis.sbagliata,#muP .s.no{border-color:#c8302a;background:#fbd9d6;box-shadow:0 0 0 6px #c8302a}
#muP .scelte{display:flex;gap:18px;align-items:flex-end}#muP .s{min-width:96px;height:104px;padding:0 6px;border-radius:16px;background:#fff3c4;border:4px solid #2C2C2C;display:flex;align-items:flex-end;justify-content:center;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.3);box-sizing:border-box}
#muP .s svg{width:72px;height:80px;margin:auto}#muP .s:hover{transform:translateY(-3px)}#muP .s.sel{border-color:#FFC300;box-shadow:0 0 0 5px #FFC300}
#muP .s.g svg{width:60px;height:60px}#muP .s.l25{height:auto;align-items:flex-end;padding:8px 6px 4px}
#muP .tw{width:92px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}#muP .tw .gg{display:flex;flex-direction:column-reverse;align-items:center}#muP .tw .gg i{display:block;width:34px;height:20px;overflow:hidden;margin-top:-1px}#muP .tw .gg i svg{width:34px;height:34px;margin:0}#muP .tw>svg{width:80px;height:92px;margin:0}
#muP .s.aiuto{border-color:#FFC300;box-shadow:0 0 0 7px #FFC300,0 0 30px 12px #ffe27a;animation:muAiuto .9s ease-in-out infinite}@keyframes muAiuto{0%,100%{transform:scale(1.04)}50%{transform:scale(1.14);box-shadow:0 0 0 11px #FFC300,0 0 40px 18px #ffe27a}}
#muP .vis.sbagliata,#muP .s.no{position:relative}#muP .s.no::after,#muP .vis.sbagliata::after{content:'✕';position:absolute;left:-12px;top:-14px;width:30px;height:30px;border-radius:50%;background:#c8302a;color:#fff;font:900 20px/30px Arial;text-align:center}
#muP .x{position:absolute;right:10px;top:10px;width:44px;height:44px;border-radius:50%;border:0;background:#d8382f;display:flex;align-items:center;justify-content:center;cursor:pointer}#muP .x svg{width:22px;height:22px}`;
  document.head.appendChild(st); }
const W16 = { l: 0, err: 0, va: false, v: [], k: 0, odd: -1, conta: [], giu: -1 };
const muRnd = a => a[Math.floor(Math.random() * a.length)], muMesc = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
// ----- i livelli -----
const R23 = { 1: { chiudi: ['goblin'], apri: [], vis: ['goblin', 'pecora', 'goblin', 'contadino'] }, 2: { chiudi: ['goblin'], apri: ['pecora', 'contadino'], vis: ['pecora', 'goblin', 'contadino', 'goblin', 'pecora'] }, 3: { chiudi: ['lupo'], apri: ['pecora', 'contadino'], vis: ['contadino', 'lupo', 'pecora', 'lupo', 'contadino'] } };
function muNuovo(l) { const liv = MU.liv[l]; W16.l = l; W16.err = 0; W16.k = 0;
  if (l === 23) { W16.v = muMesc(R23[liv].vis); if (W16.v[0] === W16.v[1]) W16.v.reverse(); W16.giu = W16.v[0]; }
  if (l === 24) { const n = liv === 1 ? 5 : 6; W16.odd = Math.floor(Math.random() * n); W16.v = [...Array(n)].map((_, k) => k === W16.odd ? (liv === 1 ? 'occhiali' : liv === 2 ? 'cappello' : 'colore') : 'goblin'); }
  if (l === 25) { const s = liv === 1 ? [2, 5, 3] : liv === 2 ? [4, 5, 6] : [4, 7, 5, 6]; W16.conta = muMesc(s); W16.giu = W16.conta.indexOf(Math.max(...W16.conta)); } }
const muSv = SV13.chiudi;
function muDisegna() { const l = W16.l, liv = MU.liv[l], X = `<button class="x" data-n="n_x">${muSv}</button>`; let h = '';
  if (l === 23) { const R = R23[liv], fg = v => v === 'goblin' ? FIG.goblin() : FIG[v];
    const rr = []; if (R.chiudi.length) rr.push(`<div class="fila reg" data-n="n_regola"><div data-n="n_${R.chiudi[0]}" style="display:flex">${fg(R.chiudi[0])}</div>${FIG.freccia}<div data-n="n_chiudi" style="display:flex">${FIG.chiudi}</div></div>`);
    if (R.apri.length) rr.push(`<div class="fila reg" data-n="n_regola"><div style="display:flex;gap:4px">${R.apri.map(v => `<div data-n="n_${v}" style="display:flex">${fg(v)}</div>`).join('')}</div>${FIG.freccia}<div data-n="n_apri" style="display:flex">${FIG.apri}</div></div>`);
    const pun = `<div class="pun">${W16.v.map((_, k) => `<b class="${k < W16.k ? 'v' : k === W16.k ? 'f' : ''}"></b>`).join('')}</div>`;
    const quale = fg;
    h = `<div class="fila">${rr.join('')}</div>${pun}<div class="vis" data-n="n_visitatore">${quale(W16.giu)}</div><div class="scelte"><div class="s${W16.err >= 2 && R.chiudi.includes(W16.giu) ? ' aiuto' : ''}" data-r="chiudi" data-n="n_chiudi">${FIG.chiudi}</div><div class="s${W16.err >= 2 && !R.chiudi.includes(W16.giu) ? ' aiuto' : ''}" data-r="apri" data-n="n_apri">${FIG.apri}</div></div>${X}`; }
  if (l === 24) h = `<div class="scelte" style="gap:12px">${W16.v.map((v, k) => `<div class="s g${W16.err >= 2 && k === W16.odd ? ' aiuto' : ''}" data-k="${k}" data-n="n_diverso">${goblinDiv(v, v === 'colore' ? '#e8893a' : '#5aa83a')}</div>`).join('')}</div>${X}`;
  if (l === 25) h = `<div class="scelte" style="gap:16px">${W16.conta.map((n, k) => `<div class="s l25${W16.err >= 2 && k === W16.giu ? ' aiuto' : ''}" data-k="${k}" data-n="n_torre">${torreSvg(n)}</div>`).join('')}</div>${X}`;
  muP.innerHTML = h; }
// ----- cosa si vede nel mondo -----
const muAlto = () => new THREE.Vector3(MU_X + 1, 1.5, MU_Z);
function muInquadra() { const t = muAlto(); camVolo = { t: t.clone().add(new THREE.Vector3(-1, .5, 3)), c: t.clone().add(new THREE.Vector3(-3, 9, 21)) }; }
async function muTorta(da, a, dur = 1.1) { const t = muTortaMesh(); t.position.copy(da); scene.add(t); await anim(dur, u => { t.position.set(da.x + (a.x - da.x) * u, da.y + (a.y - da.y) * u + Math.sin(u * Math.PI) * 4.2, da.z + (a.z - da.z) * u); t.rotation.y = u * 9; }); scene.remove(t); }
async function muCatapulta(a) { const p = new THREE.Vector3(); await anim(.55, u => { muBraccio.rotation.z = .5 - u * 1.9; }); muBraccio.getWorldPosition(p); p.x += -.5; p.y = 3.2; suona('sfx_magic', .3, .8); await muTorta(p, a, 1.2); await anim(.5, u => { muBraccio.rotation.z = -1.4 + u * 1.9; }); }
const muBersaglio = () => new THREE.Vector3(MU_X + 6 + Math.random() * 3, .4, MU_Z + (Math.random() - .5) * 3);
async function muSplash(a, col = 0xfff1d6) { pezzi(a.x, .6, a.z, 16, col, 3.2); pezzi(a.x, .6, a.z, 8, 0xff8fb0, 2.4); tono(300, 90, .2, 'triangle', .3); }
function muApri(l) { if (MU.aperta || MU.inCorso || W16.va || STR.aperta) return; MU.aperta = true; window.gioco.registro.push('mura-apri:' + l); invito.visible = manina.visible = false; zainoEl.style.display = 'none'; muInquadra();
  muNuovo(l); muDisegna(); muP.style.display = 'flex'; const liv = MU.liv[l]; MU.ult = l; salvaMU();
  dilloVoce(l === 23 ? FRASI_G16['r' + liv] : l === 24 ? FRASI_G16['i' + liv] : FRASI_G16['c' + liv], 4500, 'guardiano'); }
function muChiudi() { MU.aperta = false; muP.style.display = 'none'; etEl.style.display = 'none'; zainoEl.style.display = ''; camVolo = null; riallinea = .8; muPosa(.93); muCappello.position.y = 1.2; muCappello.rotation.set(0, 0, 0); }
async function muRisultato(ok, el, voceNo) { el.classList.remove('sel', 'aiuto'); el.classList.add(ok ? 'ok' : 'no'); if (!ok) bonk(); else tadaa(); window.gioco.registro.push('mura-scelta:' + W16.l + ':' + (ok ? 'giusta' : 'sbagliata')); if (!ok && voceNo) dilloVoce(voceNo, 2500, 'guardiano'); }
async function muLivelloFinito() { const l = W16.l; muP.style.display = 'none'; etEl.style.display = 'none'; MU.liv[l]++; if (MU.liv[l] > 3) { MU.liv[l] = 1; MU.fatte[l] = true; salvaMU(); await muFineLez(l); return; } salvaMU();
  await mPausa(.5); muInquadra(); muNuovo(l); muDisegna(); muP.style.display = 'flex'; const liv = MU.liv[l]; dilloVoce(l === 23 ? FRASI_G16['r' + liv] : l === 24 ? FRASI_G16['i' + liv] : FRASI_G16['c' + liv], 4000, 'guardiano'); }
async function muFineLez(l) { dilloVoce(FRASI_G16.giusta, 2500, 'guardiano'); pezzi(MU_X, 2, MU_Z, 18, 0xffd23a, 4); await mPausa(1.2); if (l === 25) { muChiudi(); await muAssedio(); return; } muChiudi(); }
async function muScegli(el) { if (W16.va) return; W16.va = true; el.classList.add('sel'); tono(500, 700, .08, 'square', .12); const l = W16.l; let ok;
  if (l === 23) { const R = R23[MU.liv[23]], serve = R.chiudi.includes(W16.giu) ? 'chiudi' : 'apri', scelta = el.dataset.r; ok = scelta === serve; const vis = muP.querySelector('.vis'); await mPausa(.3); vis.classList.add(ok ? 'giusta' : 'sbagliata');
    await muRisultato(ok, el, null); if (ok) { if (serve === 'chiudi') { await muPorta(true, .6); await mPausa(.5); await muPorta(false, .6); } else muGuardia.anima('wave', true); await mPausa(.7); }
    else { if (serve === 'chiudi') { /* il goblin entra: il cappello vola via */ dilloVoce(W16.giu === 'lupo' ? FRASI_G16.lupo : FRASI_G16.cappello, 2800, 'guardiano'); const y0 = muCappello.position.y; await anim(.9, u => { muCappello.position.y = y0 + Math.sin(u * Math.PI) * 3; muCappello.position.x = u * 1.4; muCappello.rotation.z = u * 7; }); muCappello.position.x = 0; muCappello.position.y = y0; muCappello.rotation.z = 0; }
      else { await muPorta(true, .5); dilloVoce(FRASI_G16.fuori, 2800, 'guardiano'); muGuardia.anima('emote-no', true); await mPausa(1.4); await muPorta(false, .6); } await mPausa(.4); }
    muGuardia.anima('idle'); if (ok) { W16.k++; W16.err = 0; if (W16.k >= W16.v.length) { W16.va = false; return muLivelloFinito(); } W16.giu = W16.v[W16.k]; } else W16.err++; }
  else { const k = +el.dataset.k; ok = l === 24 ? k === W16.odd : k === W16.giu; await mPausa(.3); await muRisultato(ok, el, l === 24 ? FRASI_G16.lingua : null);
    if (ok) { await mPausa(.5); const b = muBersaglio(); if (l === 24) await muTorta(new THREE.Vector3(MU_X + .3, 7.4, muTorri[1]), b, 1.1); else await muCatapulta(b); muSplash(b, 0xfff1d6); tadaa(); await mPausa(.5); W16.va = false; return muLivelloFinito(); }
    await mPausa(1.3); if (l === 25) { const b = muBersaglio(); await muCatapulta(b); muSplash(b, 0x8a5a32); dilloVoce(FRASI_G16.splash, 2200, 'guardiano'); await mPausa(.9); } W16.err++; }
  muDisegna(); if (W16.err >= 2) dilloVoce(FRASI_G16N.aiuto, 2500); W16.va = false; }
muP.addEventListener('pointerdown', e => { e.stopPropagation(); audio(); const s = e.target.closest('.s'); if (s) return muScegli(s); if (e.target.closest('.x')) muChiudi(); });
muP.addEventListener('pointerover', e => { const b = e.target.closest('[data-n]'); if (b) mostraEtichetta(b, FRASI_G16N[b.dataset.n] || ''); });
muP.addEventListener('pointerleave', () => { etEl.style.display = 'none'; });
muP.addEventListener('contextmenu', e => { const b = e.target.closest('[data-n]'); if (!b) return; e.preventDefault(); const t = FRASI_G16N[b.dataset.n]; if (t) { mostraEtichetta(b, t); parla(t, 'narratore'); } });
// ----- l'assedio: i goblin escono dal tunnel, incrociano il mercante (saccheggio, carro a pezzi), arrivano alla porta chiusa, le torte li fanno volare via; il re starnutone vola fino al fiume -----
async function muMarcia(lista, x, z, dur, anima = 'walk') { const P = lista.map((p, k) => [p.g.position.clone(), new THREE.Vector3(x(k), 0, z(k))]); lista.forEach(p => { p.anima && p.anima(anima); }); await anim(dur, u => lista.forEach((p, k) => p.g.position.lerpVectors(P[k][0], P[k][1], u))); }
async function muSmonta() { const c = carro8.g, ch = c.children.filter(o => o !== mercante8.g && !carro8.buoi.some(b => b.b === o)), orig = ch.map(o => ({ p: o.position.clone(), r: o.rotation.clone() }));
  const vel = ch.map(() => new THREE.Vector3((Math.random() - .5) * 6, 3 + Math.random() * 3.5, (Math.random() - .5) * 6)), gir = ch.map(() => new THREE.Vector3((Math.random() - .5) * 9, (Math.random() - .5) * 9, (Math.random() - .5) * 9));
  bonk(); tono(150, 50, .5, 'sawtooth', .3); await anim(1.2, u => { const t = u * 1.2; ch.forEach((o, k) => { o.position.set(orig[k].p.x + vel[k].x * t, Math.max(.05, orig[k].p.y + vel[k].y * t - 5.2 * t * t), orig[k].p.z + vel[k].z * t); o.rotation.set(orig[k].r.x + gir[k].x * t, orig[k].r.y + gir[k].y * t, orig[k].r.z + gir[k].z * t); }); });
  return { ch, orig, fin: ch.map(o => ({ p: o.position.clone(), r: o.rotation.clone() })) }; }
async function muRimonta(s) { const { ch, orig, fin } = s; await anim(1.1, u => ch.forEach((o, k) => { o.position.lerpVectors(fin[k].p, orig[k].p, u); o.rotation.set(fin[k].r.x + (orig[k].r.x - fin[k].r.x) * u, fin[k].r.y + (orig[k].r.y - fin[k].r.y) * u, fin[k].r.z + (orig[k].r.z - fin[k].r.z) * u); })); tadaa(); }
async function muVola(p, ver, alto, dur) { const da = p.g.position.clone(); await anim(dur, u => { p.g.position.set(da.x + ver.x * u, da.y + Math.sin(u * Math.PI) * alto, da.z + ver.z * u); p.g.rotation.z = u * 12; p.g.rotation.x = u * 5; }); p.g.rotation.set(0, 0, 0); p.g.visible = false; }
async function muAssedio() { if (MU.inCorso || MU.aperta) return; MU.inCorso = true; window.gioco.registro.push('assedio-inizio'); invito.visible = manina.visible = false; zainoEl.style.display = 'none';
  const zz = k => MU_Z + (k % 3 - 1) * 1.05, xT = wx(EST + 11); let smontato = null, cameo = false, mer = false;
  for (const p of [...GOB, RE]) { p.g.visible = true; p.g.rotation.set(0, -Math.PI / 2, 0); p.sacco.visible = false; }
  GOB.forEach((p, k) => p.g.position.set(xT + Math.floor(k / 3) * 1.6, 0, zz(k))); RE.g.position.set(xT + 4.4, 0, MU_Z);
  const t0 = new THREE.Vector3(wx(EST), 1, MU_Z); camVolo = { t: t0.clone().add(new THREE.Vector3(-4, .5, 0)), c: t0.clone().add(new THREE.Vector3(-8, 8, 22)) };
  dilloVoce(FRASI_G16.a1, 3500, 'guardiano'); await mPausa(1.8);
  // il carro del mercante: se è in giro (o in uscita) i goblin lo incrociano; se è fermo in città l'assedio va avanti senza di lui
  if (carro8.stato === 'via' || carro8.stato === 'riparte') { mer = true; cameo = carro8.stato === 'via'; const x0 = carro8.stato === 'riparte' && carro8.x < wx(EST - 1) ? carro8.x : wx(EST - 14); carro8.stato = 'saccheggio'; carro8.x = x0; carro8.g.position.set(x0, 0, MU_Z); carro8.g.visible = true; mercante8.anima('idle'); }
  const xm = wx(EST + 2), cartA = carro8.x, cartB = xm - 1.4;
  await Promise.all([muMarcia([...GOB, RE], k => (k === 6 ? xm + 6.2 : xm + 3 + Math.floor(k / 3) * 1.5), k => k === 6 ? MU_Z : zz(k), 4.6), mer ? anim(4.6, u => { carro8.x = cartA + (cartB - cartA) * u; carro8.g.position.x = carro8.x; for (const r of carro8.ruote) r.rotation.z -= .5; }) : mPausa(4.6)]);
  GOB.concat(RE).forEach(p => p.anima && p.anima('idle'));
  if (mer) { const cx = carro8.x; mercante8.anima('emote-no', true); dilloVoce('Ladri! Aiuto! La mia merce!', 3500, 'mercante'); await mPausa(1.2);
    await muMarcia(GOB, k => cx + Math.cos(k * 1.05 + .4) * 2.7, k => MU_Z + Math.sin(k * 1.05 + .4) * 1.9, 1.0, 'walk'); GOB.forEach(p => p.anima && p.anima('jump', true)); await mPausa(.5);
    for (const v of carro8.merce) v.g.visible = false; GOB.slice(0, 4).forEach(p => { p.sacco.visible = true; }); suona('sfx_coin', .4, .7); pezzi(cx, 1.4, MU_Z, 14, 0xffd23a, 4);
    smontato = await muSmonta(); mercante8.g.position.y = 0; mercante8.anima('emote-no', true); dilloVoce('Il mio carro! Brutti goblin!', 3500, 'mercante'); await mPausa(2.2); mercante8.anima('idle');
    GOB.forEach(p => p.anima && p.anima('emote-yes', true)); await mPausa(.8); }
  // verso la porta
  muPosa(.93); camVolo = { t: new THREE.Vector3(MU_X + 3, 1.2, MU_Z), c: new THREE.Vector3(MU_X - 3, 9, MU_Z + 20) };
  GOB.concat(RE).forEach(p => { p.g.rotation.y = -Math.PI / 2; });
  const march = muMarcia([...GOB, RE], k => k === 6 ? MU_X + 6.6 : MU_X + 2.8 + Math.floor(k / 3) * 1.3, k => k === 6 ? MU_Z : zz(k), 4.2);
  await mPausa(1.6); dilloVoce(FRASI_G16.a2, 3000, 'guardiano'); await Promise.all([march, mPausa(1.2).then(() => muPorta(true, .9))]);
  GOB.concat(RE).forEach(p => p.anima && p.anima('idle')); muArcieri.forEach(p => p.anima && p.anima('emote-yes', true));
  // le torte: ogni goblin vola via come una stella, uno alla volta
  for (let k = 0; k < GOB.length; k++) { const p = GOB[k], da = new THREE.Vector3(MU_X + .3, 7.6, muTorri[k % 2]), a = p.g.position.clone().setY(1.3); await muTorta(da, a, .75); suona('sfx_coin', .35, 1 + k * .08); pezzi(a.x, 1.4, a.z, 14, 0xffd23a, 4.4); p.sacco.visible = false;
    await muVola(p, new THREE.Vector3(14 + k * 2, 0, (k % 3 - 1) * 5), 9, 1.15 * (k ? .8 : 1)); }
  { const a = RE.g.position.clone().setY(1.6); await muTorta(new THREE.Vector3(MU_X + .3, 7.6, muTorri[1]), a, .8); dilloVoce(FRASI_G16N.etciu, 3500); tono(900, 300, .25, 'square', .2);
    await anim(.7, u => RE.g.scale.setScalar(1.1 * (1 + Math.sin(u * Math.PI) * .35))); pezzi(a.x, 1.8, a.z, 22, 0xffffff, 4.4); await muVola(RE, new THREE.Vector3(30, 0, -12), 18, 2.4); tono(400, 120, .4, 'sine', .25); RE.g.scale.setScalar(1.1); }
  // ricompensa: le tre monete rubate tornano al bambino; il carro si rimonta
  await muPorta(false, .8); muArcieri.forEach(p => p.anima && p.anima('idle')); dilloVoce(FRASI_G16.a3, 4500, 'guardiano'); M.monete += 3; salvaM(); aggiornaMonete(); suona('sfx_coin', .5, 1.2); pezzi(MU_X, 2.5, MU_Z, 20, 0xffd23a, 5); await mPausa(2);
  if (mer) { camVolo = { t: new THREE.Vector3(carro8.x, 1.2, MU_Z), c: new THREE.Vector3(carro8.x - 4, 8, MU_Z + 16) }; for (const v of carro8.merce) v.g.visible = true; if (smontato) await muRimonta(smontato); mercante8.g.position.y = .68; mercante8.anima('wave', true); dilloVoce('Grazie, bifolchi! Ho rimontato tutto!', 3500, 'mercante'); await mPausa(1.6); mercante8.anima('idle');
    if (cameo) { carro8.stato = 'riparte'; } else carro8.stato = 'riparte'; }
  dilloVoce(FRASI_G16.bravi, 3000, 'guardiano'); await mPausa(1.6); MU.ass++; salvaMU(); camVolo = null; riallinea = .8; zainoEl.style.display = ''; for (const p of [...GOB, RE]) p.g.visible = false; MU.inCorso = false; window.gioco.registro.push('assedio-fine'); }
// ----- clic sul guardiano, annuncio, freccia, anello -----
let invMU = false, tMU = 0;
function clicGuardia() { audio(); window.gioco.registro.push('guardiano'); if (!muApre()) { dilloVoce(FRASI_G16.presto, 3000, 'guardiano'); return 'guardiano'; }
  const [ci, cj] = cellaOmino(); if (Math.hypot(ci - (MU_I - 3), cj - 12) < 8) { girati(muGuardia.g.position.x, muGuardia.g.position.z); muApriProssima(); return 'guardiano'; } vai(MU_I - 5, 13, { tipo: 'mura' }); return 'guardiano'; }
function muApriProssima() { const p = [23, 24, 25].find(l => !MU.fatte[l]); if (p) return muApri(p); muApri(23 + (MU.ult % 3)); }
AZIONI.mura = () => { girati(muGuardia.g.position.x, muGuardia.g.position.z); anima('idle'); muApriProssima(); };
const clicVecchio16 = clic;
clic = function (x, y) { if (MU.aperta || MU.inCorso) return 'mura-aperta'; if (LR.dentro || GR.dentro || MNL.aperta || STR.aperta || tut >= 0 || piazzando) return clicVecchio16(x, y);
  const h = colpo(x, y), o = h && h.object; if (o && o.userData.tipo === 'guardiano') return clicGuardia(); return clicVecchio16(x, y); };
window.gioco.clic = clic;
const dilloVecchio16 = dilloVoce; dilloVoce = function (v, dur, chi) { if ((MU.aperta || MU.inCorso) && !FRASI_G16_TUTTE.has(v) && !(MU.inCorso && chi === 'mercante')) return; return dilloVecchio16(v, dur, chi); };
effetti.push(dt => { if (!muApre() || MU.aperta || MU.inCorso || MNL.aperta || !omino.o || tut >= 0 || sceltaEl.style.display !== 'none' || LR.dentro || GR.dentro || STR.aperta) return true;
  tMU += dt; if (!MU.annuncio && tMU > 20) { MU.annuncio = true; salvaMU(); dilloVoce(FRASI_G16N.apre, 5000); return true; }
  const d = Math.hypot(omino.pos.x - muGuardia.g.position.x, omino.pos.z - muGuardia.g.position.z), nuova = !MU.fatte[23] || !MU.fatte[24] || !MU.fatte[25];
  if (!invMU && nuova && d < 25) { invMU = true; if (!MU.annuncio) { MU.annuncio = true; salvaMU(); } dilloVoce(FRASI_G16.invito, 3500, 'guardiano'); const g = muGuardia.g.position; mettiAnello(MU_I - 3, 12); invito.position.set(g.x, .03, g.z); manina.position.x = g.x; manina.position.z = g.z; manina.userData.su = 2.1; }
  if (invMU && d > 45) invMU = false; return true; });
{ const lvVecchia = window.levaImpegnata; window.levaImpegnata = () => (lvVecchia && lvVecchia()) || MU.aperta || MU.inCorso || (muApre() && !MU.fatte[25] && !!omino.o && Math.hypot(omino.pos.x - muGuardia.g.position.x, omino.pos.z - muGuardia.g.position.z) < 25); }
const frecciaMU = freccia8.cloneNode(true); document.body.appendChild(frecciaMU);
effetti.push(() => { const vis = muApre() && MU.annuncio && !(MU.fatte[23] && MU.fatte[24] && MU.fatte[25]) && !MU.aperta && !MU.inCorso && !MNL.aperta && sceltaEl.style.display === 'none' && !STR.aperta && freccia8.style.display === 'none' && freccia14.style.display === 'none' && frecciaBF.style.display === 'none' && !LR.dentro && !GR.dentro;
  if (!vis) { frecciaMU.style.display = 'none'; return true; }
  const p = muGuardia.g.position.clone().setY(1.5).project(cam), dentro = p.z < 1 && Math.abs(p.x) < .92 && Math.abs(p.y) < .9; if (dentro) { frecciaMU.style.display = 'none'; return true; }
  let x = p.x, y = p.y; if (p.z > 1) { x = -x; y = -y; } const mm = Math.max(Math.abs(x) / .9, y > 0 ? y / .82 : -y / gSotto(), 1e-6); x /= mm; y /= mm;
  frecciaMU.style.display = 'block'; frecciaMU.style.left = ((x + 1) / 2 * innerWidth) + 'px'; frecciaMU.style.top = ((1 - y) / 2 * innerHeight) + 'px'; frecciaMU.style.transform = `translate(-50%,-50%) rotate(${Math.atan2(-y, x)}rad)`; return true; });
// un assedio ogni tanto, solo se il bambino è vicino alle mura e sta giocando tranquillo (dopo la l25)
let tAss = 0; effetti.push(dt => { if (!MU.fatte[25] || MU.aperta || MU.inCorso || !omino.o || tut >= 0 || sceltaEl.style.display !== 'none' || MNL.aperta || LR.dentro || GR.dentro || STR.aperta || (BF && BF.aperta)) { tAss = 0; return true; }
  if (Math.hypot(omino.pos.x - MU_X, omino.pos.z - MU_Z) > 90) { tAss = 0; return true; } tAss += dt; if (tAss > (/[?&]assedio/.test(location.search) ? 6 : 420)) { tAss = 0; muAssedio(); } return true; });
Object.assign(window.gioco, { mura: { MU, W16, muApri, muChiudi, muScegli, muAssedio, muPorta, muP, muGuardia, GOB, RE, MU_I, MU_Z, clicGuardia, muApre, R23 } });
