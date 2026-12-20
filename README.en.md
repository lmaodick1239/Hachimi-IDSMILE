<p align="center">
  <img src="docs/images/cover.jpg" alt="IDSMILE MV Cover: Midnight & Vellum editorial split with stitched wordmark and Mizuki" width="100%">
</p>

<h1 align="center">Hachimi-IDSMILE</h1>

<p align="center">
  <b>Complete Real-Time 2D/2.5D Motion-Graphics MV Project for 《アイディスマイル (IDSMILE)》</b><br>
  70–80% hand-coded Canvas/SVG choreography, garment mechanics, and kinetic typography; image generation used strictly for hero character poses and key props.
</p>

<p align="center">
  <a href="README.md">简体中文</a> · English
</p>

<p align="center">
  <img alt="Canvas 2D + 2.5D" src="https://img.shields.io/badge/render-Canvas%202D%20%2B%202.5D-df2e66">
  <img alt="Vanilla ES Modules" src="https://img.shields.io/badge/JS-ES%20Modules-2c4c8a">
  <img alt="Python 3" src="https://img.shields.io/badge/Python-3-3776ab">
  <img alt="1920x1080 60fps" src="https://img.shields.io/badge/1920%C3%971080-60fps-12111a">
</p>

<p align="center">
  Music &amp; Lyrics <b>とあ (Toa)</b> · Vocals <b>25時、ナイトコードで。 × MEIKO</b><br>
  MV <b>Hachimi Atelier</b> × <b>Hachimi (哈基米 / Gemini)</b>
</p>

<p align="center">
  <a href="#preview">Preview</a> ·
  <a href="#what-this-mv-is-about">Concept</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#running-locally">Running Locally</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="#inspirations--credits">Inspirations</a>
</p>

---

## Preview

<table>
  <tr>
    <td width="33%"><img src="docs/images/loop_opening.webp" alt="Opening: Macro brass needle pulling carmine basting thread taut"></td>
    <td width="33%"><img src="docs/images/loop_chorus1.webp" alt="Chorus 1: Hole-to-hub match cut into the 4-plate registration lightbox"></td>
    <td width="33%"><img src="docs/images/loop_final.webp" alt="Final Chorus: Hand sewing crooked carmine stitches across the open gap"></td>
  </tr>
  <tr>
    <td align="center"><sub>Opening 「仮縫い」: Needle eye &amp; concealed fold</sub></td>
    <td align="center"><sub>Chorus 1 「重なる」: Hole-to-hub cut &amp; 4-plate lock</sub></td>
    <td align="center"><sub>Final Chorus 「繋がる」: Crooked hand-stitch across the gap</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/stills_grid.jpg" alt="9-panel stills grid from the finished IDSMILE MV" width="100%">
</p>

> ~3 min 00 sec · 1920 × 1080 · 171.01 BPM · 14 continuous sections · 58 baked assets · Interactive 60fps browser screening room

---

## What This MV Is About

Set inside a dressmaker's atelier, this MV tells Akiyama Mizuki's *Secret Distance* story through a single governing craft rule—**「仮縫い (Basting Stitch)」**:

- The other three members' garment patterns are complete; Mizuki's pattern has something concealed and folded underneath.
- Getting closer pulls the thread tighter; maintaining her smile requires cutting away part of herself (`切り取って 笑って`).
- **Three genuinely distinct choruses:**
  1. **Chorus 1 「重なる / Overlap」:** A camera-through-hole match cut into a 4-color registration lightbox; when Mizuki's corner snags and tears, she sweeps a **frosted translucent vellum barrier (`とうせんぼ`)** across her friends—close enough to see their silhouettes, blurred enough to hide the truth.
  2. **Chorus 2 「隠れる / Hide」:** Heavy Midnight-Cobalt blueprint curtains on an overhead brass rail draw shut around her, followed by giant stenciled **`隠・れ・ん・ぼ`** blinds punched out to reveal her hiding behind the letterforms.
  3. **Final Chorus 「繋がる / Connection」:** A sunlit atelier with braided 4-color Niigo ribbons resolves onto the four pattern pieces—where Piece IV **still stops visibly short**, bridged by an illustrated hand sewing **visibly crooked Carmine hand-stitches** across the open gap (`こうやって繋いでいられるなら`).

---

## Tech Stack

| Layer | Stack / Tools | Role |
|---|---|---|
| **Core Renderer** | **Vanilla ES Modules JS** + **HTML5 Canvas 2D** + native **`Path2D`** | Zero-bundler deterministic `draw(ctx, t, w, h, assets)` renderer at `1920×1080 @ 60fps` with instant scrubbing. |
| **Vector & Typography** | Vendored **`flubber.mjs`**, **`svg-path-properties.mjs`**, **`opentype.mjs`** | Arbitrary SVG path morphing, trim-path stroke reveals, vector glyph outlines (`NotoSerifCJK-Bold` / `MPLUS1p`), and beat-locked kinetic type. |
| **2.5D & Transitions** | `stage25d.js`, `kinetic_type.js`, `full_mv.js` | Custom `Camera25D` perspective projection (3D orbiting card ring, hinged book flaps) and dual-buffer atelier transition compositor. |
| **Assets & Baking** | **Google Flow** (`#00FF00` green screen) + **Python 3 / Pillow / NumPy** | Hero cast poses & props only; Python scripts handle `#00FF00` despill, 2px edge defringing, enclosed pocket cleanup, and iris-midpoint pixel alignment. |
| **Audio, Recording & QA** | Custom **Python HTTP/1.1 Range server** (`serve.py`) + **`MediaRecorder` API** + **FFmpeg** | `206 Partial Content` for exact FLAC seeking, one-click `.webm` proof recording, and `libx264`/`aac` MP4 muxing. |

---

## Running Locally

> **Audio Note:** Commercial audio is excluded from this repository. Place your own lossless FLAC of *IDSMILE* (`171.01 BPM`) at `web/audio/idsmile_padded.flac` (with 1.0s pre-roll pad) or `web/audio/idsmile_master.flac`.

```bash
# 1. Start the Range-capable HTTP/1.1 local server from the repo root
python3 web/serve.py 8765

# 2. Open the Screening Room in your browser
# http://localhost:8765/web/
```

Screening Room controls include **Mute** (silent readability check), **Hide Characters** (tests whether the 70–80% vector MG stands on its own), **Loop**, and **Rec Proof (.webm)**.

---

## Documentation

- [FINAL_MV_DESIGN_DOC.md](FINAL_MV_DESIGN_DOC.md) — Complete 14-section master design specification & architecture
- [ART_DIRECTION_AND_MOTIFS_BILINGUAL.md](ART_DIRECTION_AND_MOTIFS_BILINGUAL.md) — Art direction, motifs, philosophy & tech stack (English & Simplified Chinese)
- [VIEWER_INTRODUCTION_BILINGUAL.md](VIEWER_INTRODUCTION_BILINGUAL.md) — Spoiler-free viewer's note (English & Simplified Chinese)
- [USER_DESIGN_IDEAS.md](USER_DESIGN_IDEAS.md) — Consolidated creative direction & iteration notes
- [MY_MV_DESIGN_FLOW.md](MY_MV_DESIGN_FLOW.md) — Motion rhythm & cinematography guide

---

## Inspirations & Credits

Deeply inspired by:
- **RepressedAlliance** open-source MV suite: [Opus5.5-MeltDown](https://github.com/RepressedAlliance/Opus5.5-MeltDown) · [CurlewCornice-YoungGirlA](https://github.com/RepressedAlliance/CurlewCornice-YoungGirlA) · [Fable5.2-Kokoro](https://github.com/RepressedAlliance/Fable5.2-Kokoro) · [CurlewCornice-LostOnesWeeping](https://github.com/RepressedAlliance/CurlewCornice-LostOnesWeeping)
- **Nyankomintsu**: [world-execute-me-lyric-mv](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)
- Original song & characters belong to **Toa (とあ)** and **SEGA / Colorful Palette / Crypton Future Media**. Fan-made non-commercial project.
