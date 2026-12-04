# PYAAR.EXE — 3rd Stage (Combined Phase 2 + Phase 3)

A cinematic, responsive digital universe built with Three.js, Vite, Express, Socket.IO and GSAP. This package combines the 3D universe foundation with the full room experience and production deployment setup.

## Included

- Skippable animated boot screen and progress indicator
- Three.js WebGL fantasy universe: floating islands, heart portal, stars, moon, animated particles, waterfalls and camera movement
- Local bundled castle fallback model; no remote model host required at runtime
- Memory Garden cards with local image placeholders and editable captions
- Letter Room with a typewriter reveal and editable text in `src/content.js`
- Surprise Room with gift reveal and canvas confetti
- Responsive glass navigation, mobile menu, active section tracking
- Optional sound interaction (no autoplay), reduced-glow toggle and reduced-motion support
- Express + Socket.IO same-origin server, online presence and ephemeral rate-limited reaction event foundation
- Health endpoint, basic response security headers and Render-compatible production serving
- LAN preview support on a trusted local network

## Run on Windows

1. Install Node.js 20 LTS or newer.
2. Extract `3rd-stage.zip`.
3. Open the extracted `PYAAR-EXE-3rd-Stage` folder.
4. In the folder address bar type `cmd` and press Enter.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open `http://localhost:3000`.

Stop the server with `Ctrl + C`.

## Production / Render

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Set `NODE_ENV=production` in the Render environment if it is not set automatically.
- No static-site mode: use a **Web Service**, because Express and Socket.IO need a running Node server.
- The server listens on `0.0.0.0` and uses `process.env.PORT`.

For a local production check:

```bash
npm install
npm run build
npm start
```

## Personalize content

- Letter and memory captions: `src/content.js`
- Memory images: put authorized images in `public/assets/memories/` using `memory-01.jpg`, `memory-02.jpg`, `memory-03.jpg`, or edit the paths in `src/content.js`.
- Do not add private photos or personal details unless you have permission to share them.

## LAN preview

Run `npm run dev` on your PC, find its local IPv4 address with `ipconfig`, then on another device on the same trusted Wi-Fi open `http://YOUR-PC-IP:3000`. Allow Node.js through Windows Firewall for private networks if prompted. This is local-network access, not public hosting.

## Asset note

The bundled castle fallback and procedural Three.js world work without third-party model hosting. Kenney Castle Kit, Nature Kit and Platformer Kit are listed as CC0 on their official pages, but the optional ZIP packs are **not bundled** in this archive. Their official pages and the exact asset note are in `public/assets/models/LICENSES.txt`.

## Notes / limits

- Socket.IO presence is temporary and in-memory; it is not a persistent user database.
- The reaction event is a backend foundation and is not presented as a permanent public message wall.
- This package does not implement account authentication or private-user authorization. Keep sensitive/private photos out of a public deployment unless you add an authentication layer first.
- Build dependencies are declared in `package.json`; run `npm install` on your machine before starting.
