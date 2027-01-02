# muhdnaqib.my.id

Muhd Naqib Danial's portfolio. An iron safe in Paris at night: each scroll step turns the dial to a number, and each number is a project. After the last stop, the page continues into the full details of every project.

Live: https://muhdnaqib.my.id (GitHub Pages, CNAME)

- `index.html`: styles and full details of every project (the regular version when JavaScript is off).
- `besi.js`: scrolling, dial, compartment, door, flashlight and sound. The short text on the safe lives in `TEKS`.
- `besi/`: layers rendered in Blender, plus video clips. `alat/peti_besi.py` re-renders them (`pip install bpy`).
- `bunyi/`: click and door sounds.
- `lagu.mp3`: background music (Cambrioleur, Mathieu Lamboley). Starts on page load, or on the first user gesture if the browser blocks autoplay. The speaker icon remembers your choice.

Try it locally: `python3 -m http.server`, then open http://localhost:8000. No build step.
- `catur.js`: 3D chessboard (replaces the project list). Source is in `alat/catur.src.js`; build instructions are at the top of that file.
