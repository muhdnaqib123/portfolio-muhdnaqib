// Pekan 3D: scroll halaman memandu kereta keliling jalan bulat; setiap hentian ialah satu projek.
// Di pekan hanya ada tajuk, satu ayat dan pautan (TEKS). Butiran penuh ada dalam index.html, selepas hentian terakhir.
import * as T from './lib/three.module.min.js';

const $ = id => document.getElementById(id), root = document.documentElement;
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HENTIAN = [['danial', 'Danial'], ['kemudi', 'Kemudi'], ['video', 'Video animasi'], ['bot', 'Bot Telegram'], ['portal', 'Portal API'],
  ['autopost', 'Autoposting'], ['elevenlabs', 'ElevenLabs'], ['gayafoto', 'GayaFoto'], ['booth', 'Photobooth'], ['vps', 'Bilik server'], ['makmal', 'Makmal'], ['tempah', 'Tempah bot']];
const TEKS = {
  danial: ['Saya Danial. Saya bina bot, app dan video.', '52 pelanggan, 116 order berbayar dan 19 model AI setakat ini.'],
  kemudi: ['Kemudi: Android Auto tanpa dongle', 'App yang hantar Android Auto ke skrin kereta CarbitLink, guna kabel USB sahaja.', ['Buka laman Kemudi', 'https://kemudi.muhdnaqib.my.id'], ['Tengok code', 'https://github.com/muhdnaqib123/kemudi-public']],
  video: ['Video animasi yang dibuat dengan code', 'Kisah benar yang pelik, dalam Bahasa Melayu dan Inggeris.', ['Tengok semua video', '#s-video']],
  bot: ['Empat bot yang tengah jalan sekarang', 'Semuanya bot Telegram sebenar yang awak boleh cuba.', ['Pilih bot', '#bot']],
  portal: ['Portal API: satu key, 19 model AI', 'Bayar DuitNow QR atau FPX, dan key terus aktif dalam beberapa saat.', ['Buka portal', 'https://portal.muhdnaqib.my.id']],
  autopost: ['Autoposting: siap sekali, terbit sendiri', 'YouTube, TikTok, Facebook, Instagram dan Threads, ikut jadual.', ['Tengok @postmudahbot', 'https://www.threads.com/@postmudahbot']],
  elevenlabs: ['Contributor suara di ElevenLabs', 'Lagu yang awak dengar sekarang pun dijana di situ.', ['Dengar suara saya', 'https://elevenlabs.io/voices/bmdBbywcyMlPRH2Q71jD']],
  gayafoto: ['GayaFoto: edit banyak gambar sekali gus', 'Pilih satu gaya, semua gambar ikut. Siap dalam browser.', ['Cuba percuma', 'https://muhdnaqib123.github.io/gayafoto/']],
  booth: ['Photobooth: tiga snap jadi satu Polaroid', 'Dua orang boleh tekan shutter serentak dari tempat berbeza.', ['Buka booth', 'https://booth.binadigital.my']],
  vps: ['Bilik server: semua atas satu VPS', 'Bot, portal, app dan backup. Dari kod sampai bil, saya urus sendiri.', ['Tengok susunannya', '#s-vps']],
  makmal: ['Makmal: benda yang saya cuba-cuba', 'Enjin catur 4 KB, automasi borang dan kawalan telefon jarak jauh.', ['Tengok eksperimen', '#s-makmal']],
  tempah: ['Satu bot Telegram untuk awak, RM59', 'Cerita apa yang awak nak, saya bina sampai jalan.', ['Tempah di Telegram', 'https://t.me/kingsman1299'], ['Tengok pakej', '#s-tempah']],
};
const N = HENTIAN.length, JALAN = 41, TAPAK = 57, sudut = i => i / N * Math.PI * 2;
const W = { oren: '#ff8d1a', tanah: '#ffae52', merah: '#d92a1c', ink: '#191310', biru: '#1d4ed8', putih: '#ffffff', kuning: '#ffe04a', jalan: '#3a2c26' };

let gl;
try { gl = new T.WebGLRenderer({ canvas: $('pekan'), antialias: true, powerPreference: 'high-performance' }); } catch { gl = null; }
if (gl) mula();

async function mula() {
  await Promise.race([Promise.all(['850 60px Archivo', '700 40px Archivo'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  gl.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(); scene.background = new T.Color('#ff9a3d'); scene.fog = new T.Fog('#ff9a3d', 62, 135);
  const cam = new T.PerspectiveCamera(42, 1, .5, 220);
  scene.add(new T.HemisphereLight('#fff1dc', '#c9641a', 2.1));
  const sun = new T.DirectionalLight('#fff3da', 2.5); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 30, bottom: -30, near: 1, far: 110 }); scene.add(sun, sun.target);

  // ---- alat
  const mats = {}, M = c => mats[c] ??= new T.MeshLambertMaterial({ color: c });
  const add = (p, g, m, x = 0, y = 0, z = 0, sh = true) => { const o = new T.Mesh(g, typeof m === 'string' ? M(m) : m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; };
  const box = (p, w, h, d, m, x, y, z) => add(p, new T.BoxGeometry(w, h, d), m, x, y + h / 2, z);
  const cyl = (p, a, b, h, m, x, y, z, s = 20) => add(p, new T.CylinderGeometry(a, b, h, s), m, x, y + h / 2, z);
  const bulat = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const papan = (p, w, h, d, r, m, x, y, z) => add(p, new T.ExtrudeGeometry(bulat(w, h, r), { depth: d, bevelEnabled: false, curveSegments: 8 }), m, x, y + h / 2, z);
  const kanvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return { t, g, w, h, lukis: k => { f(g, w, h, k); t.needsUpdate = true; } }; };
  const skrin = (p, w, h, t, x, y, z) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false, fog: false })); o.position.set(x, y + h / 2, z); p.add(o); return o; };
  const muat = u => { const t = new T.TextureLoader().load(u); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const tulis = (g, s, x, y, px, c, a = 'center', w = 850) => { g.font = `${w} ${px}px Archivo, system-ui, sans-serif`; g.fillStyle = c; g.textAlign = a; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const gerak = []; // fungsi animasi (t, dt)

  // ---- tanah dan jalan
  const rata = (a, b, c, y) => { const o = add(scene, new T.RingGeometry(a, b, 128), c, 0, y, 0, false); o.rotation.x = -Math.PI / 2; return o; };
  const tanah = add(scene, new T.CircleGeometry(190, 64), W.tanah, 0, 0, 0, false); tanah.rotation.x = -Math.PI / 2;
  rata(JALAN - 6.4, JALAN + 6.4, '#ffe3bd', .02); rata(JALAN - 5, JALAN + 5, W.jalan, .04);
  const garis = new T.InstancedMesh(new T.BoxGeometry(.28, .02, 1.7), M(W.putih), 72), d0 = new T.Object3D();
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; d0.position.set(Math.cos(a) * JALAN, .06, Math.sin(a) * JALAN); d0.rotation.y = -a; d0.updateMatrix(); garis.setMatrixAt(i, d0.matrix); } scene.add(garis);
  const tasik = add(scene, new T.CircleGeometry(19, 48), '#3a86e8', 0, .05, 0, false); tasik.rotation.x = -Math.PI / 2; rata(19, 20.2, '#ffe3bd', .05);

  // bukit, pokok dan rumah kedai di belakang
  let benih = 7; const rnd = () => (benih = benih * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2 + rnd() * .1, r = 104 + rnd() * 22, s = 13 + rnd() * 15; const b = add(scene, new T.SphereGeometry(s, 20, 12), i % 2 ? '#e8641c' : '#d9501a', Math.cos(a) * r, -s * .35, Math.sin(a) * r, false); b.scale.y = .8 + rnd() * .5; }
  const pokok = [];
  for (let i = 0; i < 120; i++) { const a = rnd() * Math.PI * 2, r = i < 22 ? 23 + rnd() * 6 : 68 + rnd() * 24; pokok.push([a, r, .7 + rnd() * .7]); }
  const batang = new T.InstancedMesh(new T.CylinderGeometry(.18, .26, 2, 7), M('#7a3b16'), 120), daun = new T.InstancedMesh(new T.IcosahedronGeometry(1.5, 1), M('#2f7d43'), 120); daun.castShadow = true;
  pokok.forEach(([a, r, s], i) => { const rendah = r < 30 ? .55 : 1; d0.rotation.set(0, a * 9, 0); d0.scale.setScalar(s * rendah); d0.position.set(Math.cos(a) * r, s * rendah, Math.sin(a) * r); d0.updateMatrix(); batang.setMatrixAt(i, d0.matrix); d0.position.y = 2.9 * s * rendah; d0.updateMatrix(); daun.setMatrixAt(i, d0.matrix); }); d0.scale.setScalar(1); scene.add(batang, daun);
  const tapak = (a, r) => { const g = new T.Group(); g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); scene.add(g); return g; };
  const cat = [W.putih, W.kuning, W.merah, '#ffd2a1', W.biru];
  for (let i = 0; i < N; i++) { const g = tapak(sudut(i) + Math.PI / N, 65); for (let k = -1; k < 2; k++) { const h = 4.5 + rnd() * 4, x = k * 4.4; box(g, 4.2, h, 5, cat[(i + k + 6) % 5], x, 0, 0); box(g, 4.4, .5, 5.4, W.ink, x, h, 0); for (let y = 2.8; y < h - 1; y += 2) for (const dx of [-1, 1]) box(g, 1, 1.1, .1, '#5b3a29', x + dx, y, 2.52); box(g, 3, 1.8, .1, '#5b3a29', x, 0, 2.52); } }

  // ---- hentian
  const pilih = []; const S = HENTIAN.map(([id, nama], i) => {
    const g = tapak(sudut(i), TAPAK); g.userData.i = i; pilih.push(g);
    box(g, 17, .3, 11, '#ffe3bd', 0, 0, 0);
    const t = kanvas(1024, 170, (c, w, h) => { rr(c, 0, 0, w, h, 34, W.ink); tulis(c, nama, w / 2, h / 2 + 6, 104, '#fff'); }).t;
    const p = skrin(g, 8, 1.33, t, 0, .95, 5.3); p.material.transparent = true;
    for (const x of [-3.2, 3.2]) box(g, .22, 1.1, .22, W.ink, x, 0, 5.2);
    return g;
  });
  const [gD, gK, gV, gB, gP, gA, gE, gG, gF, gR, gM, gT] = S;

  // Danial: papan iklan dengan gambar sebenar
  for (const x of [-3, 3]) box(gD, .5, 4, .5, W.ink, x, 0, -1.2);
  papan(gD, 9.6, 10.5, .5, .5, W.merah, 0, 3, -.8); skrin(gD, 8.8, 9.68, muat('danial.jpg'), 0, 3.4, -.27);

  // Kemudi: skrin kereta gergasi dengan tangkapan skrin sebenar
  papan(gK, 14.6, 9, 1.2, 1, '#2b2523', 0, 1.6, -1.4); skrin(gK, 13.2, 7.73, muat('img/kemudi.jpg'), 0, 2.2, -.17); box(gK, 6, 1.8, 2, W.ink, 0, 0, -1);
  const jarum = new T.Group(); jarum.position.set(5.6, 11.6, -.8); gK.add(jarum); const js = new T.Shape(); [[0, 1.7], [1.25, -1.3], [0, -.6], [-1.25, -1.3]].forEach((q, i) => js[i ? 'lineTo' : 'moveTo'](...q)); add(jarum, new T.ExtrudeGeometry(js, { depth: .5, bevelSize: .1, bevelThickness: .1, bevelSegments: 2 }), W.putih, 0, 0, -.25); gerak.push(t => { jarum.rotation.y = t; jarum.position.y = 11.6 + Math.sin(t * 1.7) * .25; });

  // Video: panggung pandu masuk
  const tv = ['babi', 'menari', 'molases', 'karansebes', 'emu', 'ulser'].map(n => muat(`img/video-${n}.jpg`));
  papan(gV, 15.6, 9.2, .6, .35, W.ink, 0, 2.4, -1.4); const layar = skrin(gV, 14.8, 8.33, tv[0], 0, 2.83, -.75); for (const x of [-5.5, 5.5]) box(gV, .8, 2.6, .8, W.merah, x, 0, -1.2);
  let vi = 0; gerak.push(t => { const n = Math.floor(t / 2.6) % 6; if (n !== vi) { vi = n; layar.material.map = tv[n]; } });

  // Bot: tiga telefon, mesej keluar satu-satu
  [['Shopee UGC Bot', ['Tampal link produk', 'Tulis skrip...', 'Siap. Ini video awak.']], ['JagaMakan', ['Hantar gambar makan', 'Dah direkod.', 'Streak 7 hari!']], ['Post Mudah', ['Post esok 9 pagi', 'Dah masuk jadual.', 'Dah naik!']], ['BotSakti', ['Kucing naik motor', 'Menjana gambar...', 'Siap. Pilih satu.']]].forEach(([nama, pesan], i) => {
    const k = kanvas(440, 800, (c, w, h, n = 3) => { c.fillStyle = '#ffe6c7'; c.fillRect(0, 0, w, h); c.fillStyle = W.biru; c.fillRect(0, 0, w, 110); tulis(c, nama, 28, 60, 40, '#fff', 'left'); pesan.slice(0, n).forEach((s, j) => { c.font = '700 31px Archivo'; const q = Math.min(c.measureText(s).width + 44, 400), y = 160 + j * 116, x = j ? 22 : w - q - 22; rr(c, x, y, q, 84, 26, j ? '#fff' : W.ink); tulis(c, s, x + 22, y + 44, 31, j ? W.ink : '#fff', 'left', 700); }); rr(c, 22, h - 96, w - 44, 70, 35, '#fff'); });
    const p = new T.Group(); p.position.set((i - 1.5) * 4.7, 0, i % 3 ? .2 : -1); p.rotation.y = (1.5 - i) * .11; p.scale.setScalar(.9); gB.add(p);
    papan(p, 4.9, 9, .5, .6, W.ink, 0, .8, -.3); skrin(p, 4.4, 8, k.t, 0, 1.3, .22); box(p, 3, .9, 1.6, W.merah, 0, 0, 0);
    let n = 3; gerak.push((t, d, s) => { const q = s === 3 ? 1 + Math.floor((t + i * .5) / 1.1) % 5 : 3; if (q !== n) k.lukis(n = q); p.position.y = Math.sin(t * 1.4 + i) * .12 + .12; });
  });

  // Portal: menara model berpusing dan kunci
  const model = ['GPT', 'DeepSeek', 'GLM', 'Qwen', 'Kimi', 'MiniMax'];
  model.forEach((m, i) => { const w = [W.biru, W.kuning, W.putih][i % 3], t = kanvas(512, 128, (c, a, b) => { c.fillStyle = w; c.fillRect(0, 0, a, b); tulis(c, m, a / 2, b / 2 + 4, 74, i % 3 ? W.ink : '#fff'); }).t, mm = new T.MeshLambertMaterial({ map: t }); const b = add(gP, new T.BoxGeometry(6.4, 1.6, 6.4), [mm, mm, M(w), M(w), mm, mm], -2, 2.7 + i * 1.7, -1.5); gerak.push(t => b.rotation.y = Math.sin(t * .5 + i * .7) * .5); });
  box(gP, 7, 1.6, 7, W.ink, -2, .3, -1.5);
  const kunci = new T.Group(); kunci.position.set(5.2, 5.2, .5); gP.add(kunci);
  add(kunci, new T.TorusGeometry(1.4, .45, 12, 32), W.kuning, 0, 1.6, 0); box(kunci, .7, 4.4, .7, W.kuning, 0, -4, 0); box(kunci, 1.5, .6, .7, W.kuning, .9, -3.6, 0); box(kunci, 1.1, .6, .7, W.kuning, .7, -2.5, 0); gerak.push(t => { kunci.rotation.y = t * .9; kunci.position.y = 5.2 + Math.sin(t * 1.6) * .3; });

  // Autopost: menara pemancar, post terbang keluar
  for (const [x, z] of [[-1.8, -2.8], [1.8, -2.8], [0, .2]]) { const b = cyl(gA, .13, .22, 11.4, W.merah, x * .5, .2, -1.8 + (z + 1.8) * .5, 8); b.rotation.set(-(z + 1.8) * .085, 0, x * .085); }
  for (let y = 1.8; y < 10; y += 2) { const k = 1.7 * (1 - y / 13); add(gA, new T.TorusGeometry(k, .11, 6, 3), W.putih, 0, y, -1.8).rotation.x = Math.PI / 2; }
  add(gA, new T.SphereGeometry(.65, 16, 12), W.kuning, 0, 11.9, -1.8);
  const cincin = [0, 1, 2].map(i => { const o = new T.Mesh(new T.TorusGeometry(1, .09, 8, 48), new T.MeshBasicMaterial({ color: '#fff', transparent: true })); o.position.set(0, 11.9, -1.8); gA.add(o); return o; });
  gerak.push(t => cincin.forEach((o, i) => { const u = (t * .45 + i / 3) % 1; o.scale.setScalar(.8 + u * 5); o.material.opacity = 1 - u; }));
  [['YouTube', W.merah], ['Facebook', W.biru], ['TikTok', W.ink], ['Threads', '#7a3b16']].forEach(([n, c], i) => { const t = kanvas(400, 130, (g, w, h) => { rr(g, 0, 0, w, h, 34, c); tulis(g, n, w / 2, h / 2 + 4, 66, '#fff'); }).t, o = skrin(gA, 4.2, 1.36, t, 0, 0, 0); o.material.transparent = true; gerak.push(t => { const a = t * .55 + i * Math.PI / 2; o.position.set(Math.cos(a) * 5.6, 5 + (i % 2) * 2.1 + Math.sin(t + i) * .3, -1 + Math.sin(a) * 2.6); }); });

  // ElevenLabs: mikrofon dan bar bunyi
  cyl(gE, 1.9, 2.2, .5, W.ink, 0, .3, -.6, 32); cyl(gE, .28, .28, 3.4, W.ink, 0, .6, -.6);
  const mik = new T.Group(); mik.position.set(0, 4, -.6); gE.add(mik); cyl(mik, 1.55, 1.1, 3.4, W.ink, 0, 0, 0, 28); cyl(mik, 1.75, 1.75, .5, W.oren, 0, 3.4, 0, 28); add(mik, new T.CapsuleGeometry(1.7, 1.3, 8, 28), '#d9d3cf', 0, 5.2, 0); for (let y = 4.3; y < 6.6; y += .55) add(mik, new T.TorusGeometry(1.71, .07, 6, 36), '#8b817b', 0, y, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) { const x = (i < 6 ? -7.8 + i : i - 3.2), o = box(gE, .68, 1, .68, i % 3 ? W.putih : W.merah, x, .3, -1); o.geometry.translate(0, .5, 0); o.position.y = .3; gerak.push(t => o.scale.y = 1.2 + Math.abs(Math.sin(t * 2.3 + i * 1.1) + Math.sin(t * 3.7 + i * .6)) * 2.6); }

  // GayaFoto: kamera gergasi, denyar, gambar preset
  papan(gG, 11, 6.8, 3, .8, W.ink, 0, .3, -3); box(gG, 4, 1.3, 2.6, W.ink, 0, 7, -1.6); box(gG, 1.6, .7, 1.4, W.merah, -3.8, 7.05, -1.6);
  const lensa = new T.Group(); lensa.position.set(0, 3.7, .4); lensa.rotation.x = Math.PI / 2; gG.add(lensa); cyl(lensa, 2.7, 2.7, 1.4, '#3a302b', 0, -.7, 0, 40); cyl(lensa, 2.35, 2.35, .3, W.oren, 0, .6, 0, 40); cyl(lensa, 2, 2, .3, '#274b8f', 0, .75, 0, 40); add(lensa, new T.SphereGeometry(.45, 12, 10), '#cfe0fb', -.7, 1, -.8, false);
  const kilat = box(gG, 2.6, 1, .2, new T.MeshBasicMaterial({ color: '#fff' }), 0, 7.15, -.25); gerak.push(t => { const u = t % 3; kilat.material.color.setScalar(u < .16 ? 1 : .55); kilat.scale.set(u < .16 ? 1.25 : 1, u < .16 ? 1.4 : 1, 1); });
  const foto = muat('img/gaya-kad.jpg'); ['#ffffff', '#ffcf8a', '#9fc4ff'].forEach((c, i) => { const k = new T.Group(); k.position.set([-6.6, 6.6, 7.4][i], [1, 1, 4.6][i], [1.6, 1.6, -.5][i]); k.rotation.z = [.12, -.1, .08][i]; gG.add(k); box(k, 3.3, 3, .12, W.putih, 0, -1.2, 0); const s = skrin(k, 2.9, 2.2, foto, 0, -.6, .08); s.material.color.set(c); });

  // Photobooth: pondok, tirai dan strip Polaroid keluar
  box(gF, 8, 9, 5.4, W.merah, -1.8, .3, -2.4); box(gF, 8.4, .6, 5.8, W.putih, -1.8, 9.3, -2.4); box(gF, 3.4, 6.2, .2, W.ink, -3.6, .3, .35);
  const lipat = new T.InstancedMesh(new T.CylinderGeometry(.26, .26, 4.4, 10), M(W.kuning), 7); for (let i = 0; i < 7; i++) { d0.rotation.set(0, 0, 0); d0.position.set(-5.05 + i * .48, 4.2, .55); d0.updateMatrix(); lipat.setMatrixAt(i, d0.matrix); } lipat.castShadow = true; gF.add(lipat);
  const lampu = kanvas(640, 130, (c, w, h) => { c.fillStyle = W.ink; c.fillRect(0, 0, w, h); tulis(c, 'PHOTOBOOTH', w / 2, h / 2 + 4, 82, W.kuning); }).t; skrin(gF, 7, 1.42, lampu, -1.8, 7.3, .33);
  add(gF, new T.CylinderGeometry(.95, .95, .3, 28), W.ink, .6, 5, .4).rotation.x = Math.PI / 2; add(gF, new T.SphereGeometry(.62, 18, 12), '#cfe0fb', .6, 5, .42);
  const muka = kanvas(300, 880, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); ['#ffcf8a', '#9fc4ff', '#ffb3a7'].forEach((q, i) => { const y = 24 + i * 266, cx = w / 2, cy = y + 124; c.fillStyle = q; c.fillRect(24, y, w - 48, 246); c.fillStyle = '#fff'; c.strokeStyle = W.ink; c.lineWidth = 9; c.beginPath(); c.arc(cx, cy, 74, 0, 7); c.fill(); c.stroke(); c.fillStyle = W.ink; for (const x of [-26, 26]) { c.beginPath(); c.arc(cx + x, cy - 14, 9, 0, 7); c.fill(); } c.beginPath(); if (i === 1) c.arc(cx, cy + 30, 16, 0, 7); else c.arc(cx, cy + 10, 34, .2, Math.PI - .2); c.stroke(); }); }).t;
  const strip = new T.Group(); strip.position.set(4.9, 1, .6); strip.rotation.y = -.16; gF.add(strip); box(strip, 2.9, 8.2, .16, W.ink, 0, 0, -.1); skrin(strip, 2.7, 7.92, muka, 0, .14, .02); gerak.push(t => { strip.rotation.z = Math.sin(t * 1.3) * .035; });

  // Bilik server: tiga rak dengan lampu berkelip
  const led = []; for (let r = 0; r < 3; r++) { const x = (r - 1) * 4.6, tg = [8.6, 10.2, 7.6][r]; box(gR, 4, tg, 3.4, W.ink, x, .3, -1.8); for (let y = 1; y < tg - .9; y += 1.25) { box(gR, 3.5, .95, .2, r === 1 ? W.biru : '#4a3b34', x, y, -.1); box(gR, 1.4, .16, .1, '#cfe0fb', x + .8, y + .4, .03); for (let k = 0; k < 3; k++) led.push([x - 1.4 + k * .4, y + .47, .06]); } }
  const lp = new T.InstancedMesh(new T.BoxGeometry(.22, .22, .1), new T.MeshBasicMaterial(), led.length), wn = ['#ffe04a', '#ff6a3d', '#ffffff', '#33241d'].map(c => new T.Color(c)); led.forEach((q, i) => { d0.rotation.set(0, 0, 0); d0.position.set(...q); d0.updateMatrix(); lp.setMatrixAt(i, d0.matrix); lp.setColorAt(i, wn[i % 4]); }); gR.add(lp);
  let lt = 0; gerak.push((t, dt, i) => { if (HENTIAN[i][0] === 'vps' && (lt += dt) > .16) { lt = 0; for (let k = 0; k < 9; k++) lp.setColorAt(Math.floor(Math.random() * led.length), wn[Math.floor(Math.random() * 4)]); lp.instanceColor.needsUpdate = true; } });
  const awan = new T.Group(); awan.position.set(4.6, 11, -1.6); gR.add(awan); for (const [x, y, r] of [[-1.3, 0, .9], [0, .45, 1.3], [1.4, 0, 1]]) add(awan, new T.SphereGeometry(r, 18, 14), W.putih, x, y, 0); gerak.push(t => { awan.position.y = 11 + Math.sin(t * 1.2) * .35; });

  // Makmal: papan catur, kuda dan bidak
  for (let x = 0; x < 6; x++) for (let z = 0; z < 5; z++) box(gM, 2, .5, 2, (x + z) % 2 ? W.ink : W.putih, x * 2 - 5, .3, z * 2 - 4.6);
  const bidak = (x, z, c, k = 1) => { const b = new T.Group(); b.position.set(x, .8, z); b.scale.setScalar(k); gM.add(b); cyl(b, .8, .95, .5, c, 0, 0, 0); cyl(b, .32, .68, 1.7, c, 0, .5, 0); cyl(b, .6, .6, .18, c, 0, 2.1, 0); add(b, new T.SphereGeometry(.6, 18, 14), c, 0, 2.75, 0); return b; };
  bidak(-5, .4, W.merah); bidak(5, .4, W.merah); bidak(3, -1.6, W.merah); bidak(-3, -3.6, W.putih, 1.2); const lompat = bidak(1, .4, W.putih); gerak.push(t => { const u = t % 4; lompat.position.y = .8 + (u < 1 ? Math.sin(u * Math.PI) * 1.8 : 0); lompat.position.z = (Math.floor(t / 4) % 2 ? 1 : -1) * (u < 1 ? .5 - Math.cos(u * Math.PI) * .5 - .5 : .5) * 2 - .6; });
  const kd = new T.Shape(); [[-1.5, 0], [1.6, 0], [1.3, 1.4], [1.5, 3], [1, 4.6], [.2, 5.5], [-.1, 6.3], [-.5, 5.5], [-1.5, 4.7], [-2.5, 3.9], [-2.3, 3.1], [-1.5, 3.1], [-.6, 3.4], [-1.1, 2.2], [-1.4, 1]].forEach((q, i) => kd[i ? 'lineTo' : 'moveTo'](...q));
  const kuda = new T.Group(); kuda.position.set(-1, 1, -2.4); kuda.rotation.y = .35; gM.add(kuda); cyl(kuda, 1.9, 2.2, .9, W.biru, 0, -.2, .5, 28); add(kuda, new T.ExtrudeGeometry(kd, { depth: 1, bevelSize: .15, bevelThickness: .15, bevelSegments: 2 }), W.biru, 0, .8, 0);

  // Tempah: stesen minyak dengan papan harga
  for (const x of [-5, 2.4]) box(gT, .7, 6, .7, W.putih, x, 0, -1); box(gT, 11, 1.4, 7.4, W.merah, -1.3, 6, -1); box(gT, 11.1, .35, 7.5, W.putih, -1.3, 6.5, -1);
  for (const x of [-3.2, .6]) { box(gT, 1.7, 3.1, 1.2, W.biru, x, .3, -.6); box(gT, 1.2, .9, .1, '#dce9ff', x, 2.1, .02); cyl(gT, .1, .1, 1.6, W.ink, x + 1, 1.2, -.4, 8); }
  const harga = kanvas(400, 760, (c, w, h) => { rr(c, 0, 0, w, h, 40, W.ink); tulis(c, 'Bot', w / 2, 90, 80, '#fff'); tulis(c, 'RM149', w / 2, 210, 68, '#b9a99f'); c.strokeStyle = W.merah; c.lineWidth = 12; c.beginPath(); c.moveTo(78, 226); c.lineTo(322, 194); c.stroke(); rr(c, 24, 300, w - 48, 300, 28, W.kuning); tulis(c, 'RM', w / 2, 365, 76, W.ink); tulis(c, '59', w / 2, 490, 200, W.ink); tulis(c, 'harga promo', w / 2, 675, 52, '#fff', 'center', 700); }).t;
  box(gT, .7, 3, .7, W.ink, 6.8, 0, -.4); const hp = skrin(gT, 4.6, 8.74, harga, 6.8, 2, .15); hp.material.transparent = true; papan(gT, 4.6, 8.74, .4, .45, W.ink, 6.8, 2, -.3);

  // ---- kereta
  const kereta = new T.Group(), badan = new T.Group(); kereta.add(badan); scene.add(kereta);
  const sisi = (q, d, m, z) => { const s = new T.Shape(); q.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); return add(badan, new T.ExtrudeGeometry(s, { depth: d, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }), m, 0, 0, z); };
  sisi([[-2.2, .5], [2.2, .5], [2.25, 1.02], [1.1, 1.22], [-1.6, 1.24], [-2.25, 1.16]], 1.8, W.merah, -.9);
  sisi([[-1.65, 1.2], [1.1, 1.2], [.42, 1.92], [-1.12, 1.92]], 1.56, '#20303f', -.78); sisi([[-1.14, 1.88], [.44, 1.88], [.36, 2], [-1.06, 2]], 1.6, W.merah, -.8);
  for (const x of [-.32]) box(badan, .12, .72, 1.72, W.merah, x, 1.22, 0); box(badan, 4.62, .16, 1.96, W.ink, 0, .52, 0);
  for (const z of [-.68, .68]) { box(badan, .1, .22, .42, '#fff6cf', 2.26, .72, z); box(badan, .1, .22, .42, '#7d0f08', -2.27, .8, z); }
  const roda = []; for (const x of [-1.35, 1.4]) for (const z of [-.95, .95]) { const r = new T.Group(); r.position.set(x, .44, z); kereta.add(r); const w = cyl(r, .44, .44, .32, W.ink, 0, -.16, 0, 18), v = cyl(r, .22, .22, .34, '#e6ddd6', 0, -.17, 0, 10); void w; void v; const p = new T.Group(); p.position.copy(r.position); kereta.add(p); r.position.set(0, 0, 0); r.rotation.x = Math.PI / 2; p.add(r); roda.push(p); }

  // kon yang boleh dilanggar
  const kon = []; for (let i = 0; i < 24; i++) { const a = sudut(Math.floor(i / 3)) + Math.PI / N + (i % 3 - 1) * .05, r = JALAN + [0, -.9, .9][i % 3], g = new T.Group(); g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); cyl(g, .07, .42, 1.15, '#ff5a1f', 0, .08, 0, 12); cyl(g, .21, .29, .26, W.putih, 0, .48, 0, 12); box(g, 1, .1, 1, W.ink, 0, 0, 0); scene.add(g); kon.push({ g, v: null, s: new T.Vector3() }); }

  // ---- keadaan: a = sudut kereta sekarang, mau = sudut yang diminta oleh scroll
  const st = { x: JALAN, z: 0, h: Math.PI / 2, v: 0, a: 0, mau: 0, p: 0, di: -1, balik: 0, arah: 1 };
  const raya = $('jalanraya'), lekat = $('lekat'), papan2 = $('papan');
  const dekat = () => Math.max(0, Math.min(N - 1, Math.round(st.a / (Math.PI * 2) * N)));

  function tunjuk(i) {
    if (st.di === i) return; st.di = i;
    papan2.replaceChildren(...isi(i));
  }
  function isi(i) {
    const [tajuk, ayat, ...pautan] = TEKS[HENTIAN[i][0]], a = document.createElement(i ? 'h2' : 'h1'), b = document.createElement('p'), c = document.createElement('div');
    a.textContent = tajuk; b.textContent = ayat; c.className = 'pautan';
    for (const [t, u] of pautan) { const q = document.createElement('a'); q.textContent = t; q.href = u; if (u[0] === '#') q.onclick = e => { e.preventDefault(); kini = N; $(u.slice(1)).scrollIntoView({ behavior: 'instant' }); }; c.append(q); }
    return [a, b, c];
  }

  // ---- kamera
  let sempit = false, geserY = 0, camSiap = false, w = 1, h = 1; const cp = new T.Vector3(), ct = new T.Vector3(), cl = new T.Vector3();
  function saiz() {
    w = lekat.clientWidth || 1; h = lekat.clientHeight || 1; sempit = w <= 760; raya.style.height = `${h * N}px`; gl.setSize(w, h, false); cam.aspect = w / h;
    // bingkai: puncak mercu tanda tepat di bawah teks paling tinggi, tepi jalan tepat di atas hujung skrin
    let bawah = 0; const asal = [...papan2.childNodes]; for (let i = 0; i < N; i++) { papan2.replaceChildren(...isi(i)); bawah = Math.max(bawah, papan2.children[1].offsetTop + papan2.children[1].offsetHeight); } papan2.replaceChildren(...asal);
    const tegak = cam.aspect < .8, rc = JALAN - (tegak ? 25 : 22), H = tegak ? 14 : 11.5, fx = JALAN + 9 - rc, fy = 4 - H;
    const v = (r, y) => { const dx = r - rc, dy = y - H; return (dy * fx - dx * fy) / (dx * fx + dy * fy); };
    const atas = papan2.offsetTop + bawah + 14, tepi = $('ui').clientHeight - (tegak ? 34 : 16), k = Math.min((tepi - atas) / (v(TAPAK - 1, 14.4) - v(JALAN - 5.2, 0)), w / 2 / .235);
    geserY = (h / 2 - k * v(JALAN - 5.2, 0) - tepi) / h; if (k >= w / 2 / .235 - .01) geserY += (tepi - atas - k * (v(TAPAK - 1, 14.4) - v(JALAN - 5.2, 0))) * .3 / h; // skrin tinggi: naikkan sikit supaya seimbang
    lekat.style.setProperty('--jalan', `${h / 2 - k * v(JALAN - 3.3, 0) - geserY * h}px`); // baris pautan duduk atas jalan, di bawah kereta
    cam.fov = 2 * Math.atan(h / 2 / k) * 180 / Math.PI; cam.updateProjectionMatrix();
  }
  function kamera(dt) {
    const c = Math.cos(st.a), s = Math.sin(st.a), jauh = cam.aspect < .8 ? 25 : 22, rc = JALAN - jauh; // memandang ke luar, jadi hentian sentiasa menghadap pelawat
    cp.set(c * rc, cam.aspect < .8 ? 14 : 11.5, s * rc); ct.set(c * (JALAN + 9), 4, s * (JALAN + 9));
    const k = camSiap && !tenang ? 1 - Math.exp(-dt * 6) : 1; cam.position.lerp(cp, k); cl.lerp(ct, k); cam.lookAt(cl); camSiap = true;
    cam.setViewOffset(w, h, 0, geserY * h, w, h);
    sun.position.set(st.x - c * 26 - s * 14, 38, st.z - s * 26 + c * 14); sun.target.position.set(st.x + c * 9, 0, st.z + s * 9);
  }

  function bacaScroll() {
    const p = Math.max(0, Math.min(N - 1, scrollY / h));
    st.p = p; st.mau = sudut(p);
  }

  // ---- satu gerakan scroll = satu hentian. Nombor N ialah bahagian biasa selepas jalan raya, yang discroll seperti biasa.
  let anim = 0, kini = 0, tahan = false, alat = '', masaRoda = 0, besarRoda = 0, sentuh = null, tunda = 0, luar = -999;
  const kekal = y => scrollTo({ top: y, behavior: 'instant' }), diMana = () => scrollY >= N * h - 2 ? N : Math.round(scrollY / h);
  function pergi(i) {
    i = Math.max(0, Math.min(N, i)); kini = i; const dari = scrollY, ke = i * h; cancelAnimationFrame(anim); anim = 0;
    if (tenang || Math.abs(ke - dari) < 2) return kekal(ke);
    const mula = performance.now(), lama = 950;
    const langkah = now => { const t = Math.max(0, Math.min(1, (now - mula) / lama)); kekal(dari + (kini * h - dari) * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)); anim = t < 1 ? requestAnimationFrame(langkah) : 0; if (!anim) luar = performance.now(); };
    anim = requestAnimationFrame(langkah);
  }
  // benar jika gerakan ini milik jalan raya; di bawah, hanya scroll ke atas dari sempadan
  const milik = arah => anim || diMana() < N || (arah < 0 && scrollY <= N * h + 2);
  addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY) return; alat = 'roda';
    const now = e.timeStamp, besar = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), rehat = now - masaRoda > 200, kuat = besar > besarRoda * 1.6 + 12; masaRoda = now; besarRoda = besar;
    if (rehat) tahan = false;
    if (tahan || milik(Math.sign(e.deltaY))) e.preventDefault(); else return;
    if (anim || (tahan && !kuat)) return; // ekor momentum trackpad tidak dikira sebagai gerakan baru
    tahan = true; pergi(diMana() + Math.sign(e.deltaY));
  }, { passive: false });
  addEventListener('touchstart', e => { alat = 'jari'; sentuh = e.touches.length === 1 ? { y: e.touches[0].clientY, mod: '' } : null; }, { passive: true });
  addEventListener('touchmove', e => {
    if (!sentuh || e.touches.length > 1) return;
    const d = sentuh.y - e.touches[0].clientY; if (!sentuh.mod && d) sentuh.mod = milik(Math.sign(d)) && !(diMana() === 0 && d < 0 && !anim) ? 'langkah' : 'biasa';
    if (sentuh.mod !== 'langkah') return; if (e.cancelable) e.preventDefault();
    if (!sentuh.siap && !anim && Math.abs(d) > 18) { sentuh.siap = true; pergi(diMana() + Math.sign(d)); }
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const lagi = e.target.closest?.('a,button,summary'), arah = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': lagi ? 0 : e.shiftKey ? -1 : 1 }[e.key]; alat = 'kekunci';
    if (e.key === 'Home') { e.preventDefault(); return pergi(0); }
    if (arah && milik(arah)) { e.preventDefault(); if (!anim && !e.repeat) pergi(diMana() + arah); }
  });
  addEventListener('mousedown', () => { alat = 'tetikus'; });
  document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); pergi(0); }));
  addEventListener('scroll', () => {
    if (anim) return;
    if (kini === N && scrollY < N * h - 2 && (alat === 'jari' || alat === 'roda')) return kekal(N * h); // momentum dari bawah berhenti di sempadan
    if (kini < N && alat !== 'tetikus') { // scroll luar, contohnya jari di atas video: tetap satu hentian
      const beza = scrollY - kini * h; if (Math.abs(beza) < 2) return; const now = performance.now(), ekor = now - luar < 250; luar = now;
      if (Math.abs(beza) < h * .9) return ekor ? kekal(kini * h) : pergi(kini + Math.sign(beza));
    }
    clearTimeout(tunda); tunda = setTimeout(() => { if (anim) return; const i = diMana(); if (i < N && Math.abs(scrollY - i * h) > 2) pergi(i); else kini = i; }, 160);
  }, { passive: true });

  // ---- gaya kereta: angkat hidung, menyelam masa brek, lompat bila sampai, asap dan kelip lampu
  const asap = [], asapG = new T.SphereGeometry(.42, 10, 8); for (let i = 0; i < 26; i++) { const o = new T.Mesh(asapG, new T.MeshBasicMaterial({ color: '#fff3e0', transparent: true, opacity: 0, depthWrite: false })); scene.add(o); asap.push({ o, t: 9, x: 0, z: 0, b: 1 }); }
  const sinar = [-.68, .68].map(z => { const o = new T.Mesh(new T.ConeGeometry(.95, 3.6, 18, 1, true), new T.MeshBasicMaterial({ color: '#fff2a8', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })); o.rotation.z = Math.PI / 2; o.position.set(4.1, .83, z); badan.add(o); return o; });
  const ky = { p: 0, vp: 0, y: 0, vy: 0, kemek: 0, vk: 0, r: 0, vr: 0, jalan: false, lampu: 9, sela: 0, diam: 0 }; let as = 0;
  function kepul(ke, besar) { const c = Math.cos(st.h), s = Math.sin(st.h), sisi = Math.random() < .5 ? -.9 : .9, a = asap[as++ % asap.length]; a.t = 0; a.b = besar; a.o.position.set(st.x + c * ke - s * sisi, .35, st.z + s * ke + c * sisi); a.x = (Math.random() - .5) * 2 + c * Math.sign(ke) * 1.5; a.z = (Math.random() - .5) * 2 + s * Math.sign(ke) * 1.5; }
  function hidup(dt, laju, pecut, pusing) {
    const mula = !ky.jalan && laju > 4, sampai = ky.jalan && laju < 1.6; if (mula) { ky.jalan = true; ky.vp += 2.4; for (let i = 0; i < 7; i++) kepul(-1.9, 1.1); }
    if (sampai) { ky.jalan = false; ky.vy = 5.4; ky.vp -= 1.6; ky.vr = (Math.random() < .5 ? -1 : 1) * 1.6; ky.lampu = 0; for (let i = 0; i < 6; i++) kepul(1.5, .9); }
    ky.diam = laju < .5 ? ky.diam + dt : 0; if (ky.diam > 3.6) { ky.diam = 0; ky.vy = 3; ky.lampu = 0; } // tak sabar menunggu
    ky.vp += ((Math.max(-.2, Math.min(.2, pecut * .0032)) - ky.p) * 150 - ky.vp * 9) * dt; ky.p += ky.vp * dt;
    ky.vr += (-ky.r * 130 - ky.vr * 7) * dt; ky.r += ky.vr * dt;
    const udara = ky.y > 0 || ky.vy > 0; if (udara) { ky.vy -= 26 * dt; ky.y += ky.vy * dt; if (ky.y <= 0) { ky.y = 0; ky.vk = -Math.min(4, -ky.vy * .7); ky.vy = 0; for (let i = 0; i < 4; i++) kepul(i % 2 ? 1.4 : -1.4, .7); } }
    ky.vk += (-ky.kemek * 190 - ky.vk * 10) * dt; ky.kemek += ky.vk * dt;
    const k = Math.max(-.28, Math.min(.28, ky.kemek)), t = performance.now(), bergetar = laju > 1 ? Math.sin(t / 38) * .025 : Math.sin(t / 60) * .012;
    kereta.position.y = ky.y; badan.scale.set(1 - k * .4, 1 + k, 1 - k * .5); badan.position.y = bergetar + Math.max(0, Math.abs(ky.p) * 1.2 - .05); badan.rotation.z = Math.max(-.22, Math.min(.26, ky.p)); badan.rotation.x = pusing * .5 + ky.r;
    ky.lampu += dt; const nyala = ky.lampu < .9 && ky.lampu % .3 < .17 ? .55 : laju > 4 ? .22 : 0; sinar.forEach(o => { o.material.opacity += (nyala - o.material.opacity) * Math.min(1, dt * 22); });
    ky.sela -= dt; if (ky.sela < 0) { ky.sela = laju > 8 ? .05 : .55; kepul(-2.4, laju > 8 ? .6 : .32); }
    for (const a of asap) { a.t += dt; const f = a.t / .85; a.o.visible = f < 1; if (f < 1) { a.o.position.x += a.x * dt; a.o.position.z += a.z * dt; a.o.position.y += 1.5 * dt; a.o.scale.setScalar(a.b * (.4 + f * 1.5)); a.o.material.opacity = .85 * (1 - f); } }
  }

  function pandu(dt) {
    bacaScroll();
    const jarak = (st.mau - st.a) * JALAN, vm = Math.max(-130, Math.min(130, jarak * 6)), dulu = st.v;
    if (tenang) { st.a = st.mau; st.v = 0; } else { st.v += (vm - st.v) * (1 - Math.exp(-dt * 12)); st.a += st.v * dt / JALAN; if (Math.abs(jarak) < .02 && Math.abs(st.v) < .1) { st.a = st.mau; st.v = 0; } }
    if (Math.abs(st.v) > 2.5) st.arah = Math.sign(st.v); // scroll ke atas: kereta berpusing balik
    const kb = 1 - Math.exp(-dt * 8), pusing = ((st.arah < 0 ? 1 : 0) - st.balik) * kb; st.balik += pusing;
    st.x = Math.cos(st.a) * JALAN; st.z = Math.sin(st.a) * JALAN; st.h = st.a + Math.PI / 2 - st.balik * Math.PI;
    const k = Math.round(st.p); if (Math.abs(st.p - k) < .34 && Math.abs(sudut(k) - st.a) * JALAN < 7) { tunjuk(k); papan2.classList.remove('tutup'); } else papan2.classList.add('tutup');
    $('cara').classList.toggle('tutup', st.p > .25);
    kereta.position.set(st.x, 0, st.z); kereta.rotation.y = -st.h;
    const laju = Math.abs(st.v), pecut = (laju - Math.abs(dulu)) / Math.max(dt, .001);
    if (!tenang) hidup(dt, laju, pecut, pusing);
    roda.forEach((q, i) => { q.children[0].rotation.y -= laju * dt / .44; if (i > 1) q.rotation.y = pusing * 3; });
    for (const o of kon) {
      if (!o.v) { const dx = o.g.position.x - st.x, dz = o.g.position.z - st.z; if (dx * dx + dz * dz < 5 && laju > 1.5) { const n = Math.hypot(dx, dz) || 1, u = Math.min(laju, 22), c = Math.cos(st.h), s = Math.sin(st.h); o.v = new T.Vector3(dx / n * u * .5 + c * u * .6, 5 + u * .3, dz / n * u * .5 + s * u * .6); o.s.set(u * .5, 1, -u * .4); } }
      else if (o.v.lengthSq() > .01) { o.v.y -= 22 * dt; o.g.position.addScaledVector(o.v, dt); o.g.rotation.x += o.s.x * dt; o.g.rotation.z += o.s.z * dt; if (o.g.position.y < .35 && o.v.y < 0) { o.g.position.y = .35; if (o.v.y > -2) { o.v.set(0, 0, 0); o.g.rotation.set(Math.PI / 2 - .25, o.g.rotation.y, 0); } else { o.v.multiplyScalar(.5); o.v.y *= -.7; o.s.multiplyScalar(.5); } } }
    }
  }

  // ---- lagu latar: browser hanya benarkan bunyi selepas ketikan pertama; scroll sahaja tidak dikira
  const lagu = new Audio('lagu.mp3'); lagu.loop = true; lagu.volume = .35; lagu.preload = 'none';
  let mahu = true; try { mahu = localStorage.lagu !== 'tutup'; } catch { /* tiada storan */ }
  const papar = () => { $('lagu').setAttribute('aria-pressed', !lagu.paused); }; lagu.onplay = lagu.onpause = papar;
  const pasang = () => { if (mahu && lagu.paused && !document.hidden) lagu.play().then(henti).catch(() => {}); };
  const cuba = e => { if (!e.target.closest?.('#lagu')) pasang(); }, henti = () => ['pointerup', 'touchend', 'keydown'].forEach(n => removeEventListener(n, cuba));
  if (mahu) for (const n of ['pointerup', 'touchend', 'keydown']) addEventListener(n, cuba);
  $('lagu').onclick = () => { mahu = lagu.paused; henti(); try { localStorage.lagu = mahu ? 'buka' : 'tutup'; } catch { /* tiada storan */ } mahu ? pasang() : lagu.pause(); };
  let sedang = false; document.addEventListener('visibilitychange', () => { if (document.hidden) { sedang = !lagu.paused; lagu.pause(); } else if (sedang) pasang(); });

  // ---- video YouTube sebenar pada skrin panggung: main tanpa bunyi, penonton boleh buka bunyi sendiri
  const VID = [...document.querySelectorAll('#vid a')].map(a => new URL(a.href).searchParams.get('v')), kotak = $('yt'), iv = HENTIAN.findIndex(q => q[0] === 'video');
  let yt = null, ytMain = false, ytBunyi = false, ytDekat = false; const sudutLayar = new T.Vector3();
  const suruh = (func, args = []) => yt?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  addEventListener('message', e => {
    if (!yt || e.source !== yt.contentWindow) return; let d; try { d = JSON.parse(e.data); } catch { return; }
    if (d.info?.playerState !== undefined && d.info.playerState !== null) ytMain = ytMain || d.info.playerState === 1; if (d.event === 'onError') ytMain = false;
    if (d.info?.muted !== undefined) { const b = !d.info.muted && ytDekat; if (b && !ytBunyi) lagu.pause(); ytBunyi = b; }
  });
  function panggung() {
    const di = Math.abs(st.p - iv) < .02 && Math.abs(st.v) < .5 && !anim;
    if (!yt && !tenang && Math.abs(st.p - iv) < 1.1) { yt = document.createElement('iframe'); yt.title = 'Video animasi di YouTube'; yt.allow = 'autoplay; encrypted-media; picture-in-picture'; yt.referrerPolicy = 'strict-origin-when-cross-origin'; yt.src = `https://www.youtube-nocookie.com/embed/${VID[0]}?enablejsapi=1&autoplay=1&mute=1&playsinline=1&rel=0&loop=1&playlist=${VID.join(',')}&origin=${encodeURIComponent(location.origin)}`; yt.onload = () => { const q = setInterval(() => { yt.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); if (ytMain) clearInterval(q); }, 500); setTimeout(() => clearInterval(q), 20000); }; kotak.append(yt); }
    if (di !== ytDekat) { ytDekat = di; suruh(di ? 'playVideo' : 'pauseVideo'); if (!di && ytBunyi) { suruh('mute'); ytBunyi = false; pasang(); } }
    const buka = di && ytMain; kotak.classList.toggle('buka', buka); if (!buka) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of [[-7.4, -4.165], [7.4, 4.165], [-7.4, 4.165], [7.4, -4.165]]) { sudutLayar.set(x, y, 0); layar.localToWorld(sudutLayar).project(cam); const a = (sudutLayar.x + 1) / 2 * w, b = (1 - sudutLayar.y) / 2 * h; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
    const kw = Math.min(w - 16, Math.max(x1 - x0, 356)), kh = Math.max(200, kw * 9 / 16); kotak.style.cssText = `width:${kw}px;height:${kh}px;left:${(x0 + x1 - kw) / 2}px;top:${(y0 + y1 - kh) / 2}px`; // YouTube perlukan sekurang-kurangnya 200 px
  }

  let akhir = 0, masa = 0; const jalan = now => { const dt = Math.min(.05, (now - akhir) / 1000 || .016); akhir = now; if (!tenang) masa += dt; pandu(dt); gerak.forEach(f => f(masa, dt, dekat())); kamera(dt); gl.render(scene, cam); panggung(); };
  pasang(); // sesetengah browser benarkan terus
  root.classList.add('pandu'); saiz(); kini = diMana();
  new ResizeObserver(() => { const di = kini; saiz(); if (di < N && !anim) kekal(di * h); }).observe(lekat); // putar phone: kekal di hentian yang sama
  bacaScroll(); st.a = st.mau; // buka semula di tengah halaman: kereta terus di situ
  new IntersectionObserver(e => gl.setAnimationLoop(e.at(-1).isIntersecting ? jalan : null)).observe(lekat);
}
