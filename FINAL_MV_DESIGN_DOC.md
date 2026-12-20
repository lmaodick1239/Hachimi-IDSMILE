# IDSMILE (アイディスマイル) — Final Master MV Design Document

**Project:** Hachimi Atelier — Fan-Made 2D/2.5D Motion Graphics MV  
**Track:** 《アイディスマイル (IDSMILE)》 — 25時、ナイトコードで。 × MEIKO (Music & Lyrics: とあ / Toa)  
**Tempo & Format:** 171.01 BPM · 1920×1080 @ 60fps · Deterministic HTML5 Canvas 2D/2.5D Engine  
**Workspace Root:** `hachimi/` (`hachimi/web/index.html`)

---

## 1. Executive Summary & Production Thesis

This document specifies the final implemented design of the **IDSMILE** music video. Evolved through iterative storyboarding, motion-proof testing, and live browser QA, the production merges **Design A's narrative & physical atelier materials** with **Design B's bold Japanese fashion-editorial composition and optical graphic language**, anchored by one unifying visual rule:

> **The Basting-Stitch Rule (仮縫い):**  
> In a dressmaker's atelier, the other three members' garment patterns are complete. Mizuki's pattern has something concealed and folded underneath. Getting closer pulls the thread tighter; maintaining her smile requires cutting away part of herself; and the final chorus resolves not with a fake perfect seam, but with a visibly **crooked hand-stitch** bridging the open gap so all four remain connected.

### Core Production Standards
- **Medium:** Hand-authored 2D/2.5D vector & procedural motion graphics (**70–80%**) integrated with purpose-built illustrated character poses and hero props (**20–30%**). Zero 3D engine overhead; zero AI-slideshow parallax.
- **Craft Hierarchy:** 1) Composition & framing → 2) Musical editing & 171 BPM rhythm → 3) Expressive limited character acting → 4) Physically integrated typography → 5) Tactile paper/ink/grain finishing.
- **Readability Litmus Tests:**
  - **Muted Test:** Every major turn (`hole-to-hub`, `とうせんぼ` barrier, train truth-reflection, `居 → 痛` slash, shears cut, crooked stitch) reads clearly with audio muted.
  - **Hide-Characters Test:** Toggling `Hide Characters` in the screening room proves the vector MG, garment blueprints, and kinetic typography carry the visual energy on their own.

---

## 2. Tech Stack, Technical Architecture & Screening Room

### Production Stack (How It Was Built)
| Layer | Stack / Tools | Role in Production |
|---|---|---|
| **Core Rendering Engine** | **Vanilla JavaScript (ES Modules)** + **HTML5 Canvas 2D** + native **`Path2D`** | Zero-bundler, deterministic `1920×1080 @ 60fps` renderer where every frame is a pure function `draw(ctx, t, w, h, assets)` — enabling instant scrubbing, frame-exact sync, and repeatable video exports. |
| **Vector & Typography Libraries** | Vendored **`flubber.mjs`**, **`svg-path-properties.mjs`**, **`opentype.mjs`** (`hachimi/web/vendor/`) | Arbitrary SVG-to-SVG path morphing, trim-path stroke reveals, and real vector glyph outlines extracted directly from font files (`NotoSerifCJK-Bold.ttc`, `MPLUS1p-Black.ttf`, `MPLUS1p-Thin.ttf`). |
| **Custom 2.5D & Motion Engine** | `stage25d.js`, `kinetic_type.js`, `full_mv.js` | Custom `Camera25D` perspective projection (`drawTurningCard3D`, `drawHingedFlap3D`, `drawPerspectiveGrid`), beat-locked kinetic typography primitives, and a lazy dual-buffer (`_bufA`/`_bufB`) atelier transition compositor. |
| **Hero Illustration & Prop Gen** | **Google Flow** (browser-automated workflow) | Used selectively *only* for expressive hero cast poses (generated on solid `#00FF00` green screen) and hero props (brass needle, heart pin, shears, hand+needle, vintage sewing machine). |
| **Image Baking & Alignment** | **Python 3** + **Pillow (PIL)** + **NumPy** | Automated `#00FF00` chroma-keying & green despill, BFS flood-fill cream-sheet extraction, 2px edge defringing, enclosed pocket clearing, and iris-midpoint / IPD pixel alignment across expression-swap sprites. |
| **Audio, Recording & Video Export** | **FLAC** (`idsmile_padded.flac`) + **Browser `MediaRecorder` API** (`canvas.captureStream(60)`) + **FFmpeg** (`libx264` + `aac`) | Live in-browser `.webm` proof recording from the screening room canvas, muxed via `ffmpeg` with the synced lossless FLAC track into `1080p60` H.264 `.mp4` proofs. |
| **Dev Server & Automated QA** | Custom **Python 3 `ThreadingHTTPServer`** (`serve.py`, HTTP/1.1 `206 Partial Content`) + **Node.js** (`node --check`) + **Browser Subagent** | Range-capable serving for exact Chromium FLAC seeking without snap-back, static JS syntax checks, and automated live-browser screenshot & zero-console-error verification after every edit. |

### Runtime & Module Map (`hachimi/web/`)
| Layer | Key Files | Responsibility |
|---|---|---|
| **Player & QA Shell** | `index.html`, `serve.py` | Screening Room UI with section tabs, shot jump bar, scrub bar, **Mute**, **Loop**, **Hide Characters**, and real-time 60fps **Rec Proof (`.webm`)** MediaRecorder export. Served via custom HTTP/1.1 Range-capable `serve.py` (`206 Partial Content`) for exact FLAC seeking. |
| **Master Router** | `scenes/full_mv.js` | Deterministic `drawFullMV(ctx, songTime, w, h, assets)` router mapping `songTime → choreoTime` across 14 sections (`S01`–`S14`) with a lazy dual-buffer (`_bufA`, `_bufB`) transition compositor (`iris`, `dissolve`, `wipeR`, `shutter`, `seamSplit`). |
| **Core Libraries** | `lib/score.js`, `palette.js`, `cards.js`, `kinetic_type.js`, `stage25d.js`, `svg_mg.js`, `pattern.js`, `camera.js` | 171.01 BPM beat-grid math & easing, color system, cache-busted asset loader & aspect-preserving `drawBlueprint()`, kinetic typography primitives (`drawPopLine`, `drawSlamWord`, `drawVerticalPop`, `drawWhisperLine`), 2.5D perspective projection (`Camera25D`, `drawTurningCard3D`, `drawHingedFlap3D`), vector glyph outlines, and film grain. |
| **Vector Props** | `vectors/registration_machine.js`, `pattern_book.js`, `sewing_machine.js` | Independently articulated Canvas/SVG mechanical assemblies (registration wheels, sprocket rails, brass clamps, curled corners, embroidery lines). |
| **Scene Modules** | `slice1.js`, `slice2.js`, `slice3.js`, `slice5.js`, `c1_proof.js`, `c2_labyrinth.js`, `c3_connection.js` | Pure deterministic `(ctx, t, w, h, assets)` renderers for every section of the 3-minute MV. |

### Audio & Beat-Grid Architecture
- **Master Audio:** `hachimi/web/audio/idsmile_padded.flac` (user-timed master with 1-second pre-roll pad; never overwritten).
- **171.01 BPM Rhythm Mapping:**
  - `1/4 beat (88 ms)`: Polarity/Carmine impact flashes
  - `1/2 beat (175 ms)`: Staccato typography strikes, radical flickers
  - `1 beat (351 ms)`: Mechanical clamps, stitch pulls, shutter snaps
  - `2 beats (702 ms)`: Compositional cuts & Phase 2 instrumental hits
  - `1 bar (1.40 s)` / `2 bars (2.81 s)`: Hero compositions & sustained acting holds

---

## 3. Color System & Visual Grammar

### Core Atelier Palette (`lib/palette.js`)
| Token | Hex | Function |
|---|---|---|
| `MIDNIGHT` | `#12111A` | Concealment, darkroom negative space, emotional isolation |
| `VELLUM` | `#F4EFE6` | Visible presentable self, tracing paper, sunlit keepsake |
| `CARMINE` | `#DF2E66` | Basting thread, connection, vulnerability, tension |
| `COBALT` | `#2C4C8A` | Nightcord, twilight sky, blueprint ink |
| `BRASS` | `#C6A35C` | Mechanisms holding the secret shut (heart pin, clasps, rails, shears) |

### Official 25-ji / Niigo Canon Member Colors
| Member / Unit | Token | Hex |
|---|---|---|
| **25-ji Unit** | `NIIGO_UNIT` | `#884499` |
| **Kanade (宵崎奏)** | `NIIGO_KANADE` | `#BB6588` |
| **Mafuyu (朝比奈まふゆ)** | `NIIGO_MAFUYU` | `#8889CC` |
| **Ena (東雲絵名)** | `NIIGO_ENA` | `#CCAA87` |
| **Mizuki (暁山瑞希)** | `NIIGO_MIZUKI` | `#E4A8CA` |

---

## 4. Complete 14-Section Shot-by-Shot Specification

### S01 · Pre-Roll, Opening 「仮縫い / BASTING」 & Verse 1A (`-1:00` → `0:17.25` · `slice1.js`)
- **`K00` (`-1.00–0.00s` · 3-Beat Film-Leader Pre-Roll):** Midnight atelier slate (`25:00 NIGHTCORD // ATELIER REEL 01` · `仮縫い` · `COUNT 03→02→01`), corner brass crop-marks, contracting Brass leader arc onto the iris-revealed gleaming brass needle eye (`x=1360, y=540`), Carmine thread whipping through the eye, and Beat -1 metallic glint + tension sightline launching into Beat 0.
- **`K01–K06` (`0:00.00–0:04.21` · Mechanical Montage):**
  - `K01`: Macro brass needle & Carmine thread whipping taut across 1920px on Beat 0.
  - `K02`: Match-cut from needle eye to Mizuki's macro eye with a single crisp blink and white registration marks.
  - `K03`: Four anatomically real garment patterns slamming down (3 aligned, 4th misaligned).
  - `K04`: Overhead fingertips folding a concealed dark crease underneath vellum with Carmine thread slipping inside.
  - `K05`: 88ms Carmine impact flash → hero brass heart safety pin piercing the fold.
  - `K06`: Full-bleed heart pin inside a circular Brass bezel as radiating threads distort the pattern.
- **`K07–K08` (`0:04.21–0:06.35` · Title & Loose Thread):** Custom `アイディスマイル` wordmark intersecting portrait & pattern pieces + editorial heading credits (`25時、ナイトコードで。 × MEIKO`, `とあ (Toa)`, `HACHIMI ATELIER`). Everything halts on `K08`'s perfect smile as one loose Carmine thread slips out and becomes `交わる線と線`.
- **`K09–K12` (`0:06.35–0:17.25` · Verse 1A Editorial):**
  - `K09` (`交わる線と線`): Macro eye reflecting intersecting threads + triangulating drafting axes.
  - `K10` (`着飾る大好きな アレコレソレ`): Foreshortened reaching hand interacting physically with ribbon and 3 die-cut notched hanging garment tags (`ITEM // 01–03`).
  - `K11` (`そう いつだって`): 80% Midnight negative space; motionless small Mizuki in a diagonal Vellum light beam beneath the 3 friends' barely visible suspended blueprints.
  - `K12` (`譲れないアイデンティティ`): 3-panel dressmaker's fitting mirror, assertive direct-to-camera portrait with chromatic double-exposure silhouette, concentric Brass fingerprint arcs, and sewn-in `GARMENT ID // LABEL` (`SIZE: [S][M][L]` slashed out → `FIT : UNALTERABLE`).
  - `16.50–17.25s`: Exact FLAC silence pocket — single vertical Carmine thread & Brass pinpoint.

### S02 · Verse 1B (`0:17.25–0:35.75` · `slice5.js`)
- **`V1B-1` (`17.25–21.07s` · `重なる円と円`):** Four Niigo compass circles appear on beat; Kanade & Mafuyu recede while Ena (left) and Mizuki (right) expand smoothly as the Brass diagonal seam draws down and Cobalt-Midnight / Rose-Vellum wipe outward from the seam.
- **`V1B-2` (`21.07–25.23s` · `深まる多分もっと / FACE TO FACE`):** True eye-level confrontation between Ena (`#CCAA87`, Cobalt-Midnight left) and Mizuki (`#E4A8CA`, Rose-Vellum right) locked across the diagonal Brass seam by a horizontal Carmine gaze line and bold lower-third `FACE ◆ TO ◆ FACE` ribbon. Closes via horizontal Midnight shutter jaws into `V1B-3`.
- **`V1B-3` (`25.23–27.18s` · `ねぇ いつだって`):** Horizontal eye-slit sliced vertically by a Carmine stitch that shifts to `x=1080` to become `V1B-4`'s wall.
- **`V1B-4` (`27.18–30.41s` · `飛び越えられないマイノリティ`):** 3 Midnight ruler slabs slam down; 21 conforming majority circles face 1 isolated Carmine circle; `マイノリティ` is physically cleaved & vertically offset across `x=1080`; subtle secret hint via `PATTERN SPEC // NO. 04` (`CLASS: [A][B][?]` · `FOLD CONCEALED UNDER SEAM`) and dark pinned fold corner.
- **`V1B-5–V1B-6` (`30.41–35.75s` · `進めない行き止まりでも / 繋いでたいから`):** Closing ruler walls narrow around Mizuki before a motivated push-in carries the Carmine thread straight into Chorus 1's clasp.

### S03 & S04 · Pre-Chorus 1 & Chorus 1: 「重なる / OVERLAP」 (`0:35.75–1:01.50` · `c1_proof.js`)
- **`M1` (`35.75–38.35s` · `外せない 秘め事`):** Mizuki hesitating over her clasp cross-dissolves to the brightly lit Brass Heart Pin as 4 Niigo threads pull taut into a centered brass aperture ring.
- **`M2` (`38.35–38.95s` · Hole-to-Hub Match Cut):** Camera physically zooms through the punched hole (`r=34`), flipping its bore directly into the Registration Machine's center hub.
- **`M3` (`38.95–42.56s` · `惹かれあって 存在 映すセカイ`):** 4 Niigo-tinted stained-glass plates with unified paper-embedded cast poses and unstretched blueprints lock around the hub, illuminating delicate dress embroidery; at `42.30s` the bottom-right brass clamp pops open and Mizuki's plate corner curls up on a Carmine snag.
- **`M4` (`42.56–45.06s` · `共鳴らせたなら`):** The snag physically tears the top and bottom plates apart along a 168px Midnight waist chasm with racing Brass basting stitches.
- **`M5` (`45.06–51.05s` · `このままで 居られるかな`):** Left Cobalt panel shows Kanade, Mafuyu, and Ena clearly lit while Mizuki's sunlit right plate slips away across a widening gap linked by a taut Carmine thread; at `48.20s` her expression snaps from bright to strained.
- **`M6` (`51.05–56.50s` · `淡い期待にとうせんぼ / 塞いで曖昧 知らん顔`):** Translucent frosted vellum barrier sweeps boldly leftward across Ena and Mafuyu (softly occluding them behind tracing paper), sealed by a vertical Brass rail and Carmine basting stitch while Mizuki holds her strained smile in front.
- **`M7` (`56.50–61.50s` · `こうやって繋いでいられるなら`):** Gentle cinematic push-in across 4 unstretched Niigo plates woven front-and-back by a background Brass ribbon and foreground wavy Carmine + white basting-stitch ribbon.

### S05 · Chorus 1 Tag (`1:01.50–1:04.75` · `slice5.js`)
- **`居たい → 痛い のどっちだ`:** Pixel-locked `たい` stays frozen while a diagonal Carmine slash mutates `居` into `痛` on a full-canvas Vellum → Midnight polarity flip, flickering `居 ↔ 痛` on 8th-notes before horizontal letterbox jaws close into Verse 2A.

### S06 · Verse 2 & Twilight Commuter Train (`1:04.75–1:22.75` · `slice5.js`)
- **`V2A` (`64.75–68.23s` · `手探り 手繰り寄せても`):** Panoramic Midnight viewfinder slit yanking closer on every kick with scrolling Brass tailor-tape ticks and folding hands pulling taut Carmine thread.
- **`V2B` (`68.23–72.22s` · `繰り返し 絡まるの気持ちの糸`):** Diagonal split-screen (macro eye vs. hands on blueprint) overlaid with an escalating 10-line cat's-cradle thread web snapping on half-beats.
- **`V2C` (`72.22–74.27s` · `ねぇ いつだって`):** Stark Vellum inversion drop with vertical typography flanking an expanding Midnight center seam.
- **`V2D-1` (`74.27–77.39s` · `諦めたままのディスタンス`):** Wide twilight commuter train booth with parallax dusk skyline & glowing apartment windows, rushing poles, catenary wires, overhead grab-rail + 6 swaying triangular hand-straps (`つり革`), commuter bench seatback, normalized head scales across all 4 members (Mizuki seated wistfully on right), and a stretching Brass measuring tape with live `cm` readout (`12.0 → 180.0 cm`).
- **`V2D-2` (`77.39–81.10s` · `キリのない振りはしても`):** **Twilight Train Window Truth-Reflection** — Right cabin interior shows Mizuki holding her bright fake smile; left dark train glass shows her mirrored strained → breaking reflection with repeating ghost-echo trails and diagonal glass glare, linked eye-to-eye across the mullion by a dashed Carmine line.
- **`V2E` (`81.10–82.75s` · `繋いでたいから`):** Carmine thread shoots to the bottom-right corner and snags it upward, handing off seamlessly to Chorus 2 `L1`.

### S07 & S08 · Pre-Chorus 2 & Chorus 2: 「隠れる / HIDE」 (`1:22.75–1:48.50` · `c2_labyrinth.js`)
- **`L1` (`82.75–86.00s` · `外さない 秘め事`):** Bottom-right vellum corner peels wide open, pushing the camera into the dark atelier where Mizuki's eye watches from shadow.
- **`L2` (`86.00–92.10s` · `巡り会って 存在 繋ぐセカイ / 共鳴らせたなら`):** 4-bay atelier curtain theatre on a continuous overhead Brass gallery rail (`y=68`). Three friends' curtains slide open; Mizuki's curtain slides shut, then parts along a vertical slit into `L3`.
- **`L3` (`92.10–98.09s` · `ねぇこのままで / ままでいられるかな`):** Full-height sunlit atelier fitting-room mirror framed by two heavy Midnight-Cobalt blueprint pattern curtains with sliding Brass rings and Carmine hems physically drawing shut around Mizuki as her smile shifts to strained (`95.10s`).
- **`L4` (`98.09–108.50s` · `思い余って 隠れんぼ / 迷って 混在 メランコリー`):** 4 full-height stencil blinds slam down with giant **`隠・れ・ん・ぼ`** letterforms punched out as transparent windows revealing Mizuki's over-the-shoulder "shh" pose (`mizuki_c2_peek_back`). Followed by 3-beat graphic splits culminating in a diagonal eye-slit & chromatic-split **`メランコリー`** poster hit.

### S09 & S10 · Bridge Pt 1 & Pt 2 (`1:48.50–2:05.50` · `slice5.js` & `slice2.js`)
- **`Bridge Pt 1` (`108.50–116.00s` · `縫い合わせて / 編み合わせて / 繕ってさ 何が出来るだろう`):** Smooth 60fps eased Carmine cross-stitches pull two opposing blueprint sheets and split-word lyrics together across a narrowing Midnight seam that glows hot at `115.40s`.
- **`Bridge Pt 2` (`116.00–125.50s` · `切り取って 笑って / 距離とって 笑えるけど / 笑えてるけど`):** The signature spectacle saved from the opening — darkroom cutting mat, upward-pointing illustrated shears (`outro_shears.png`) slicing Mizuki's pinned portrait card cleanly in two, live Brass caliper chasm (`0.0 → 42.0 cm`), and breaking-smile close-up where the taut Carmine thread snaps and recoils at `124.95s`.

### S11 · Instrumental Break (`2:05.50–2:23.25` · `slice5.js`)
- **Runway Ticker Rails:** Counter-scrolling monospace editorial tickers embedded inside top/bottom 171 BPM Brass tailor-tape rails.
- **Phase 1 (`125.50–131.50s`):** Brass drafting astrolabe, 12-card 2.5D orbiting blueprint gallery ring around a central pulsing Brass Heart Pin hub, outlined `IDSMILE` ghost wordmark, and 4 Niigo corner motif callouts (`01 // 交わる` … `04 // 切り取る`).
- **Phase 2 (`131.50–137.50s` · 8 Unique 2-Beat Editorial Hits):**
  - Hit 0: Illustrated sewing machine + `STITCH` / `01 // LOCKSTITCH`
  - Hit 1: Cobalt/Vellum blueprint slash + French-curve arcs + vertical `型紙` / `PATTERN`
  - Hit 2: **4-Strip Diagonal High-Fashion Niigo Spread** (Midnight-to-Niigo gradients, vertical Kanji watermarks, close-up portraits, `25:00 // NIGHTCORD` sash)
  - Hit 3: Clean macro eye + radiating Carmine thread loom & Brass viewfinder iris
  - Hit 4: Illustrated shears + fanning pattern strips + `切り取る` / `CUT // 05`
  - Hit 5: Tilted `IDSMILE` / `アイディスマイル` fashion-spread typography waterfall
  - Hit 6: Macro folding hands + pinching Brass calipers + vertical `秘め事` / `仮縫い`
  - Hit 7: Plunging illustrated hand & needle + `繋ぐ` / `CONNECT`
- **Phase 3 (`137.50–143.25s`):** 2.5D camera dolly with **smooth near-plane card fading** (`nearFade`, zero clipping) and continuous gallery dissolve (`141.35–142.75s`) as `仮縫いの境界へ` → `滲みだす、境界。` and the vertical C-Section chalk line emerge.

### S12 · C-Section: 「滲みだした境界」 (`2:23.25–2:32.25` · `slice3.js`)
- **`143.25–149.94s`:** Zero-kick 2.35:1 Midnight letterbox. A stark chalk boundary divides Mizuki (eyes closed) from Ena; as Mizuki opens her eyes unmasked, the boundary softens and dissolves into a warm rose-gold veil reaching across to Ena.
- **`149.94–152.25s` (`もうこのままじゃ ままじゃ`):** Full-bleed vignetted Brass Heart Pin → exact `2:31.25` dead-stop silence metallic glint unclasps the pin and draws the center Brass book-hinge for Final Chorus.

### S13 · Final Chorus: 「繋がる / CONNECTION」 (`2:32.25–2:56.25` · `c3_connection.js`)
- **`F1` (`152.25–156.00s` · `想いあって 存在 映すセカイ`):** 3D Y-hinged Midnight/Brass book flaps swing open into a luminous sunlit atelier with 4 Niigo-framed unfolding blueprints, diagonal golden-hour sunbeams, all 4 expressive members evenly spaced with uncropped dresses, and **4 braided Niigo ribbons + beat-pulsing Carmine weave + 6 brass glint diamonds**.
- **`F2` (`156.00–158.50s` · `共鳴らせたなら`):** Golden-hour 4-ribbon Niigo resonance burst converging on a central embroidery star-knot with pulsing concentric rings.
- **`F3` (`158.50–164.33s` · `ねぇ このままで / ままで 居られるかな`):** Panoramic sunlit 4-member ensemble backed by a glowing dashed embroidery crest, background Brass/Lavender ribbons behind shoulders, and a foreground double-helix Carmine + Rose-Gold silk ribbon with white dashed basting stitch.
- **`F4` (`164.33–170.16s` · `淡い期待にとうせんぼ / 塞いで曖昧 知らん顔`):** Large (`1.62×`) 4-piece pattern composition on the dark atelier table where Piece IV (Mizuki) stops visibly short. The illustrated hand + brass needle (`fc_hand_needle.png` with pixel-matched extended cardigan sleeve, warm task-lamp halo, and live trailing Carmine thread from the needle's eye) sews 8 visibly crooked Carmine hand-stitches across the open gap.
- **`F5` (`170.16–176.25s` · `こうやって繋いでいられるなら`):** Smooth pullback (`1.62× → 1.24×`) crossfading from Midnight into a warm sunlit keepsake frame bordered by hand-sewn Carmine basting stitches, leaving the crooked stitch bare and unmistakable.

### S14 · Outro Coda & Credits (`2:56.25–3:05.63` · `slice5.js`)
- **`176.25–180.65s`:** Quiet Carmine stitch & Brass-lit knot binding `居たい` and `痛い` as the final chord decays.
- **`180.65–185.63s`:** 5-second Midnight editorial credits screen framed by 4-corner Brass registration crosshairs and faint blueprint watermark.

---

## 5. Asset Pipeline & Quality Assurance Standards

- **58 Baked Assets (`hachimi/art/baked/`):**
  - **Google Flow (Hero Poses & Props Only):** Expressive cast poses generated on solid `#00FF00` chroma-key green (`mizuki_v1b_reach_forward`, `mizuki_v2_train_window`, `mizuki_c2_peek_back`, `mizuki_fc_embrace_warm`, `mafuyu_gentle_side`, `kanade_reaching_soft`) + hero props (`p0_macro_needle`, `p0_heart_pin`, `fc_hand_needle`, `fc_sewing_machine`, `outro_shears`, `p0_title_wordmark`).
  - **Defringing & Cleanup:** `#00FF00` despill (`G <= max(R, B) + 4`), interior hole keying (`fc_sewing_machine`), full-width re-extraction + 2px defringing + enclosed hair-pocket cleanup (`cast_ena`), and PNG cache-busting (`?v=10` in `cards.js`).
- **Geometric & Scale Integrity:**
  - All `pat_*_cobalt.png` sheets (~0.51 aspect) render strictly via `drawBlueprint()` or aspect-preserving 3D card projection — zero stretching.
  - Legacy pre-baked `c1_plate_*` images retired from active scenes.
  - Expression-swap set (`s2_smile_bright`, `s2_smile_strained`, `s2_smile_breaking`) pixel-aligned by iris midpoint and inter-pupillary distance for zero jump/scale shift on alternating cuts.
  - Head-scale normalization enforced across all multi-character ensembles (`cast_ena` ~17% head ratio, 3/4 poses ~24%, `mizuki_v2_train_window` ~35%, close-ups ~42%).
- **Verification Artifacts:** Real-time 60fps H.264 proof exported to `hachimi/work/c1_hole_to_hub_proof.mp4` (`6.1 MB`, synced FLAC audio); live browser QA verified at 0 console errors across all 14 sections.
