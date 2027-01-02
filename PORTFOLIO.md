# Muhd Naqib (Danial)

Builder of Telegram bots, web portals, Android apps and AI infrastructure. Based in Selangor. I build and run every project below on my own VPS, from code to bill.

Contact: Threads [@naqibstagram](https://www.threads.com/@naqibstagram) · Telegram [@kingsman1299](https://t.me/kingsman1299) · [muhdnaqib.my.id](https://muhdnaqib.my.id)

---

## Summary

- 52 customers and 116 paid orders (RM1,610 in sales) for the AI API key sales platform since 12 Nov 2026
- 272 API keys issued, 19 AI models from 40 upstream channels
- 6 active Telegram bots/products, one Android app, one customer portal
- All services run on one 2 vCPU / 8 GB VPS: Docker, Caddy, SQLite, systemd, pm2

---

## Main projects

### 1. AI API key sales platform
Telegram bot [@Muhdnaqib_aibot](https://t.me/Muhdnaqib_aibot) + portal [portal.muhdnaqib.my.id](https://portal.muhdnaqib.my.id) + a self-hosted new-api panel (endpoint `api.muhdnaqib.my.id`).

- Customers buy token packages (RM10 to RM150), pay by DuitNow QR or FPX through Bayarcash, and API keys are credited automatically within seconds
- Passwordless portal login using a 4-letter code verified in the bot
- Balance, 30-day expiry, IP limits, model multipliers, daily passes, tier rewards and low-balance alerts are all automatic
- 19 models (GPT, Claude, DeepSeek, GLM, Kimi, MiniMax, Qwen, MiMo, Gemini and more), with pricing adjusted per model and usage
- Automatic refunds when a call fails, guards against leaked API keys, and a bot that reports issues on its own

**Stack:** Python, SQLite, Docker, Telegram Bot API, Bayarcash, new-api, Caddy.

### 2. JagaMakan, Telegram diet bot
[@Dietracker123bot](https://t.me/Dietracker123bot)

- Users upload a food photo, a vision model recognizes the dish and estimates calories and macros
- Weight tracking, daily streaks, progress charts, evening reminders
- 1-on-1 challenges with invite codes and deep links, three modes: consistency, percentage of weight lost, combo
- Health flag when weight drops more than 1.5% in a week
- Every menu uses buttons, no commands to type

### 3. Kemudi, Android Auto on a Proton Saga
An Android app that puts Android Auto on a CarbitLink head unit without buying a box.

- AOA and CarbitLink protocols reverse engineered from public documents and the decompiled official app
- The phone acts as accessory, the head unit as host, and the Android Auto session is hosted from the phone
- Car-specific resolution support, Bluetooth audio, night mode, video quality control
- Version 0.11.0, free. Site: [kemudi.muhdnaqib.my.id](https://kemudi.muhdnaqib.my.id)

**Stack:** Kotlin, Android SDK, Gradle, AOA protocol, USB, reverse engineering.

### 4. Shopee UGC and TikTok affiliate
[@ShopeeAffVidbot](https://t.me/ShopeeAffVidbot)

- Paste a Shopee link, the bot reads the product, writes a script and prepares a short video for posting
- Controls an emulator or phone through ADB and uiautomator2 to upload to Shopee Video and TikTok
- Pulls images and product data straight from TikTok Shop and Shopee links
- Post scheduling through the Repliz API for TikTok, Instagram, Threads and YouTube

### 5. BotSakti, free tools bot
[@Superbotbynaqib_bot](https://t.me/Superbotbynaqib_bot)

- Image generation with over 50 models, resale pricing aligned with sellers' market rates
- Video downloads, account lookup, brat-style images, token calculator
- Single-model and multi-model modes (up to 10 models per prompt), with fallback when a seller fails

### 6. Post Mudah, Threads content automation
[@Postmudahbot](https://t.me/Postmudahbot) and [@postmudahbot](https://www.threads.com/@postmudahbot)

- Composes and schedules social media content; the bot runs its own Threads account
- Reads replies and watches keywords to find prospective customers

### 7. Polaroid photobooth
[booth.binadigital.my](https://booth.binadigital.my)

- Three-piece polaroid strip and timelapse video
- Node.js, pm2, uploads and files grouped per session

### 8. AI gateway and infrastructure
- **new-api**: 40 upstream channels, 272 keys, a usage log of 136k rows
- **9router**: model gateway for routing across multiple providers
- **CLIProxyAPI**: Antigravity OAuth exposed as an API
- **muse2api, freellmapi, hy4-bridge**: wrap free and paid models into a uniform endpoint
- Self-hosted **Firecrawl** for web scraping
- **Hermes Agent**: automation operator with 45+ skills, cron jobs, a dashboard and permanent memory

### 9. Self-run VPS operations
- Ubuntu VPS with 2 vCPU / 8 GB, Docker, Caddy reverse proxy, Tailscale for private access
- Offsite backups: restic to Cloudflare R2 every early morning, reported to Telegram
- Remote Chromium desktop through Selkies, driven over CDP for tasks that need a browser
- Service health monitoring, logs and automatic cleanup

**Stack:** Linux, Docker, Caddy, Tailscale, Cloudflare R2, restic, SQLite, Node, Python.

### 10. Other automation and experiments
- Remote control of Android phones through an APK and ADB
- Auto-apply for jobs on JobStreet and LinkedIn ATS
- US stock trading through moomoo OpenAPI, forex and gold automation research
- AI stock image pipeline for Adobe Stock
- Voice cloning and ElevenLabs payout management
- Bug bounty and pentesting: OpenHack, Strix, security tests of my own web apps
- AI web novel and story, lecture and short-story videos made with Remotion
- Small finance tools: price checks, budgeting and personal records

---

## Links

- Site: [muhdnaqib.my.id](https://muhdnaqib.my.id)
- API portal: [portal.muhdnaqib.my.id](https://portal.muhdnaqib.my.id)
- Kemudi: [kemudi.muhdnaqib.my.id](https://kemudi.muhdnaqib.my.id)
- Threads: [@naqibstagram](https://www.threads.com/@naqibstagram)
- Telegram: [@kingsman1299](https://t.me/kingsman1299)
