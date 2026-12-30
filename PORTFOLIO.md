# Muhd Naqib (Danial)

Pembina bot Telegram, portal web, app Android dan infrastruktur AI. Dari Selangor. Saya bina dan jalan sendiri semua projek di bawah atas VPS sendiri, dari kod sampai bil.

Hubungi: Threads [@naqibstagram](https://www.threads.com/@naqibstagram) · Telegram [@kingsman1299](https://t.me/kingsman1299) · [muhdnaqib.my.id](https://muhdnaqib.my.id)

---

## Ringkasan

- 52 pelanggan dan 116 order berbayar (RM1,610 jualan) untuk platform jualan API key AI sejak 12 Nov 2026
- 272 kunci API dikeluarkan, 19 model AI daripada 40 channel upstream
- 6 produk/bot Telegram aktif, satu app Android, satu portal pelanggan
- Semua servis jalan atas satu VPS 2 vCPU / 8 GB: Docker, Caddy, SQLite, systemd, pm2

---

## Projek utama

### 1. Platform jualan API key AI
Bot Telegram [@Muhdnaqib_aibot](https://t.me/Muhdnaqib_aibot) + portal [portal.muhdnaqib.my.id](https://portal.muhdnaqib.my.id) + panel new-api sendiri (endpoint `api.muhdnaqib.my.id`).

- Pelanggan beli pakej token (RM10 hingga RM150), bayar DuitNow QR atau FPX melalui Bayarcash, kunci API auto-kredit dalam beberapa saat
- Login portal tanpa password, guna kod 4 huruf yang disahkan dalam bot
- Baki, expiry 30 hari, had IP, multiplier model, daily pass, tier reward dan alert baki rendah semua automatik
- 19 model (GPT, Claude, DeepSeek, GLM, Kimi, MiniMax, Qwen, MiMo, Gemini dan lain-lain), tolok harga ikut model dan penggunaan
- Refund automatik bila panggilan gagal, guard untuk API key bocor, dan bot lapor sendiri bila ada masalah

**Stok:** Python, SQLite, Docker, Telegram Bot API, Bayarcash, new-api, Caddy.

### 2. JagaMakan, bot diet Telegram
[@Dietracker123bot](https://t.me/Dietracker123bot)

- Pengguna upload gambar makanan, model vision kenal hidangan dan agih kalori dan makro
- Rekod berat, streak harian, graf progress, peringatan malam
- Challenge 1 lawan 1 dengan kod jemputan dan deep link, tiga mod: konsistensi, peratus berat turun, combo
- Flag kesihatan bila berat turun lebih 1.5% seminggu
- Semua menu guna butang, tiada taip arahan

### 3. Kemudi, Android Auto pada kereta Proton Saga
App Android yang buat skrin Android Auto keluar pada head unit CarbitLink tanpa beli kotak.

- Protokol AOA dan CarbitLink direverse dari dokumen awam dan decompile app rasmi
- Phone jadi accessory, head unit jadi host, sesi Android Auto dihoskan dari telefon
- Sokongan resolusi ikut kereta, audio Bluetooth, mod malam, kawalan kualiti video
- Versi 0.11.0, percuma. Laman: [kemudi.muhdnaqib.my.id](https://kemudi.muhdnaqib.my.id)

**Stok:** Kotlin, Android SDK, Gradle, protokol AOA, USB, reverse engineering.

### 4. Shopee UGC dan TikTok affiliate
[@ShopeeAffVidbot](https://t.me/ShopeeAffVidbot)

- Tampal link Shopee, bot baca produk, tulis skrip dan siapkan video pendek untuk posting
- Kendalikan emulator/telefon melalui ADB dan uiautomator2 untuk upload Shopee Video dan TikTok
- Ambil gambar dan data produk terus dari link TikTok Shop dan Shopee
- Penjadualan posting melalui API Repliz untuk TikTok, Instagram, Threads dan YouTube

### 5. BotSakti, bot alat percuma
[@Superbotbynaqib_bot](https://t.me/Superbotbynaqib_bot)

- Jana gambar guna lebih 50 model, harga jual diselaraskan dengan harga pasaran penjual
- Muat turun video, stalk akaun, gambar gaya brat, kalkulator token
- Mod satu model dan mod ramai model (sampai 10 model satu prompt), fallback bila penjual gagal

### 6. Post Mudah, automasi kandungan Threads
[@Postmudahbot](https://t.me/Postmudahbot) dan [@postmudahbot](https://www.threads.com/@postmudahbot)

- Susun dan jadualkan kandungan media sosial, bot urus akaun Threads sendiri
- Baca balas dan watch kata kunci untuk cari prospek pelanggan

### 7. Photobooth polaroid
[booth.binadigital.my](https://booth.binadigital.my)

- Strip polaroid tiga keping dan video timelapse
- Node.js, pm2, muat naik dan kumpulan fail ikut sesi

### 8. Gateway dan infrastruktur AI
- **new-api**: 40 channel upstream, 272 kunci, log penggunaan 136k baris
- **9router**: gateway model untuk routing pelbagai pembekal
- **CLIProxyAPI**: OAuth Antigravity dipapar sebagai API
- **muse2api, freellmapi, hy4-bridge**: pembalut model percuma dan berbayar menjadi endpoint seragam
- **Firecrawl** self-host untuk scrape web
- **Hermes Agent**: operator automasi dengan 45+ skill, cron job, dashboard dan ingatan kekal

### 9. Operasi VPS sendiri
- Ubuntu VPS 2 vCPU / 8 GB, Docker, Caddy reverse proxy, Tailscale untuk akses peribadi
- Backup offsite: restic ke Cloudflare R2 setiap awal pagi, lapor ke Telegram
- Desktop Chromium jauh melalui Selkies, dikawal dengan CDP untuk kerja yang perlu browser
- Pemantauan kesihatan servis, log dan diskaun automatik

**Stok:** Linux, Docker, Caddy, Tailscale, Cloudflare R2, restic, SQLite, Node, Python.

### 10. Automasi lain dan eksperimen
- Kawalan telefon Android dari jauh melalui APK dan ADB
- Auto-apply kerja di JobStreet dan LinkedIn ATS
- Trading saham AS melalui moomoo OpenAPI, kajian automasi forex dan emas
- Pipeline gambar stok AI untuk Adobe Stock
- Voice clone dan pengurusan payout ElevenLabs
- Bug bounty dan pentest: OpenHack, Strix, ujian keselamatan web app sendiri
- Novel web AI dan video cerita, ceramah dan cerita pendek guna Remotion
- Alat kewangan kecil: semakan harga, belanjawan dan rekod peribadi

---

## Pautan

- Laman servis: [muhdnaqib.my.id](https://muhdnaqib.my.id)
- Portal API: [portal.muhdnaqib.my.id](https://portal.muhdnaqib.my.id)
- Kemudi: [kemudi.muhdnaqib.my.id](https://kemudi.muhdnaqib.my.id)
- Threads: [@naqibstagram](https://www.threads.com/@naqibstagram)
- Telegram: [@kingsman1299](https://t.me/kingsman1299)
