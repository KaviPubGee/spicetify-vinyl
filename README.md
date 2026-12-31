# Vinyl for Spicetify

A photorealistic 3D animated turntable, listening room, and time-synced background lyrics experience built right inside **Spotify Desktop** via **Spicetify**.

![Vinyl for Spicetify Preview](preview.png)

## How It Works Inside Spotify
- **Click the Lyrics Button (or the Vinyl icon on Spotify's bottom playbar)**: Opens the live 3D Vinyl room directly inside Spotify's main view pane while keeping your Spotify sidebar and playbar accessible.
- **Click Fullscreen**: Expands the 3D turntable, spinning vinyl record, synced background lyrics, and Up Next album stack across your entire monitor (`100vw × 100vh`) with an auto-hiding glassmorphic transport bar.
- **3 Photorealistic 3D Scenes**:
  - **Listening Room**: Daytime golden-hour Venetian-blind sunlight & swaying plant shadows across a matte plaster wall and solid walnut credenza.
  - **After Hours**: Warm tungsten amber evening glow from a 160-segment fluted smoked-amber cloche glass lamp (with **Auto Day/Night** switching!).
  - **Turntable**: Classic top-down brushed stainless-steel plinth with an S-shaped chrome tonearm and `33` / `45` brass speed dial.
- **Live Synced Background Lyrics**: Powered by Spotify's internal `color-lyrics/v2` engine (with automatic **LRCLIB** fallback) in 3 styles: *Painted on the Wall*, *Vellum Sleeve*, or *Film Subtitles*.
- **Live "Up Next" Queue Stack**: Displays up to 5 real upcoming album covers from your Spotify queue stacked beside the turntable (or toggle to Recently Played).
- **Zero Idle GPU Overhead**: Completely unmounts its WebGL renderer whenever you close the Lyrics/Fullscreen view to browse playlists normally.

---

## Local Installation (Test Right Now)
Run the included PowerShell installer from `spicetify/`:
```powershell
powershell -ExecutionPolicy Bypass -File .\spicetify\install-spicetify.ps1
```
Or install manually:
1. Build the single-file extension bundle:
   ```bash
   npm run build:spicetify
   ```
2. Copy `spicetify/dist/vinyl.js` into `%APPDATA%\spicetify\Extensions\vinyl.js`.
3. Run:
   ```bash
   spicetify config extensions vinyl.js
   spicetify apply
   ```

---
