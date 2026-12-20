# IDSMILE MV — Consolidated User Design Ideas & Creative Direction

This document distills all creative direction, critiques, visual rules, pipeline preferences, and scene-level decisions provided throughout the production of **《アイディスマイル (IDSMILE)》** (`hachimi/`).

---

## 1. Core Creative Vision & References

- **Target Medium:** Pure **2D / 2.5D handcrafted motion-graphics MV (手書 / MG動畫 / Vocaloid PV向)** — *not* 3D (too token-heavy), and *not* an AI-illustrated slideshow with parallax.
- **Primary Style References:**
  - *RepressedAlliance* suite: `Opus5.5-MeltDown`, `CurlewCornice-YoungGirlA`, `Fable5.2-Kokoro`, `CurlewCornice-LostOnesWeeping`
  - `Nyankomintsu/world-execute-me-lyric-mv` (for kinetic lyric timing & graphic choreography)
  - High-craft Bilibili MG animations & Japanese fashion editorial spreads
- **Authorship Rule:** Aim for roughly **70–80% authored vector/procedural motion graphics & typography** and **20–30% purpose-built character illustration**.
- **The Litmus Test:**
  > **The MV must still be visually fascinating even when character PNGs are hidden, and readable on first viewing even with the sound muted.**
- **Hierarchy of Craft (in strict priority order):**
  1. **Composition & framing** (every hero frame should stand alone as an MV cover)
  2. **Editing & musical synchronization** (171 BPM rhythm drives *when* attention moves)
  3. **Character acting & posture** (deliberate expression/gesture shifts, not constant bobbing)
  4. **Typography** (art-directed into the scene, never generic subtitles)
  5. **Material & texture effects** (paper, ink, grain support the frame—never rescue a weak layout)

---

## 2. Central Narrative Rule: The Basting-Stitch Metaphor

Do not dilute the MV with competing metaphors. One physical rule carries the entire three minutes:

1. **The Atelier World:** Keep Design A's dressmaker's atelier and physical materials, paired with Design B's bold fashion-editorial graphic confidence and optical overprinting.
2. **The Concealed Fold:** The other three members' garment patterns are finished; Mizuki's pattern has something folded underneath.
3. **Tension & Distance:** Getting closer pulls the thread tighter. Maintaining her smile requires cutting away part of herself.
4. **The Payoff:** The final chorus does **not** force a fake perfect alignment—instead, a visibly **crooked hand-stitch** bridges the open gap, connecting everyone despite the secret distance.
5. **Foreshadow, Don't Spend Early:** Reserve the cropped-smile & giant shears spectacle for `切り取って 笑って` (`1:56`). The opening should foreshadow the cutting so rewatching reveals what the viewer was looking at.

---

## 3. Color System & Narrative Roles

### Core Atelier Palette
| Color | Hex | Narrative Meaning |
|---|---|---|
| **Midnight Ink** | `#12111A` | Concealment, negative space, darkroom silence |
| **Vellum** | `#F4EFE6` | The visible, presentable self; tracing paper |
| **Carmine** | `#DF2E66` | Connection, tension, vulnerability, basting thread |
| **Cobalt** | `#2C4C8A` | Nightcord, companionship, twilight |
| **Brass** | `#C6A35C` | The mechanism holding the secret shut (pins, clasps, rails) |

- **Discipline:** Do *not* spread all five colors evenly across every shot. Let individual shots be overwhelmingly Midnight, overwhelmingly Carmine, or overwhelmingly Vellum for dramatic contrast.

### Official 25-ji / Nightcord Canon Member Colors
| Member / Unit | Hex | RGB |
|---|---|---|
| **25-ji Unit** | `#884499` | `(136, 68, 153)` |
| **Kanade** | `#BB6588` | `(187, 101, 136)` |
| **Mafuyu** | `#8889CC` | `(136, 137, 204)` |
| **Ena** | `#CCAA87` | `(204, 170, 135)` |
| **Mizuki** | `#E4A8CA` | `(228, 168, 202)` |

---

## 4. Camera Language, Rhythm & Anti-Clutter Rules

### Three Distinct Camera Modes
- **Macro:** Needle, thread, eye, mouth, brass clasp — intimate and uncomfortable.
- **Editorial:** Bold portrait crops, oversized type, aggressive negative space — fashionable and performative.
- **Overhead / Stage:** The four pattern pieces and their physical relationships — narrative clarity.

### 171 BPM Visual Rhythm
| Musical Duration | Approx. Time | Visual Application |
|---|---:|---|
| 1/4 beat | 88 ms | Impact frames, ink/color polarity flashes |
| 1/2 beat | 175 ms | Snaps, typography strikes |
| 1 beat | 351 ms | Mechanical actions |
| 2 beats | 702 ms | Compositional cuts |
| 1 bar | 1.40 s | Hero compositions |
| 2 bars | 2.81 s | Emotional acting shots |

### Anti-Clutter & Transition Principles
- **Remove corner "Claude-ism" HUD labels:** No gratuitous metadata/titles parked in corners.
- **Don't over-instrument:** Rails, gears, rulers, borders, and blueprint grids should only appear when they change the story or guide the eye. Strip decorative chrome that competes with the main action.
- **No unmotivated motion:** Avoid constant floating, random camera shake, arbitrary particle confetti, or aimless sliding characters (`不明所以` movement). Deliberate stillness surrounded by intentional motion hits harder.
- **Motivated, smooth transitions:** Every section boundary needs anticipation, impact, and follow-through (match cuts, continuous object/thread trajectories, expanding seams, curtain/shutter wipes)—never abrupt hard pops or jarring color jumps.
- **Prove it in motion:** Static contact sheets don't prove readability at 171 BPM. Render real-time playable video proofs with synced audio and test both with sound on and **muted**.

---

## 5. Typography Direction

- Lyrics should **pop in on beat**, not sit pre-rendered on screen.
- Typography must **participate in the physical scene**:
  - `交わる線と線` — strokes extend into intersecting drafting lines.
  - `着飾る` — lettering drapes like layered fabric.
  - `アレ・コレ・ソレ` — three die-cut hanging garment tags tethered to Mizuki's hand.
  - `そう いつだって` — whisper-thin vertical lettering surrounded by dark silence.
  - `譲れない / アイデンティティ` — heavy lettering resisting displacement, physically interrupted by Mizuki.
  - `マイノリティ` — physically cleaved & shifted across a seam-allowance wall.
  - `居たい → 痛い` — pixel-locked `たい` while the left radical slashes and mutates.
- Keep text **high-contrast and legible** (never washed out against busy portraits), and cut redundant text badges that clutter strong macro shots (e.g., no `SECRET / DISTANCE` over the macro eye, no redundant `アイディスマイル` badge over the Phase 3 dolly).

---

## 6. Section-by-Section Design Decisions

### Pre-Roll & Opening: 「仮縫い / BASTING」 (`-1:00` → `0:06.35`)
- **1-Second Audio Pre-Roll (`-1.00–0.00s`):** Don't leave it bare—build a 3-beat atelier film-leader countdown contracting onto the gleaming brass needle eye with a rising Carmine sightline into Beat 0.
- **0:00–0:06.35 Montage:** Manufacturing a perfect appearance without explaining it:
  1. Extreme macro brass needle & Carmine thread snapping taut.
  2. Match-cut needle eye → Mizuki's eye with a single blink.
  3. Four anatomically real garment patterns slamming into place (4th misaligned).
  4. Overhead fingertips folding something concealed underneath (no giant explanatory `秘` kanji).
  5. 1/4-beat Carmine impact flash → hero-prop brass heart pin piercing vellum.
  6. Thread tension distorting the pattern.
  7. Iconic title spread (`アイディスマイル` custom wordmark + editorial heading credits).
  8. Everything stops: a perfect smile, one loose thread slipping out → transitions directly into `交わる線と線`.

### Verse 1A (`0:06.35–0:17.25`)
- **K09–K11:** Varied camera angles (never reuse the same profile 3× in 12s). K10's foreshortened hand interacts physically with ribbon & hanging garment tags; K11 preserves stark 80% Midnight negative space with the 3 friends' barely visible suspended garment patterns.
- **K12 (`譲れないアイデンティティ`):** Direct-to-camera assertive portrait with identity symbolism (3-panel fitting mirror, unalterable garment ID label, chromatic double-exposure silhouette).

### Verse 1B (`0:17.25–0:35.75`)
- **No weird whole-canvas rotation**; keep transitions fluid and motivated.
- **`重なる円と円` → `FACE TO FACE`:** Smoothly morph Ena & Mizuki's compass circles into the left/right diagonal split along the Brass seam (no abrupt flash). Make `FACE TO FACE` clear, eye-level, and high-contrast.
- **`飛び越えられないマイノリティ`:** Add minority symbolism (conforming majority grid vs. 1 isolated Carmine mark) and a **subtle hint of Mizuki's secret** (unclassified `[?]` pattern spec + dark concealed fold pinned under the seam).

### Chorus 1: 「重なる」 — Registration & Separation (`0:35.75–1:01.50`)
- **Never repeat the same standing-group staging across all three choruses.**
- **Pre-Chorus (`M1`) → Hole-to-Hub Match Cut (`M2`):** Clear clasp tension with 4 Niigo threads converging → camera passes cleanly through the punched hole into the center hub.
- **4-Plate Lock (`M3`) → Tear (`M4`):** Unified paper-embedded cast poses in official Niigo colors on real unstretched blueprints, with subtle central dress embroidery (not a cartoonish solid vector dress). Snag on Mizuki's corner tears the waist seam open for `共鳴らせたなら`.
- **Separation (`M5`) → `とうせんぼ` Vellum Barrier (`M6`):** Show the 3 friends clearly lit on the left while Mizuki's plate slips away; then sweep a **translucent frosted tracing-paper barrier** across Ena & Mafuyu so the friends remain softly visible behind the paper while Mizuki holds her strained fake smile on the sunlit front (`塞いで曖昧 知らん顔`).
- **Panoramic Thread Weave (`M7`):** Replace static 4-box cards with unstretched blueprints, matched head scales, gentle push-in, and front/back braided ribbons leading into `居たい / 痛い`.

### Verse 2 & Train Booth (`1:04.75–1:22.75`)
- **Go harder on Verse 2:** High-contrast viewfinder slit thread-pull (`手探り`), cat's-cradle thread web (`絡まる`), and stark Vellum inversion drop.
- **Twilight Commuter Train Booth (`1:14.27–1:21.10`):**
  - Match Mizuki's head scale to Kanade, Mafuyu, and Ena (`mizuki_v2_train_window` bust-up ratio compensated so she sits naturally on the bench).
  - Enrich the car interior: parallax twilight cityscape with glowing windows, swaying triangular hanging hand-straps (`つり革`), overhead grab-rail, bench seatback, and stretching brass measuring tape with live `cm` readout.
  - **`キリのない振りはしても` (`1:17.39–1:21.10`):** Replace plain flickering face with a **Twilight Train Window Truth-Reflection**—bright fake smile inside the warm cabin (right) vs. mirrored strained/breaking reflection with repeating ghost-echo trails in the dark glass (left), linked eye-to-eye across the mullion.

### Chorus 2: 「隠れる」 — Atelier Curtain Labyrinth (`1:22.75–1:48.50`)
- Distinct from Chorus 1: focus on **occlusion, curtains, and hide-and-seek** (`隠れんぼ`).
- Eliminate confusing/aimless sliding or floating rounded yellow boxes (`L3`): replace with **physical Midnight-Cobalt blueprint pattern curtains on a continuous overhead Brass rail** drawing shut around Mizuki as her smile strains.
- Punch giant stenciled **`隠・れ・ん・ぼ`** letterforms straight through slamming blinds so the viewer peeks at Mizuki through the typography itself.
- Spice up **`メランコリー`** with a bold diagonal eye-slit & chromatic editorial poster hit.

### Bridge (`1:48.50–2:05.50`)
- **Bridge Pt 1 (`1:48.50–1:56.00`):** Smooth 60fps eased cross-stitch pulls (zero stepped lag) drawing split-word lyrics (`縫い/合わせて`, `編み/合わせて`) together across a narrowing Midnight seam.
- **Bridge Pt 2 (`1:56.00–2:05.50`):** The signature spectacle saved from the opening—darkroom cutting mat, properly oriented upward-pointing illustrated shears (`切り取って 笑って`), live caliper chasm (`距離とって`), and breaking-smile thread snap.

### Instrumental Break (`2:05.50–2:23.25`)
- **Fix 3D card Z-fighting & clipping:** Use a single non-overlapping 12-card 2.5D gallery ring with **smooth near-plane alpha fade** (never abrupt `dz` pop-outs) and a smooth gallery dissolve into C-Section's vertical chalk line.
- **Rich MG & Editorial Typography:** Scrolling brass tailor-tape runway tickers, 4 Niigo corner motif callouts, and 8 unique non-repeating 2-beat graphic hits (no confusing spinning crosshair).
- **High-Fashion Niigo Spread (Hit 2):** Replace flat 2×2 pastel boxes with a **4-strip diagonal editorial spread** featuring Midnight-to-Niigo gradients, vertical Kanji watermarks, close-up portraits, and a clean `25:00 // NIGHTCORD` sash.

### C-Section (`2:23.25–2:32.25`)
- Quiet, zero-kick emotional restraint (`滲みだした境界`): instead of an unreadable abstract ink blotch, visibly soften and dissolve the stark boundary line between Mizuki and Ena into a warm rose-gold veil before the Brass Heart Pin unclasps on the `2:31.25` dead-stop silence.

### Final Chorus: 「繋がる」 — Sunlit Atelier & Crooked Stitch (`2:32.25–2:56.25`)
- **Unobstructed, Spiced-Up Ensemble (`F1` & `F3`):** Remove awkward oversized sewing machine from the foreground; showcase all four members evenly spaced with **uncropped dresses**, diagonal golden-hour sunbeams, glowing embroidery crests, and **braided 4-color Niigo + double-helix Carmine/Rose-Gold ribbons** (never just one plain red line).
- **Commanding Crooked-Stitch Climax (`F4` & `F5`):** Scale the four-piece pattern composition large against the dark atelier table (`1.62` → `1.24`), light the illustrated hand + brass needle with a warm task-lamp halo and pixel-matched extended cardigan sleeve, and visibly feed a live trailing Carmine thread out of the needle's eye into the crooked stitch bridging Mizuki's open gap.

### Outro Coda & Credits (`2:56.25–3:05.63`)
- Remove confusing outro scissors; close quietly with the Carmine stitch & Brass-lit knot binding `居たい` and `痛い`, extend the tail so credits don't roll early, and finish on a clean 5-second Midnight editorial credits screen.

---

## 7. Asset Production, Baking & Technical QA Rules

- **Tool Separation:** Use **Google Flow** strictly for hero character poses and rich illustrated props (needle, heart pin, hand+needle, shears, sewing machine). Never use Flow for small graphics that SVG/Canvas can draw crisply.
- **Clean Chroma-Keying:** Generate Flow character poses on solid high-contrast **`#00FF00` green screen** so baking produces zero white/cream halos on dark backgrounds. When extracting from cream sheets (`cast_ena`), preserve full skirt width, apply 2px edge defringing, and clear enclosed hair/arm pockets.
- **Cast Pose Variety:** Give Mafuyu, Kanade, Ena, and Mizuki expressive, distinct poses (not one blank stare repeated everywhere), while ensuring every pose fits the atelier's tonal palette.
- **Zero Stretching & Exact Scale Matching:**
  - Never stretch tall portrait blueprints (`pat_*_cobalt.png`, ~0.51 aspect) into square rects—always use aspect-preserving `drawBlueprint()` and aspect-preserving 3D card textures.
  - Retire legacy pre-baked `c1_plate_*` images that had stretched blueprints baked in.
  - Compensate for different sprite crop ratios (full-body `cast_ena` ~17% head vs. 3/4 poses ~24% vs. bust-up `mizuki_v2_train_window` ~35% vs. close-up `s2_smile_*` ~42%) so head sizes match across ensembles and cuts.
  - Pixel-align expression-swap sets (`s2_smile_bright` ↔ `s2_smile_strained` ↔ `s2_smile_breaking`) by exact iris midpoint and inter-pupillary distance so alternating expressions have **zero vertical jump or scale pop**.
- **Player & Audio Integrity:**
  - Serve via HTTP/1.1 **Range-capable** server (`206 Partial Content`) so FLAC seeking and section-tab jumping work cleanly without snapping back to `0:00`.
  - Keep the user's manually timed `idsmile_padded.flac` (`1.0s` pre-roll pad) untouched.
  - Include **Mute**, **Loop**, **Hide Characters**, and **Rec Proof (.webm)** controls for fast QA and real-time motion verification.
