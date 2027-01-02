// Peti besi: satu gerakan scroll = satu nombor pada dail. Rupa dirender dalam Blender (folder besi/); fail ini hanya menggerakkannya.
// Teks pendek ada dalam TEKS. Butiran penuh ada dalam index.html, selepas hentian terakhir.
const $ = id => document.getElementById(id), tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEKS = [
  ['I build apps, systems and videos', 'It is all locked in here. Try to open it.'],
  ['Android Auto without a dongle', 'Kemudi, an app for car screens. Just a USB cable.', ['Open the Kemudi site', 'https://kemudi.muhdnaqib.my.id'], ['View code', 'https://github.com/muhdnaqib123/kemudi-public']],
  ['Animated videos from code', 'Odd true stories. This doctor drank bacteria, then won a Nobel Prize.', ['Watch on YouTube', 'https://www.youtube.com/watch?v=a1GWQmXbeuM'], ['More videos', '#s-video']],
  ['One key, 19 AI models', 'API portal. Pay by DuitNow QR or FPX, your key is live at once.', ['Open the portal', 'https://portal.muhdnaqib.my.id']],
  ['Set up once, publish on its own', 'Autoposting to YouTube, TikTok, Facebook, Instagram and Threads.', ['See @postmudahbot', 'https://www.threads.com/@postmudahbot']],
  ['My voice on ElevenLabs', 'Listed in their AI voice gallery. Have a listen.', ['Hear my voice', 'https://elevenlabs.io/voices/bmdBbywcyMlPRH2Q71jD']],
  ['Three snaps become one Polaroid', 'Photobooth. Two people press the shutter at once from different places.', ['Open the booth', 'https://booth.binadigital.my']],
  ['Everything on one server', 'Bots, the portal, apps and backups. I run it all myself.', ['See the setup', '#s-vps']],
  ['Lab: things I tinker with', 'A 4 KB chess engine, form automation and remote phone control.', ['See the experiments', '#s-makmal']],
  ["It's open. Let's build something.", 'A short message is fine too.', ['Telegram', 'https://t.me/kingsman1299'], ['Threads', 'https://www.threads.com/@naqibstagram']],
];
const ISI = [, ['bingkai', 'img/kemudi.jpg'], ['bingkai', 'besi/ulser.mp4'], ['portal'], ['autopost'], ['elevenlabs'], ['bingkai', 'img/booth.jpg'], ['vps'], ['makmal']];
const N = TEKS.length, AKHIR = N - 1, had = (v, a, b) => Math.max(a, Math.min(b, v)), licin = t => { t = had(t, 0, 1); return t * t * (3 - 2 * t); };

document.documentElement.classList.add('peti');
const raya = $('jalanraya'), lekat = $('lekat'), papan = $('papan'), dail = $('dail'), petak = $('petak');

// ---- bina lapisan
const gambar = (src, kelas, lambat) => { const o = new Image(); o.alt = ''; o.className = kelas; o.decoding = 'async'; o.draggable = false; if (lambat) o.dataset.src = src; else o.src = src; return o; };
const isi = ISI.map((q, i) => {
  const d = document.createElement('div'); d.className = 'isi'; d.append(gambar(`besi/${q[0]}.webp`, 'latar', i > 1));
  if (q[1]) {
    let m; if (q[1].endsWith('.mp4')) { m = document.createElement('video'); m.muted = true; m.loop = true; m.playsInline = true; m.preload = 'none'; m.poster = 'besi/ulser.jpg'; m.dataset.video = q[1]; } else m = gambar(q[1], '', i > 1);
    m.classList.add('media'); d.append(m); const k = document.createElement('i'); k.className = 'kaca'; d.append(k);
  }
  petak.insertBefore(d, petak.querySelector('.daun')); return d;
});
const klip = petak.querySelector('video');
// ---- dail: satu kanvas. Gear ialah 12 gambar Blender (setiap 0.5 darjah); nombor dilukis sekali, kemudian GPU hanya memusingkannya.
const roda = $('roda'), rx = roda.getContext('2d', { alpha: false }), nom = $('nombor'), gigi = []; let rAkhir = null;
const muatGigi = i => { if (gigi[i]) return; const o = gigi[i] = new Image(); o.src = `besi/dail-${String(i).padStart(2, '0')}.webp`; o.decode().then(() => { o.sedia = true; rAkhir = null; }).catch(() => {}); };
muatGigi(0);
function saizRoda() {
  const lebar = Math.min(1104, Math.round(dail.clientWidth * Math.min(devicePixelRatio || 1, 2))); if (!lebar) return; roda.width = lebar; roda.height = Math.round(lebar * 3.56 / 5.52); rAkhir = null;
  const D = nom.width = nom.height = Math.ceil(4.706 / 5.52 * lebar), c = nom.getContext('2d'), s = D / 456; c.translate(D / 2, D / 2); c.scale(s, s); c.strokeStyle = c.fillStyle = '#dfd0a6'; c.font = '400 40px Jost,sans-serif'; c.textAlign = 'center';
  for (let i = 0; i < 100; i++) { c.save(); c.rotate(i * Math.PI / 50); c.lineWidth = i % 10 ? 1.3 : 2.4; c.beginPath(); c.moveTo(0, -221); c.lineTo(0, -221 + (i % 10 ? i % 5 ? 9 : 15 : 21)); c.stroke(); if (i % 10 === 0) c.fillText(i / 10, 0, -165); c.restore(); }
}
function lukisRoda(k, sudut) {
  nom.style.transform = `rotate(${-sudut.toFixed(2)}deg)`; const g = gigi[k]?.sedia ? gigi[k] : gigi[0]; if (g?.sedia && g !== rAkhir) { rAkhir = g; rx.drawImage(g, 0, 0, roda.width, roda.height); }
}
document.fonts?.load('40px Jost', '0123456789').then(saizRoda).catch(() => {});
const muat = o => o.querySelectorAll?.('[data-src]').forEach(g => { g.src = g.dataset.src; delete g.dataset.src; });
const muatSemua = () => { muat(document); for (let i = 1; i < 12; i++) muatGigi(i); }; if (document.readyState === 'complete') setTimeout(muatSemua, 300); else addEventListener('load', () => setTimeout(muatSemua, 300));

function buatIsi(i) {
  const [tajuk, ayat, ...pautan] = TEKS[i], a = document.createElement(i ? 'h2' : 'h1'), b = document.createElement('p'), c = document.createElement('div'); a.textContent = tajuk; b.textContent = ayat; c.className = 'pautan';
  for (const [t, u] of pautan) { const q = document.createElement('a'); q.textContent = t; q.href = u; if (u[0] === '#') q.onclick = e => { e.preventDefault(); kini = N; $(u.slice(1)).scrollIntoView({ behavior: 'instant' }); }; c.append(q); }
  return [a, b, c];
}
let papar = -1; const tunjuk = i => { if (papar !== i) { papar = i; papan.replaceChildren(...buatIsi(i)); papan.classList.toggle('mula', !i); } };

// ---- saiz: --u ialah satu unit dunia Blender dalam piksel
let w = 1, h = 1, u = 1;
function saiz() {
  w = lekat.clientWidth || 1; h = lekat.clientHeight || 1; raya.style.height = `${h * N}px`;
  u = Math.max(Math.min(w / 3.9, $('ui').clientHeight / 6.65), h / 8.44); lekat.style.setProperty('--u', `${u}px`);
  const lebar = w / h > .9, L = lebar ? Math.max(w * .6, h * .62) : Math.max(w, h * 9 / 16), T = L * 16 / 9, f = $('foto').style; lekat.classList.toggle('lebar', lebar);
  lekat.classList.toggle('luas', w / u > 4); saizRoda(); saizSuluh(lebar);
  f.width = `${L}px`; f.height = `${T}px`; f.left = lebar ? `${w - L}px` : `${(w - L) / 2}px`; f.top = `${lebar ? h - T * .985 : h - T}px`;
}

// ---- satu gerakan scroll = satu hentian. Nombor N ialah bahagian biasa selepas peti besi.
let maya = null; // semasa bergerak antara hentian, halaman tidak discroll setiap frame: kedudukan maya sahaja yang berubah
let anim = 0, kini = 0, tahan = false, alat = '', masaRoda = 0, besarRoda = 0, sentuh = null, tunda = 0, luar = -999, seret = 0;
const kekal = y => scrollTo({ top: y, behavior: 'instant' }), diMana = () => scrollY >= N * h - 2 ? N : Math.round(scrollY / h);
function pergi(i) {
  i = had(i, 0, N); const dari = maya ?? scrollY, ke = i * h; kini = i; cancelAnimationFrame(anim); anim = 0; maya = null;
  if (tenang || Math.abs(ke - dari) < 2) return kekal(ke);
  const mula = performance.now(), lama = 950, dalam = Math.max(ke, dari) <= AKHIR * h + 1; if (dalam) { maya = dari; kekal(ke); }
  const langkah = now => { const t = had((now - mula) / lama, 0, 1); const y = dari + (kini * h - dari) * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2); if (dalam) maya = t < 1 ? y : null; else kekal(y); anim = t < 1 ? requestAnimationFrame(langkah) : 0; if (!anim) luar = performance.now(); };
  anim = requestAnimationFrame(langkah);
}
const milik = arah => anim || diMana() < N || (arah < 0 && scrollY <= N * h + 2);
addEventListener('wheel', e => {
  if (e.ctrlKey || !e.deltaY) return; alat = 'roda';
  const now = e.timeStamp, besar = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), rehat = now - masaRoda > 200, kuat = besar > besarRoda * 1.6 + 12; masaRoda = now; besarRoda = besar;
  if (rehat) tahan = false;
  if (tahan || milik(Math.sign(e.deltaY))) e.preventDefault(); else return;
  if (anim || (tahan && !kuat)) return; // ekor momentum trackpad tidak dikira sebagai gerakan baru
  tahan = true; pergi(diMana() + Math.sign(e.deltaY));
}, { passive: false });
// dail boleh dipusing terus: leret ke kiri = nombor seterusnya
const atasDail = t => !!t.closest?.('#dail') && diMana() > 0 && diMana() < AKHIR, lepas = dx => { seret = 0; if (Math.abs(dx) > 36) pergi(diMana() - Math.sign(dx)); };
addEventListener('touchstart', e => { alat = 'jari'; const t = e.touches[0]; sentuh = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, mod: '', dail: atasDail(e.target), dx: 0 } : null; suluhKe(t.clientX, t.clientY); }, { passive: true });
addEventListener('touchmove', e => {
  if (!sentuh || e.touches.length > 1) return; const t = e.touches[0], d = sentuh.y - t.clientY; sentuh.dx = t.clientX - sentuh.x; suluhKe(t.clientX, t.clientY);
  if (!sentuh.mod && Math.hypot(d, sentuh.dx) > 3) sentuh.mod = sentuh.dail && Math.abs(sentuh.dx) > Math.abs(d) ? 'dail' : milik(Math.sign(d)) && !(diMana() === 0 && d < 0 && !anim) ? 'langkah' : 'biasa';
  if (!sentuh.mod || sentuh.mod === 'biasa') return; if (e.cancelable) e.preventDefault();
  if (sentuh.mod === 'dail') { if (!anim) seret = sentuh.dx / u * 22; return; }
  if (!sentuh.siap && !anim && Math.abs(d) > 18) { sentuh.siap = true; pergi(diMana() + Math.sign(d)); }
}, { passive: false });
for (const n of ['touchend', 'touchcancel']) addEventListener(n, () => { if (sentuh?.mod === 'dail') lepas(n === 'touchend' ? sentuh.dx : 0); sentuh = null; });
let tarik = null;
dail.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && atasDail(e.target)) { tarik = { x: e.clientX }; dail.setPointerCapture(e.pointerId); } });
dail.addEventListener('pointermove', e => { if (tarik && !anim) seret = (e.clientX - tarik.x) / u * 22; });
for (const n of ['pointerup', 'pointercancel']) dail.addEventListener(n, e => { if (tarik) { lepas(n === 'pointerup' ? e.clientX - tarik.x : 0); tarik = null; } });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const lagi = e.target.closest?.('a,button,summary'), arah = { ArrowDown: 1, ArrowRight: diMana() < N ? 1 : 0, PageDown: 1, ArrowUp: -1, ArrowLeft: diMana() < N ? -1 : 0, PageUp: -1, ' ': lagi ? 0 : e.shiftKey ? -1 : 1 }[e.key]; alat = 'kekunci';
  if (e.key === 'Home') { e.preventDefault(); return pergi(0); }
  if (arah && milik(arah)) { e.preventDefault(); if (!anim && !e.repeat) pergi(diMana() + arah); }
});
addEventListener('mousedown', () => { alat = 'tetikus'; });
document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); pergi(0); }));
addEventListener('scroll', () => {
  if (anim) return;
  if (kini === N && scrollY < N * h - 2 && (alat === 'jari' || alat === 'roda')) return kekal(N * h); // momentum dari bawah berhenti di sempadan
  if (kini < N && alat !== 'tetikus') { const beza = scrollY - kini * h; if (Math.abs(beza) < 2) return; const now = performance.now(), ekor = now - luar < 250; luar = now; if (Math.abs(beza) < h * .9) return ekor ? kekal(kini * h) : pergi(kini + Math.sign(beza)); }
  clearTimeout(tunda); tunda = setTimeout(() => { if (anim) return; const i = diMana(); if (i < N && Math.abs(scrollY - i * h) > 2) pergi(i); else kini = i; }, 160);
}, { passive: true });

// ---- music and sound: play on load; if blocked, start on the first user gesture of any kind
const lagu = new Audio('lagu.mp3'); lagu.loop = true; lagu.volume = .35; lagu.preload = 'none';
let mahu = true; try { mahu = localStorage.lagu !== 'tutup'; } catch { /* tiada storan */ }
let ac = null; const sampel = {};
function bukaBunyi() { if (ac) return; try { ac = new AudioContext(); } catch { return; } for (const n of ['klik', 'pintu']) fetch(`bunyi/${n}.mp3`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { sampel[n] = b; }).catch(() => {}); }
const GESTUR = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'wheel'];
const bunyi = (n, v, r = 1) => { if (!mahu || !ac || ac.state !== 'running' || !sampel[n]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = sampel[n]; s.playbackRate.value = r; g.gain.value = v; s.connect(g).connect(ac.destination); s.start(); };
lagu.onplay = lagu.onpause = () => { $('lagu').setAttribute('aria-pressed', !lagu.paused); };
const pasang = () => { if (mahu && lagu.paused && !document.hidden) lagu.play().then(henti).catch(() => {}); };
const cuba = e => { if (e.target.closest?.('#lagu')) return; if (mahu) { bukaBunyi(); ac?.resume(); } pasang(); }, henti = () => GESTUR.forEach(n => removeEventListener(n, cuba));
if (mahu) { pasang(); for (const n of GESTUR) addEventListener(n, cuba, { passive: true }); }
$('lagu').onclick = () => { mahu = lagu.paused; henti(); try { localStorage.lagu = mahu ? 'buka' : 'tutup'; } catch { /* tiada storan */ } if (mahu) { bukaBunyi(); ac?.resume(); pasang(); } else lagu.pause(); };
let sedang = false; document.addEventListener('visibilitychange', () => { if (document.hidden) { sedang = !lagu.paused; lagu.pause(); klip.pause(); } else if (sedang) pasang(); });

// ---- pintu akhir: video dimain sekali, kemudian gambar tajam mengambil alih
const pintu = $('pintuvid'); let pintuBuka = false, pintuJam = 0; const terbuka = () => { clearTimeout(pintuJam); if (pintuBuka) $('pintu').classList.add('siap'); };
pintu.addEventListener('ended', terbuka);
function bukaPintu(ya) {
  if (ya === pintuBuka) return; pintuBuka = ya; clearTimeout(pintuJam);
  if (!ya) { $('pintu').classList.remove('siap'); pintu.pause(); return; }
  if (tenang) return terbuka(); try { pintu.currentTime = 0; } catch { /* belum dimuat */ } pintu.play().then(() => bunyi('pintu', .55)).catch(terbuka); pintuJam = setTimeout(terbuka, 4200);
}

// ---- lampu suluh ikut jari atau tetikus; merayau sendiri bila dibiarkan
const sl = { x: .5, y: .4, tx: .5, ty: .4, t: -9e9 };
// gradien licin, jadi cukup kanvas kecil yang diregang: satu tekstur kecil, bukan lapisan sebesar beberapa skrin
function saizSuluh(lebar) {
  const c = $('suluh'), a = c.width = 128, b = c.height = Math.round(128 * h / w), x = c.getContext('2d'), R = Math.hypot(a, b) / 2, g = x.createRadialGradient(0, 0, 0, 0, 0, R * Math.SQRT2), [p, q, r] = lebar ? [.08, .16, .31] : [.07, .14, .28];
  g.addColorStop(p, '#03080a00'); g.addColorStop(q, '#03080a20'); g.addColorStop(r, lebar ? '#03080a58' : '#03080a68'); x.translate(a / 2, b / 2); x.scale(a / 2 / R * Math.SQRT2, b / 2 / R * Math.SQRT2); x.fillStyle = g; x.fillRect(-R, -R, 2 * R, 2 * R);
}
function suluhKe(x, y) { sl.tx = x / w; sl.ty = y / h; sl.t = performance.now(); }
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') suluhKe(e.clientX, e.clientY); });

const daun = petak.querySelectorAll('.daun'); let bukaDulu = -1;
let A = 0, vA = 0, tik = 0, adaIsi = 0, lama = 0, nyala = 1, tiba = 0;
function lukis(now) {
  requestAnimationFrame(lukis); const dt = Math.min(.05, (now - lama) / 1000 || .016); lama = now;
  if (maya === null && scrollY > N * h + 4) { if (!klip.paused) klip.pause(); return; }
  const p = had((maya ?? scrollY) / h, 0, AKHIR), dekat = Math.round(p), jauh = Math.abs(p - dekat);
  // teks
  if (jauh < .16) { tunjuk(dekat); papan.classList.remove('tutup'); } else papan.classList.add('tutup');
  $('cara').classList.toggle('tutup', p > .1);
  // babak
  const masuk = licin((p - .22) / .5), keluar = licin((p - AKHIR + .82) / .5), peti = $('peti').style, foto = $('babak0').style;
  foto.visibility = masuk >= 1 ? 'hidden' : 'visible'; foto.opacity = 1 - licin((p - .30) / .38); if (p < 1) foto.transform = `scale(${1 + 1.5 * licin(p / .8)})`;
  peti.visibility = masuk > 0 && keluar < 1 ? 'visible' : 'hidden'; peti.opacity = masuk * (1 - keluar); peti.transform = `scale(${.84 + .16 * masuk + .55 * keluar})`;
  const pt = $('pintu').style; pt.visibility = keluar > 0 ? 'visible' : 'hidden'; pt.opacity = keluar; if (p > AKHIR - 1.2 && pintu.preload === 'none') { pintu.preload = 'auto'; pintu.load(); } bukaPintu(p > AKHIR - .03);
  // dail: pegas supaya logamnya terasa berat dan terlajak sedikit
  const mau = 396 * had(p, 0, AKHIR - 1) + (tenang ? 0 : seret * -1);
  if (tenang) A = mau; else { const n = 3, d = dt / n; for (let i = 0; i < n; i++) { vA += ((mau - A) * 420 - vA * 30) * d; A += vA * d; } if (Math.abs(mau - A) > 220) { A = mau; vA = 0; } }
  if (masuk > 0 && keluar < 1) {
    lukisRoda(Math.floor(((A % 6) + 6) % 6 / .5) % 12, A);
    const petikan = Math.floor(A / 36); if (petikan !== tik) { tik = petikan; bunyi('klik', .10, 1.25); }
  }
  // tutup besi terbuka hanya bila dail berhenti pada nombor
  const f = p < 1 ? 1 - p : p > AKHIR - 1 ? 0 : jauh, buka = licin((.20 - f) / .17), n = had(dekat, 1, AKHIR - 1); if (n !== adaIsi) { adaIsi = n; isi.forEach((d, i) => { if (d) d.classList.toggle('ada', i === n); }); muat(isi[n]); if (isi[n + 1]) muat(isi[n + 1]); }
  if (buka !== bukaDulu) { bukaDulu = buka; daun[0].style.transform = `translateX(${-101 * buka}%)`; daun[1].style.transform = `translateX(${101 * buka}%)`; } if (buka > .98 && tiba !== n) { tiba = n; bunyi('klik', .5, .8); } else if (buka < .5) tiba = 0;
  const main = n === 2 && buka > .3 && keluar < .5; if (Math.abs(p - 2) < 1.3 && !klip.src) { klip.src = klip.dataset.video; } if (main && klip.paused && !tenang && !document.hidden) klip.play().catch(() => {}); else if (!main && !klip.paused) klip.pause();
  // cahaya
  if (!tenang) {
    if (now - sl.t > 2600) { sl.tx = .5 + Math.sin(now / 2300) * .30; sl.ty = .42 + Math.sin(now / 1700 + 1) * .17; }
    const k = 1 - Math.exp(-dt * 5); sl.x += (sl.tx - sl.x) * k; sl.y += (sl.ty - sl.y) * k;
    $('suluh').style.transform = `translate3d(${(sl.x - .5) * w}px,${(sl.y - .5) * h}px,0)`;
    if (Math.random() < dt * 1.3) nyala = .55 + Math.random() * .2; nyala += (1 - nyala) * Math.min(1, dt * 9); if (p < 1 && lekat.classList.contains('lebar')) $('foto').style.setProperty('--nyala', nyala);
  }
}
new ResizeObserver(() => { const i = kini; saiz(); if (i < N && !anim) kekal(i * h); }).observe(lekat);
saiz(); kini = diMana(); tunjuk(Math.min(kini, AKHIR)); requestAnimationFrame(lukis);
