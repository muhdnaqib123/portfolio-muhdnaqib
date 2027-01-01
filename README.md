# muhdnaqib.my.id

Portfolio Muhd Naqib Danial. Peti besi di Paris waktu malam: satu gerakan scroll memusing dail ke satu nombor, dan setiap nombor ialah satu projek. Selepas hentian terakhir, halaman bersambung ke butiran setiap projek.

Live: https://muhdnaqib.my.id (GitHub Pages, CNAME)

- `index.html`: gaya dan butiran penuh setiap projek (versi biasa jika JavaScript tiada).
- `besi.js`: scroll, dail, petak, pintu, lampu suluh dan bunyi. Teks pendek pada peti besi ada dalam `TEKS`.
- `besi/`: lapisan yang dirender dalam Blender dan klip video. `alat/peti_besi.py` merender semula (`pip install bpy`).
- `bunyi/`: bunyi klik dan pintu.
- `lagu.mp3`: lagu latar (Cambrioleur, Mathieu Lamboley). Mula selepas ketikan pertama; ikon pembesar suara ingat pilihan.

Cuba di komputer: `python3 -m http.server`, kemudian buka http://localhost:8000. Tiada langkah build.
- `catur.js`: papan catur 3D (ganti senarai projek). Sumber dalam `alat/catur.src.js`; arahan bina di baris atas fail itu.
