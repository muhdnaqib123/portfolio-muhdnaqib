// Papan catur 3D: setiap buah = satu projek. Bina semula:
//   npm i three esbuild && npx esbuild alat/catur.src.js --bundle --minify --format=esm --outfile=catur.js
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const chips = a => `<div class="hias">${a.map(t => `<span>${t}</span>`).join('')}</div>`;
const gambar = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy">`;
const video = `<video src="besi/ulser.mp4" poster="besi/ulser.jpg" muted loop playsinline></video>
<div class="lagi">${[['menari', '4HWgy0NyXdE', 'Wabak menari 1518'], ['molases', '3qyw0mK39Lk', 'Tsunami sirap gula Boston'], ['karansebes', 'rbbbT1xr_3w', 'Tentera yang berperang sesama sendiri'], ['emu', 'jaOoqCAc5kM', 'The Great Emu War'], ['babi', 'Izekxp8dcu8', 'Perang gara-gara seekor babi']]
  .map(([n, v, t]) => `<a href="https://www.youtube.com/watch?v=${v}" title="${t}">${gambar(`img/video-${n}.jpg`, t)}</a>`).join('')}</div>`;

/* id lama, jenis buah, petak asal, petak bila dipilih, nama buah, tajuk, ayat, isi, pautan */
const P = [
  ['s-portal', 'raja', [3.3, 5], [3.3, 4.75], 'RAJA', 'Portal API: satu key, 19 model AI', 'Satu endpoint serasi OpenAI. Bayar DuitNow QR atau FPX.', chips(['GPT', 'DeepSeek', 'GLM', 'Qwen', 'Kimi', 'MiniMax', 'MiMo', 'Hunyuan']), [['Buka portal', 'https://portal.muhdnaqib.my.id']]],
  ['s-autopost', 'menteri', [1.6, 5], [1.6, 4.75], 'MENTERI', 'Autoposting: siap sekali, terbit sendiri', 'Diperiksa dulu, dijadualkan, dan tak dipost dua kali.', chips(['YouTube', 'TikTok', 'Facebook', 'Instagram', 'Threads']), [['Tengok @postmudahbot', 'https://www.threads.com/@postmudahbot']]],
  ['s-kemudi', 'kuda', [5, 5], [5, 4.75], 'KUDA', 'Kemudi: Android Auto tanpa dongle', 'Dibina sebab skrin Saga MC2 saya tak ada Android Auto.', gambar('img/kemudi.jpg', 'Android Auto pada skrin kereta melalui Kemudi'), [['Buka laman Kemudi', 'https://kemudi.muhdnaqib.my.id'], ['Tengok code', 'https://github.com/muhdnaqib123/kemudi-public']]],
  ['s-video', 'gajah', [2, 2], [2, 2.7], 'GAJAH', 'Video animasi yang dibuat dengan code', 'Kisah benar yang pelik, fakta disemak dulu.', video, [['Tonton di YouTube', 'https://www.youtube.com/watch?v=a1GWQmXbeuM']]],
  ['s-vps', 'benteng', [0, 5], [0, 4.75], 'BENTENG', 'Bilik server: semua atas satu VPS', '2 vCPU, 8 GB. Dari kod sampai bil, saya urus sendiri.', chips(['Docker', 'Caddy', 'SQLite', 'Tailscale', 'Cloudflare R2', 'Python', 'Node.js', 'Hermes Agent']), [['Tengok GitHub', 'https://github.com/muhdnaqib123']]],
  ['s-makmal', 'bidak', [0, 2], [0, 2.7], 'BIDAK', 'Makmal: benda yang saya cuba-cuba', 'Termasuk enjin catur lengkap dalam 4,096 bait.', chips(['Enjin catur 4 KB', 'Automasi speed test', 'Kawal telefon', 'Keselamatan web']), [['Tengok enjin catur', 'https://github.com/muhdnaqib123/tiny-chess-4096'], ['Speed test', 'https://muhdnaqib123.github.io/naqib-ai-lab/']]],
  ['s-booth', 'bidak', [3, 2], [3, 2.7], 'BIDAK', 'Photobooth: tiga snap, satu Polaroid', 'Dua orang tekan shutter serentak dari tempat berbeza.', gambar('img/booth.jpg', 'Laman Booth Bina Digital'), [['Buka booth', 'https://booth.binadigital.my']]],
  ['s-elevenlabs', 'bidak', [5, 2], [5, 2.7], 'BIDAK', 'Contributor suara di ElevenLabs', 'Saya buat voice clone dan sumbang suara.', gambar('besi/elevenlabs.webp', 'Mikrofon krom lama'), [['Dengar suara saya', 'https://elevenlabs.io/voices/bmdBbywcyMlPRH2Q71jD']]],
];

export default function mula(mahu) {
  const kad = document.getElementById('catur-kad'), pentas = document.getElementById('catur-pentas'), senarai = document.getElementById('catur-pilih');
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = new T.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; pentas.append(R.domElement);
  const S = new T.Scene(); S.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .55;
  const K = new T.PerspectiveCamera(24.7, 1, .1, 100);
  const lampu = new T.SpotLight('#ffe2ad', 260, 40, .6, .6); lampu.position.set(-4, 11, 5); lampu.castShadow = true; lampu.shadow.mapSize.set(1024, 1024); lampu.shadow.bias = -.0004; S.add(lampu);
  const belakang = new T.DirectionalLight('#ff5a4a', 1.4); belakang.position.set(5, 3, -6); S.add(belakang);
  const bahan = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness });
  const emas = bahan('#e0a83c', 1, .28), terang = bahan('#d9c394', .25, .3), gelap = bahan('#3a0b0e', .35, .22), hitam = bahan('#241503', .6, .35);
  const kotak = (w, h, d, m, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.receiveShadow = true; S.add(o); };
  for (let c = 0; c < 6; c++) for (let r = 0; r < 6; r++) kotak(1, .2, 1, (c + r) % 2 ? gelap : terang, c - 2.5, -.1, r - 2.5);
  for (const s of [-1, 1]) { kotak(6.5, .3, .26, emas, 0, -.12, s * 3.13); kotak(.26, .3, 6, emas, s * 3.13, -.12, 0); }
  kotak(6.5, .35, 6.5, bahan('#1a0a06', .4, .5), 0, -.4, 0);

  const mesh = (g, m) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const TAPAK = [[0, 0], [.4, 0], [.41, .08], [.36, .11], [.37, .17], [.28, .22]];
  const BENTUK = {
    raja: [[.19, .4], [.15, .9], [.27, .96], [.18, 1.02], [.17, 1.1], [.27, 1.4], [.2, 1.45], [0, 1.47]],
    menteri: [[.18, .4], [.13, .88], [.26, .94], [.17, 1], [.16, 1.08], [.27, 1.36], [.17, 1.33], [0, 1.4]],
    gajah: [[.18, .38], [.13, .7], [.25, .76], [.14, .82], [.23, .98], [.2, 1.12], [.08, 1.27], [0, 1.3]],
    benteng: [[.23, .35], [.2, .72], [.3, .8], [.31, .98], [.22, .98], [.22, .9], [0, .9]],
    bidak: [[.17, .35], [.11, .52], [.22, .58], [.12, .62], [0, .63]],
    kuda: [[.26, .3], [.24, .36], [0, .37]],
  };
  const tanpaRupa = new T.MeshBasicMaterial({ visible: false });
  function buah(j) {
    const g = new T.Group();
    g.add(mesh(new T.LatheGeometry([...TAPAK, ...BENTUK[j]].map(([x, y]) => new T.Vector2(x, y)), 48), emas));
    const tambah = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); };
    const bola = (r, y) => tambah(mesh(new T.SphereGeometry(r, 32, 20), emas), 0, y, 0);
    if (j === 'raja') { tambah(mesh(new T.BoxGeometry(.09, .34, .09), emas), 0, 1.62, 0); tambah(mesh(new T.BoxGeometry(.26, .09, .09), emas), 0, 1.65, 0); }
    if (j === 'menteri') { bola(.09, 1.46); for (let i = 0; i < 8; i++) tambah(mesh(new T.SphereGeometry(.045, 12, 8), emas), Math.cos(i * .785) * .25, 1.38, Math.sin(i * .785) * .25); }
    if (j === 'gajah') bola(.075, 1.36);
    if (j === 'bidak') bola(.2, .78);
    if (j === 'benteng') for (let i = 0; i < 6; i++) { const b = mesh(new T.BoxGeometry(.14, .14, .1), emas), a = i * Math.PI / 3; b.rotation.y = -a + Math.PI / 2; tambah(b, Math.cos(a) * .26, 1.04, Math.sin(a) * .26); }
    if (j === 'kuda') {
      const s = new T.Shape(); s.moveTo(-.22, 0); s.bezierCurveTo(-.25, .22, -.16, .36, .02, .5); s.quadraticCurveTo(-.08, .53, -.18, .46); s.lineTo(-.33, .42); s.quadraticCurveTo(-.46, .46, -.42, .58);
      s.quadraticCurveTo(-.3, .7, -.19, .86); s.lineTo(-.14, .98); s.lineTo(-.11, 1.13); s.lineTo(-.01, .99); s.lineTo(.05, 1.1); s.lineTo(.09, .96); s.bezierCurveTo(.44, .86, .43, .44, .22, .2); s.lineTo(.23, 0); s.closePath();
      tambah(mesh(new T.ExtrudeGeometry(s, { depth: .2, curveSegments: 24, bevelEnabled: true, bevelSize: .05, bevelThickness: .09, bevelSegments: 6 }), emas), 0, .34, -.1);
      for (const z of [-.195, .195]) { tambah(mesh(new T.SphereGeometry(.036, 16, 10), hitam), -.13, 1.13, z); tambah(mesh(new T.SphereGeometry(.022, 12, 8), hitam), -.37, .87, z); }
      for (let i = 0; i < 5; i++) { const t = i / 4, jambul = mesh(new T.SphereGeometry(.085 - t * .02, 16, 10), emas); jambul.scale.z = 1.5; tambah(jambul, .17 + Math.sin(t * 2.6) * .11, 1.27 - t * .62, 0); }
    }
    // sasaran ketikan yang lebih besar daripada buah, supaya senang ditekan di telefon
    tambah(new T.Mesh(new T.CylinderGeometry(.45, .45, 1.5, 12), tanpaRupa), 0, .75, 0);
    return g;
  }
  const petak = ([x, y]) => new T.Vector3(x - 2.5, 0, y - 2.5);
  const halo = new T.Mesh(new T.RingGeometry(.4, .52, 40), new T.MeshBasicMaterial({ color: '#ffd76a', transparent: true, opacity: .85 })); halo.rotation.x = -Math.PI / 2; S.add(halo);
  const B = P.map((p, n) => {
    const g = buah(p[1]); g.position.copy(petak(p[2])); g.userData = { n, dari: g.position.clone(), ke: g.position.clone(), t: 1 }; g.scale.setScalar(1.05); S.add(g);
    const l = document.createElement('button'); l.type = 'button'; l.textContent = p[5]; l.onclick = () => tekan(n); senarai.append(l); g.userData.l = l; return g;
  });

  let kini = -1, auto = !tenang, nampak = false, jam = 0, ac = null;
  const gerak = (g, ke) => { g.userData.dari.copy(g.position).setY(0); g.userData.ke.copy(ke); g.userData.t = tenang ? .999 : 0; };
  function tok() {
    if (!ac) return; const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + .5; o.type = 'triangle';
    o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(90, t + .07);
    v.gain.setValueAtTime(0, ac.currentTime); v.gain.setValueAtTime(.35, t); v.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + .13);
  }
  function pilih(n) {
    if (n === kini) return;
    if (kini >= 0) { gerak(B[kini], petak(P[kini][2])); B[kini].userData.l.removeAttribute('aria-current'); }
    kini = n; const p = P[n]; gerak(B[n], petak(p[3])); B[n].userData.l.setAttribute('aria-current', 'true');
    kad.innerHTML = `<small>${p[4]}</small><h3>${p[5]}</h3><p>${p[6]}</p>${p[7]}<div class="pautan">${p[8].map(([t, u]) => `<a class="buka" href="${u}">${t}</a>`).join('')}</div>`;
    kad.style.animation = 'none'; void kad.offsetWidth; kad.style.animation = '';
    main();
  }
  const main = () => { const v = kad.querySelector('video'); if (v && nampak && !tenang) v.play().catch(() => {}); else v?.pause(); };
  function tekan(n) {
    auto = false;
    let senyap = false; try { senyap = localStorage.lagu === 'tutup'; } catch { /* tiada storan */ }
    if (!senyap) { ac ||= new AudioContext(); ac.resume(); tok(); }
    pilih(n);
  }
  const ray = new T.Raycaster(); let bawah;
  R.domElement.addEventListener('pointerdown', e => { bawah = [e.clientX, e.clientY]; });
  R.domElement.addEventListener('pointerup', e => {
    if (!bawah || Math.hypot(e.clientX - bawah[0], e.clientY - bawah[1]) > 10) return; const b = R.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: -(e.clientY - b.top) / b.height * 2 + 1 }, K);
    let o = ray.intersectObjects(B, true)[0]?.object; while (o && o.userData.n === undefined) o = o.parent; if (o) tekan(o.userData.n);
  });
  new ResizeObserver(() => { const w = pentas.clientWidth; if (!w) return; const h = Math.round(w * .68); R.setSize(w, h); K.aspect = w / h; K.updateProjectionMatrix(); }).observe(pentas);

  let lalu = 0;
  function lukis(ms) {
    const dt = Math.min(.05, (ms - lalu) / 1000 || .016); lalu = ms;
    if (auto && (jam += dt) > 3.8) { jam = 0; pilih((kini + 1) % P.length); }
    const a = tenang ? 0 : Math.sin(ms / 3800) * .11; K.position.set(Math.sin(a) * 10, 9.2, Math.cos(a) * 10); K.lookAt(0, .2, .25);
    for (const g of B) {
      const u = g.userData, kuda = P[u.n][1] === 'kuda';
      if (u.t < 1) { u.t = Math.min(1, u.t + dt / .6); const e = u.t * u.t * (3 - 2 * u.t); g.position.lerpVectors(u.dari, u.ke, e); g.position.y = Math.sin(e * Math.PI) * .9; }
      // kuda hanya bergoyang, supaya tak nampak nipis dari sisi
      if (u.n === kini && u.t >= 1 && !tenang) g.rotation.y = kuda ? .2 + Math.sin(ms / 900) * .35 : g.rotation.y + dt * .9;
      else if (u.n !== kini) g.rotation.y = kuda ? .15 : 0;
    }
    halo.position.set(B[kini].position.x, .02, B[kini].position.z); halo.material.opacity = .6 + Math.sin(ms / 250) * .25;
    R.render(S, K);
  }
  new IntersectionObserver(e => { nampak = e[0].isIntersecting; R.setAnimationLoop(nampak ? lukis : null); main(); }).observe(pentas);
  pilih(Math.max(0, P.findIndex(p => p[0] === mahu)));
  if (mahu) auto = false;
  return id => { const n = P.findIndex(p => p[0] === id); if (n >= 0) { auto = false; pilih(n); } };
}
