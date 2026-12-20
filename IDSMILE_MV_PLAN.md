# 《アイディスマイル (IDSMILE)》MV Production Plan, Art Direction & Image/Text Guidance

> **Source Audio:** `1-02 アイディスマイル.flac` — 25時、ナイトコードで。 (Nightcord at 25:00), *限りなく灰色へ/アイディスマイル* (2022-01-19), 180.631 s (`3:00.63`), 44.1 kHz stereo FLAC  
> **Source Lyrics:** `IDS.lrc` (46 timestamped lines, `00:06.35`–`02:59.19`)  
> **Methodological Lineage:** Synthesized from RepressedAlliance's four reference productions:
> - `Opus5.5-MeltDown` (print/halftone compositing, 3-space color arc, card-contact discipline)
> - `CurlewCornice-YoungGirlA` (one recurring graphic device, physical paper materiality, hand/prop calibration, multi-round root-cause QA)
> - `Fable5.2-Kokoro` (deterministic time-driven Canvas 2D + three.js page architecture, canon reference sheets, `#FF00FF` matte baking, modular prompt blocks & in-between redraws)
> - `CurlewCornice-LostOnesWeeping` (one-rule mute-readable storytelling, strict palette discipline, geometry guide-lines before generation, code-rendered diegetic print/text, and formal `BEAT` / `HOLD` / `MOTION` audits)

---

## 1. Artistic Process & Creation Philosophy (What We Inherit)

Across the four RepressedAlliance MVs, a clear craft philosophy emerges. This project adopts its core principles verbatim:

1. **One Physical Medium, Zero Generic UI.** Every song lives inside a tactile, printed, real-world medium (*MeltDown*: risograph/newsprint; *Young Girl A*: newsprint & forms; *Kokoro*: scientist's design record; *Lost One's Weeping*: OMR Scantron answer cards). Never use glowing holograms, generic neon particles, floating chat bubbles, or "anime MV subtitle bars."
2. **Mute-Readable Rule in the First 10 Seconds.** A viewer who does not understand Japanese and watches with the sound muted must still understand the visual rule, the protagonist's dilemma, and the emotional turn.
3. **Code Builds the World; Image Generation Draws Isolated Figures & Props.** Full scenes, cameras, depth, lighting, paper physics, typography, and motion are 100% deterministic code (`draw(ctx, t)`). Image generation produces **only** canon-sheet-anchored character poses and isolated prop views on a flat matte background (`#FF00FF` or clean alpha) — never full pre-baked scenes.
4. **Canon Pack First, Geometry Guides Before Prompts.** Before drawing a single shot, lock a `art/canon/` reference pack (turnarounds, expressions, hands, recurring props). For any prop with strict geometry (scissors, ruler, collar tag), generate a measured grey line-art guide first and pass it alongside the prompt.
5. **No A→B→A Twitching, No Motion-Sickness Shaking.** Rhythm comes from cuts, key-pose landings, and *in-frame* physical impacts (stitching, cutting, stamping, paper flipping) — not constant full-screen camera shake. Every cut, pose swap, and lyric onset locks to the measured beat grid.
6. **Quality Gate = "Worth Watching," Not Just "Bug-Free."** Automated audits (`BEAT`, `HOLD`, `MOTION`, `OVERLAP`, `COLOR`) are only the floor. Every segment must pass a blind silent-viewer check for visual hook, clear focal center, and progression.

---

## 2. Song Understanding & Core Creative Concept

### 2.1 How We Read *IDSMILE*
*IDSMILE* (composed by Toa, performed by 25時、ナイトコードで。) sounds deceptively light, bouncy, and cute on the surface — a brisk **171.0 BPM** electro-pop groove with music-box/synth chimes — while its lyrics quietly dissect **the distance kept to protect a fragile belonging**:
- **Self-expression vs. Uncrossable Margin:** `交わる線と線` (intersecting lines), `着飾る大好きな アレコレソレ` (adorning oneself in beloved things), `譲れないアイデンティティ` (unyielding identity) immediately collide with `飛び越えられないマイノリティ` (an uncrossable minority) and `諦めたままのディスタンス` (a distance left abandoned).
- **The Secret Held Together Temporarily:** `外せない 秘め事` (a secret I can't take off) → `外さない 秘め事` (a secret I *choose not* to take off). Notice that subtle 1-character shift between Pre-Chorus 1 and Pre-Chorus 2.
- **The Three-Chorus Verb Escalation:**
  - Chorus 1 (`0:39.21`): `惹かれあって存在 映すセカイ` (*drawn to each other* → reflects)
  - Chorus 2 (`1:26.42`): `巡り会って 存在 繋ぐセカイ` (*meeting by chance* → connects)
  - Final Chorus (`2:32.71`): `想いあって 存在 映すセカイ` (*caring for each other* → reflects)
- **The Emotional Core (Bridge, `1:49.34`):** `縫い合わせて 編み合わせて / 繕ってさ 何が出来るだろう / 切り取って 笑って / 距離とって 笑えるけど / 笑えてるけど` — sewing, knitting, darning, cutting out a smile, keeping distance so she can still manage to smile.
- **The Unresolved Double-Meaning Hook (`1:02.12` & `2:56.85`):** `いたい いたい のどっちだ` — **`居たい`** ("I want to stay") vs. **`痛い`** ("It hurts"). The song does **not** resolve this; it ends on a dead-stop vocal drop asking the question again.

### 2.2 The Unifying World: **The Dressmaker's Pattern Sheet & Tailor's Atelier (洋裁の型紙と仕立屋の机)**
Every lyric in *IDSMILE* maps literally and physically onto **dressmaking pattern sheets (ハトロン紙 / translucent tracing pattern paper)** laid across a cutting mat:
- Real sewing patterns are made of **intersecting dashed/solid cutting lines (`交わる線と線`)**, **concentric registration marks & darts (`重なる円と円`)**, **measured 1.5 cm seam allowances (`諦めたままのディスタンス`)**, and **scissor-cut guides (`切り取って 笑って`)**.
- Because pattern paper is **semi-transparent**, stacking sheets lets you see the other members' silhouettes underneath — close enough to trace, yet physically separated by a translucent boundary (`滲みだした境界`).

### 2.3 The One Rule & Three Mute-Readable Visual Threads
**The One Rule:** On this tailor's table, **every connection is held together only by loose rose-pink basting thread (`しつけ糸`)** — temporary stitches meant to hold fabric *just for now*, never locked permanently.

Three visual threads remain readable with the sound muted from `0:00` to `3:00`:
1. **The Pattern Lines & Seam Allowance (型紙の線と縫い代):** Crisp slate-indigo drafting lines and concentric circles that measure and enforce the gap between Mizuki and the other three members of 25-ji (Kanade, Mafuyu, Ena).
2. **The Rose-Pink Basting Thread (しつけ糸 / 気持ちの糸):** Enters neatly threaded through a needle in Verse 1, tangles in Verse 2 (`絡まるの気持ちの糸`), gets stitched/mended frantically in the Bridge (`縫い合わせて 編み合わせて`), snaps/bleeds ink across the translucent paper in the C-section (`滲みだした境界`), and re-threads into a delicate bow in the Final Chorus.
3. **The Dual-Sided Collar ID Tag (`居たい` / `痛い`):** A physical cream-paper dressmaker's tag pinned to Mizuki's collar with a brass safety pin. One side is printed **`居たい`**; the reverse is printed **`痛い`**. Whenever the drums drop out (`0:36`, `1:02`, `1:22`, `2:56`), the tag flips or hangs on edge — ending at `2:58` spinning/resting halfway between both faces.

### 2.4 What We Explicitly Avoid
- **Do NOT copy the official 2DMV:** Avoid pastel-pink heart boxes, chibi paper dolls, floating candy/sticker motifs, or bright pink solid backgrounds.
- **No digital UI / glitch / neon glow:** Pattern sheets are *paper* — they have fiber grain, curl, translucent layering, hard contact shadows, pinholes, and scissor-cut edges.
- **No literal blood or gore for `痛い`:** Pain is expressed through restrained tailor's imagery — a tight-pulled basting thread creasing the paper, a bent sewing pin, a pricked fingertip with a single rose-pink ink dot, or a clean scissor cut along a smile line.
- **No Chinese/English subtitles burned in:** Japanese lyrics only, integrated diegetically into pattern margins, measuring tapes, fabric tags, and stitched thread lines.

### 2.5 Cast & Visual Hierarchy
- **Akiyama Mizuki (Focal Protagonist — Full Color):** Always rendered in clean modern anime cel with full controlled palette (rose-pink hair, side ponytail with ribbon, expressive amber/rose eyes, tailored dark-indigo ribbon blouse/cardigan outfit anchored to a locked canon turnaround). She is the only figure in full vivid rose warmth.
- **Kanade, Mafuyu, Ena (The Three Presences — Layered Print / Muted Ink):** Rendered in the same clean cel linework, but **viewed through translucent tracing paper** (muted slate-indigo/lavender risograph wash with subtle individual hair-tone hints: Kanade pale silver-blue, Mafuyu deep muted violet, Ena warm sepia-grey). In Choruses 1, 2, and Final Chorus, when Mizuki lifts the tracing sheet or aligns the registration circles, their layers briefly come into crisp focus — then slip back behind the paper when she steps back.

---

## 3. Visual System, Palette, Typography & 2D/3D Division

### 3.1 Strict 5-Ink Print Palette (`web/lib/palette.js`)
Never hardcode ad-hoc hex values in scene modules; pull exclusively from the palette table:

| Token | Hex | Role |
|---|---|---|
| `PAPER_CREAM` | `#F6F2E9` | Primary unbleached drafting/pattern paper base (70%+ of bright sections). |
| `PATTERN_INDIGO` | `#2B3248` | Primary print ink: drafting lines, rulers, cutting guides, seam-allowance ticks, dark outlines, technical text. |
| `TRACE_SLATE` | `#7C7E9D` | Secondary print plate: halftone shadows, underneath tracing-paper silhouettes, muted background figures. |
| `BASTING_ROSE` | `#DF5F86` | The sole vivid warm accent: Mizuki's ribbons/hair accents, basting thread, safety-pin tag highlight, bleeding boundary ink. |
| `MAT_NAVY` | `#1A1D2B` | Dark cutting-mat negative-print base — **reserved exclusively** for the Bridge (`1:49.34–2:06.61`) and Instrumental Break (`2:06.61–2:23.25`), where white tailor's chalk lines (`#F6F2E9`) replace indigo lines. |

**Print & Material Treatment (`web/lib/print.js`):**
- Subtle 1 px risograph misregistration between the `TRACE_SLATE` halftone shadow plate and the `PATTERN_INDIGO` line plate.
- Translucent paper overlays use real layered opacity (`0.72–0.85` cream tint + gentle Gaussian blur on the lower layer + crisp paper edge shadow), never flat opacity fades.
- Hard 2-tone cel shading on characters; zero airbrush gradients, zero lens flare, zero chromatic aberration.

### 3.2 Typography & Diegetic Lyric System (`web/lib/type.js`)
Two disciplined type voices only:
1. **Technical Pattern Voice (Measurements, Seam Labels, Tag Headers):** Clean geometric/monospaced Japanese Gothic (e.g., *IBM Plex Sans JP* / *BIZ UDGothic*) in `PATTERN_INDIGO`. Used for pattern numbers (`NO. 25-04`), seam-allowance markings (`1.5 cm`), `FACE TO FACE`, `DISTANCE`, `CUT LINE`, and diegetic tag labels.
2. **Lyric / Emotional Voice (Sung Lyrics):** High-contrast literary Mincho (e.g., *Shippori Mincho*) for normal sung lines, paired with **code-drawn stitched basting-thread strokes** (`BASTING_ROSE`) for key emotional hooks (`譲れないアイデンティティ`, `縫い合わせて`, `滲みだした境界`, `居たい / 痛い`).

**Hard Lyric Layout Rules:**
- Measure bounding boxes before placement; maintain ≥ 60 px safe margin from frame edges and never cross a character's eyes or ribbon knot.
- Vertical Japanese columns read right-to-left with true vertical punctuation (`ー`, `（`, `）`, `、` rotated/substituted properly).
- **Legible at Onset:** Every sung character must be **fully readable on the exact frame `floor(t * 30)`** of its vocal onset (any reveal/stitch animation finishes *before* onset or within ≤ 2 frames). Never pre-display an entire line as a static subtitle bar.
- Test all layouts at **phone width (360 px downscale)** so key lyrics remain legible on mobile.

### 3.3 2D + Lightweight 2.5D Staging Architecture (Zero Blender / Zero Heavy 3D)
- **Deterministic Canvas 2D + 2.5D Projection (`draw(ctx, t)`):** All segments run in pure HTML5 Canvas 2D with lightweight 2.5D depth math — Z-sorted translucent pattern planes (`scale = f / (f + z)`), simple `cos(θ)` foreshortening for turning collar tags and paper flaps (with 1–2 px cardstock thickness), hard contact shadows, and horizontal/Z-push parallax across choruses and the negative-print break. Zero Blender, zero EXRs, and zero heavy 3D meshes.

---

## 4. Audio & LRC Audit + Complete Matched Master Storyboard

### 4.1 Measured Audio Clock (`1-02 アイディスマイル.flac`)
Measured directly from the provided FLAC via spectral-flux autocorrelation and kick-band (`45–140 Hz`) comb filtering:
- **Exact Duration:** `180.631 s` (`3:00.63`)
- **Measured Tempo:** **`171.01 BPM`** (half-time feel `85.50 BPM`)
  - **1 Beat (quarter note):** `0.35086 s` (~10.53 frames at 30 fps)
  - **1 Bar (4/4):** `1.4034 s` (~42.10 frames at 30 fps)
  - **Measured Beat Grid Phase:** `t(k) = 0.0088 + k × 0.35086 s` (music enters cleanly after `0.25 s` of lead-in silence)
- **Critical Energy & Kick-Dropout Landmarks (Verified from FLAC):**
  - `0:00.25–0:16.50`: Light intro & Verse 1A (no kick, `-24` to `-17 dB`)
  - `0:16.50–0:17.25`: **0.75 s silence/breath pocket** (`-44.5 dB`) right before Verse 1B
  - `0:17.75`: **Full drums & bass enter** (`-12.2 dB`)
  - `0:35.75–0:38.75`: **3.0 s kick dropout** (`外せない 秘め事`) → Chorus 1 explodes at `0:38.75` (`-11.4 dB`)
  - `1:01.50–1:04.75`: **Kick dropout + 0.75 s near-silence (`-39.3 dB` at `1:03.50–1:04.25`)** on `いたい いたい のどっちだ`
  - `1:22.75–1:25.75`: **3.0 s kick dropout** (`外さない 秘め事`) → Chorus 2 explodes at `1:25.75` (`-10.3 dB`)
  - `1:48.50–1:56.00`: **Heartbeat kick pulse** (isolated kicks every ~2 s at `1:50.25`, `1:52.0`, `1:54.0`, `1:56.0`) during Bridge Part 1
  - `2:05.50–2:23.00`: **Instrumental Break** — drops to `-25.8 dB`, sparse syncopated hits (`2:07–2:15`), builds (`2:16–2:22.50`), then **hard breath stop (`-31.5 dB`) at `2:22.75`**
  - `2:23.25–2:32.25`: **9.0 s zero-kick fragile C-section** (`滲みだした境界...`), ending in a **dead-stop silence pocket (`-38.2 dB`) at `2:31.25`**
  - `2:32.25`: **Peak climax impact (`-10.2 dB`)** — Final Chorus enters
  - `2:56.25–2:58.25`: **Complete kick dropout** on final `いたい いたい のどっちだ`, clean cutoff at `2:58.25` → silence to `3:00.63`

### 4.2 `IDS.lrc` Audit Notes (Required Pre-Production Fixes)
Before generating `work/audio/lyrics_timed.json`, apply these verified LRC corrections:
1. **Line 43 (`[02:44.33]`) Split:** `IDS.lrc` combines two lines on one timestamp: `淡い期待にとうせんぼ 塞いで曖昧 知らん顔`. Split into two display cues (`淡い期待にとうせんぼ` at `02:44.33`, `塞いで曖昧 知らん顔` ~`02:46.90`, mirroring Chorus 1's `00:51.05` / `00:53.61` cadence).
2. **Parenthetical Echoes (Lines 13, 27, 41):** `共鳴らせたなら（ならせたなら）` — render `共鳴らせたなら` in primary `PATTERN_INDIGO` / `BASTING_ROSE` and the echo `（ならせたなら）` as a secondary offset tracing-paper ghost layer on the delayed vocal entrance.
3. **Line 37 (`[02:06.61]`) & Line 46 (`[02:59.19]`):** Empty clear-markers marking the start of the Instrumental Break and final fade-out; treat as structural cues, not lyric lines.
4. **Word-Level / Mora Alignment:** Use Demucs vocal stem separation + forced alignment / ear-checked mora grid (`src/analysis/`) so every character hits on its exact sung onset rather than line-level LRC timestamps alone.

### 4.3 Complete 15-Segment Beat-Locked Storyboard (All 46 LRC Lines Matched)

| Seg | Time (s) | Section & Audio Texture | 2D/3D | Matched `IDS.lrc` Lines | Visual Performance, Camera & Diegetic Typography |
|---|---|---|---|---|---|
| **S00** | `0:00.00–0:06.35` | **Intro** (Music-box/synth chimes, no kick, `-24 dB`) | 2D | *(Instrumental)* | Overhead shot of `PAPER_CREAM` pattern sheet on desk. On beat `0:00.25`, a single `PATTERN_INDIGO` drafting line draws cleanly across the frame; a second line crosses it at `0:02.25`. At `0:04.25`, a brass safety pin drops onto the intersection, pinning a blank cream collar tag. Title **`IDSMILE`** stamps cleanly in technical pattern font along the margin. |
| **S01** | `0:06.35–0:17.25` | **Verse 1A** (Light vocal, no kick; **0.75 s silence pocket at `0:16.50–0:17.25`**) | 2D | **L01** `[00:06.35]` 交わる線と線<br>**L02** `[00:09.15]` 着飾る大好きな アレコレソレ<br>**L03** `[00:13.40]` そう いつだって<br>**L04** `[00:15.16]` 譲れないアイデンティティ | Mizuki's hands (close-up, calibrated to canon hand sheet) lay ribbons, lace trim, and buttons onto the pattern sheet (`L02`). Drafting lines intersect cleanly behind her hands (`L01`). On `L04`, a crisp `BASTING_ROSE` thread pulls taut through a ribbon bow. **At `0:16.50` (silence pocket):** everything freezes; scissors hover 2 mm above the paper. |
| **S02** | `0:17.75–0:30.41` | **Verse 1B** (**Full drums & bass enter at `0:17.75`**, `-12 dB`) | 2D → 3D | **L05** `[00:18.21]` 重なる円と円<br>**L06** `[00:21.07]` 深まる多分もっと face to face<br>**L07** `[00:25.23]` ねぇ いつだって<br>**L08** `[00:27.18]` 飛び越えられないマイノリティ | **Beat-locked impact at `0:17.75`:** Four concentric registration circles (`重なる円と円`) print across the frame — one for each 25-ji member. Camera glides horizontally past translucent hanging pattern sheets; Kanade, Mafuyu, and Ena appear softly through the tracing paper (`L06`, `face to face` printed as a technical seam spec). On `L08`, a bold dashed **seam-allowance boundary line** (`1.5 cm — DO NOT CROSS`) prints directly between Mizuki's silhouette and theirs. |
| **S03** | `0:30.41–0:38.75` | **Pre-Chorus 1** (Driving build → **3.0 s kick dropout at `0:35.75–0:38.75`**) | 2D | **L09** `[00:30.41]` 進めない行き止まりでも<br>**L10** `[00:34.24]` 繋いでたいから<br>**L11** `[00:36.02]` 外せない 秘め事 | Pattern grid folds into a dead-end corner (`L09`); a rose basting thread loops through two eyelets to pull the edges closer (`L10`). **At `0:35.75` (kick dropout):** Hard cut to tight close-up of Mizuki's collar. Her fingers touch the pinned collar tag (`外せない 秘め事`), holding it face-down so we cannot yet read the reverse. Complete visual stillness for 2 beats before the chorus. |
| **S04** | `0:38.75–0:51.05` | **Chorus 1A** (**Full chorus explosion at `0:38.75`**, `-11.4 dB`) | 3D + 2D | **L12** `[00:39.21]` 惹かれあって存在 映すセカイ<br>**L13** `[00:42.56]` 共鳴らせたなら（ならせたなら）<br>**L14** `[00:45.06]` ねぇ このままで ままで 居られるかな | **Registered Big Hit at `0:38.75`:** The translucent tracing sheet lifts upward like a curtain, revealing Mizuki in full color inside the 3D Pattern Corridor. Concentric circles ripple outward on the kick; the other three members align on deeper sheets behind her (`L12`). On `L13`, the echo `（ならせたなら）` prints on the deeper tracing layer with 1-beat parallax. On `L14`, Mizuki smiles — bright, composed, slightly guarded — while basting stitches run cleanly along the frame's border. |
| **S05** | `0:51.05–1:01.50` | **Chorus 1B** (High energy, steady kick, `-11.4 dB`) | 2D | **L15** `[00:51.05]` 淡い期待にとうせんぼ<br>**L16** `[00:53.61]` 塞いで曖昧 知らん顔<br>**L17** `[00:56.77]` こうやって繋いで いられたなら | Crisp 2D graphic sequence: a translucent sheet drops down like a polite barrier (`とうせんぼ`, `L15`); Mizuki turns slightly away, cheek resting on her hand (`知らん顔`, `L16`), while her other hand quietly knots the `BASTING_ROSE` thread around the sheet's corner so it won't drift away (`L17`). |
| **S06** | `1:01.50–1:04.75` | **Chorus 1 Tag** (**Kick dropout + 0.75 s silence pocket at `1:03.50–1:04.25`**) | 2D | **L18** `[01:02.12]` いたい いたい のどっちだ | **Signature Motif Reveal:** Extreme close-up of the collar tag on `PAPER_CREAM`. On the first `いたい`, the tag faces **`居たい`**; on the second `いたい`, it flips cleanly to **`痛い`**; on `のどっちだ`, it spins and freezes **edge-on** during the `1:03.50` silence pocket. |
| **S07** | `1:04.75–1:17.39` | **Verse 2** (Groove returns at `1:04.75`, `-13 dB`) | 2D | **L19** `[01:05.39]` 手探り 手繰り寄せても<br>**L20** `[01:08.23]` 繰り返し 絡まるの気持ちの糸<br>**L21** `[01:12.22]` ねぇ いつだって<br>**L22** `[01:14.27]` 諦めたままのディスタンス | Overhead desk view again, now busier. Mizuki reels in a long `BASTING_ROSE` thread (`L19`), but with every beat-locked pull, the thread loops and knots tighter into a dense rose tangle (`L20`). On `L22`, a brass dressmaker's ruler slides across the frame, measuring the exact gap between two pattern pieces and stamping **`DISTANCE`** in `PATTERN_INDIGO`. |
| **S08** | `1:17.39–1:25.75` | **Pre-Chorus 2** (Build → **3.0 s kick dropout at `1:22.75–1:25.75`**) | 2D | **L23** `[01:17.39]` キリのない振りはしても<br>**L24** `[01:21.10]` 繋いでたいから<br>**L25** `[01:22.91]` 外さない 秘め事 | Echoes S03 with a crucial emotional twist: instead of merely *unable* to remove the pin (`外せない`), Mizuki's fingers deliberately **close the brass safety-pin clasp tighter** (`外さない 秘め事`, `L25`) during the `1:22.75` kick dropout. Her expression is quieter, more resolved. |
| **S09** | `1:25.75–1:48.50` | **Chorus 2** (**Full explosion at `1:25.75`**, `-10.3 dB`) | 3D + 2D | **L26** `[01:26.42]` 巡り会って 存在 繋ぐセカイ<br>**L27** `[01:29.62]` 共鳴らせたなら（ならせたなら）<br>**L28** `[01:32.10]` ねぇこのままで ままでいられるかな<br>**L29** `[01:38.09]` 思い余って 隠れんぼ<br>**L30** `[01:40.86]` 迷って 混在 メランコリー<br>**L31** `[01:43.76]` こうやって繋いでいられたなら | **Escalated 3D Pattern Corridor:** Now *four* colored thread-paths connect the hanging translucent sheets (`繋ぐセカイ`, `L26`). On `L29` (`隠れんぼ`), the hanging tracing sheets swing softly in rhythm, momentarily hiding and revealing Mizuki's face. On `L30` (`混在 メランコリー`), halftone dot density increases and `TRACE_SLATE` shadows lengthen across the cream paper — foreshadowing the Bridge's dark inversion. |
| **S10** | `1:48.50–1:56.00` | **Bridge Part 1** (**Negative-print inversion; sparse heartbeat kick every ~2 s**) | 2D (Dark) | **L32** `[01:49.34]` 縫い合わせて 編み合わせて<br>**L33** `[01:53.41]` 繕ってさ 何が出来るだろう | **Visual Inversion (`MAT_NAVY` `#1A1D2B` cutting-mat world):** The cream paper flips over to the dark navy cutting mat. All drafting lines become crisp white tailor's chalk. On each heartbeat kick (`1:50.25`, `1:52.0`, `1:54.0`), a needle pierces the frame and pulls a stark `BASTING_ROSE` stitch across a torn pattern seam (`L32`). On `L33`, Mizuki's close-up (lit in stark rim-light chalk ink) looks down at her stitched palms — no smile. |
| **S11** | `1:56.00–2:05.50` | **Bridge Part 2** (Steady driving kick returns, `-12.5 dB`) | 2D (Dark) | **L34** `[01:57.37]` 切り取って 笑って<br>**L35** `[01:59.51]` 距離とって 笑えるけど<br>**L36** `[02:03.82]` 笑えてるけど | Dressmaker's shears enter frame. On `L34`, the blades cleanly snip along a dotted pattern line (`切り取って`); the cut-away strip slides gently sideways, increasing the dark gap (`距離とって`, `L35`). On `L36` (`笑えてるけど`), Mizuki forces a small, fragile smile — eyes slightly lowered — as the basting thread pulls so taut it begins to fray. |
| **S12** | `2:05.50–2:23.25` | **Instrumental Break** (Drops to `-25.8 dB`, syncopated hits `2:07–2:15`, builds `2:16–2:22.50`, **hard stop at `2:22.75`**) | 3D (Dark) | **L37** `[02:06.61]` *(Clear / Instrumental)* | **The Atelier in Negative Space:** Pure visual choreography (no lyrics). Long-lens 3D glide through suspended white-chalk pattern templates floating in `MAT_NAVY` space. On each syncopated hit (`2:07`, `2:09`, `2:11`, `2:13`, `2:15`), a single taut `BASTING_ROSE` thread snaps or vibrates like a plucked string, sending small paper pattern scraps drifting. As the beat builds (`2:16–2:22`), the camera pushes steadily toward one glowing backlit translucent sheet — **hard cut to silence at `2:22.75`**. |
| **S13** | `2:23.25–2:32.25` | **C-Section / Fragile Drop** (**9.0 s zero kick**, pure vocal tension → **dead-stop silence at `2:31.25`**) | 2D | **L38** `[02:24.34]` 滲みだした境界 揺らぐ未来 伝えたなら<br>**L39** `[02:29.94]` もうこのままじゃ ままじゃ | **Return to `PAPER_CREAM` — With Bleeding Ink:** A single drop of water/tear hits the crisp `PATTERN_INDIGO` seam-allowance line. Instead of staying sharp, the `BASTING_ROSE` and `PATTERN_INDIGO` inks **bleed softly across the paper boundary** (`滲みだした境界`, `L38`). Through the wet translucent paper, the silhouettes of Kanade, Mafuyu, and Ena become clearest of the entire film. On `L39` (`もうこのままじゃ ままじゃ`), Mizuki's hand reaches out and touches the damp paper. **At `2:31.25`:** Complete stillness for 1.5 beats. |
| **S14** | `2:32.25–2:56.25` | **Final Chorus** (**Peak climax `-10.2 dB` at `2:32.25`**, full drive) | 3D + 2D | **L40** `[02:32.71]` 想いあって 存在 映すセカイ<br>**L41** `[02:35.95]` 共鳴らせたなら（ならせたなら）<br>**L42** `[02:38.49]` ねぇ このままで ままで 居られるかな<br>**L43a** `[02:44.33]` 淡い期待にとうせんぼ<br>**L43b** `[~02:46.90]` 塞いで曖昧 知らん顔<br>**L44** `[02:50.16]` こうやって繋いでいられるなら | **Registered Big Hit at `2:32.25`:** The translucent sheets part outward in depth. All four concentric registration circles align at center frame (`想いあって 存在 映すセカイ`, `L40`). Mizuki stands in crisp full color, ribbons catching a subtle wind cycle (`windFrame()`), with the three other members clearly visible beside/behind her — still separated by one thin hairline pattern border, yet connected by a glowing, unbroken `BASTING_ROSE` thread that weaves through all four silhouettes (`L44`). Warmest, brightest paper tone of the film. |
| **S15** | `2:56.25–3:00.63` | **Outro / Final Tag** (**Zero kick**, fragile vocal → **sharp cutoff at `2:58.25`**, silence to `3:00.63`) | 2D | **L45** `[02:56.85]` いたい いたい のどっちだ<br>**L46** `[02:59.19]` *(Clear / End)* | **Bookend Echo of S00 & S06:** Returns to the exact overhead drafting-table composition from `0:00`. The intersecting lines, ribbons, and a single tied `BASTING_ROSE` bow rest on `PAPER_CREAM`. At center sits the pinned collar tag: **`居たい`** flashes on the first `いたい`, **`痛い`** on the second, and on `のどっちだ` (`2:58.25` cutoff), the tag lands slightly tilted — **both words partially readable through the translucent tracing paper folded over it**. Hold clean on stillness to `3:00.63`. |

---

## 5. Canon Reference Pack & Image/Text Prompt Guidance

Following `Fable5.2-Kokoro/docs/提示词.md` and `CurlewCornice-LostOnesWeeping/docs/设定包.md`, **no shot art is generated until the Canon Reference Pack is approved.**

### 5.1 Required Canon Reference Sheets (`art/canon/`)
1. `mizuki_turnaround.png`: Front, 3/4, side, and back full-body views of Mizuki on `PAPER_CREAM` / transparent. Locks proportions, side-ponytail silhouette (6–9 large smooth hair locks, never spiky strands), ribbon shape, outfit folds, and exact palette.
2. `mizuki_expressions.png`: 8-expression grid (composed smile, guarded side-glance, absorbed crafting, quiet hesitation, forced smile for `笑えてるけど`, eyes-closed breath, wide-eyed realization, gentle wistful smile).
3. `mizuki_hands_tools.png`: Calibrated teenage hands holding (a) a sewing needle with `BASTING_ROSE` thread, (b) dressmaker's shears, (c) pinching a brass safety pin. **Must be generated with a pre-measured grey line guide** (`art/design/board/guide_hands.png`) so hand-to-tool scale never drifts.
4. `niigo_silhouettes_slate.png`: Matching standing & bust canon sheets for Kanade, Mafuyu, and Ena in the **`TRACE_SLATE` (`#7C7E9D`) + `PATTERN_INDIGO` (`#2B3248`) risograph print style** so they read cohesively behind tracing paper.
5. `props_tailor_pack.png`: Measured orthographic views (with grey line guides) of: brass dressmaker's shears, wooden/brass ruler, spool of `#DF5F86` basting thread, brass safety pin. *(Note: The pattern sheets themselves and the `居たい`/`痛い` collar tag are **100% code-rendered** in `web/lib/pattern.js` so all Japanese text and measurement grids stay razor-sharp — never AI-generated text!)*

### 5.2 Modular Prompt Assembly Formula
Every new standalone shot card is assembled from fixed reusable blocks + one concise human-language action sentence:
```text
[CHARACTER_BLOCK] + [HANDS_BLOCK (if hands visible)] + [SHEET_RULE] + [FRAME_SPEC]
+ [ONE-SENTENCE ACTION] + [PROP_BLOCK (if needed)] + [STYLE_BLOCK] + [NEVER_BLOCK] + [MATTE_BG]
```
Always attach reference images in strict order: **(1) Canon Character Sheet (padded to target aspect ratio) → (2) Canon Prop Sheet → (3) Optional Grey Geometry Guide**.

### 5.3 Copy-Pasteable Core Prompt Blocks

#### A. Character Identity Block (`MIZUKI_BLOCK`)
```text
THE GIRL (Mizuki; her canon character sheet is attached FIRST): slender teenage girl, anime proportions (not chibi, not adult realism). Light dusty-rose hair tied in a side ponytail on HER OWN LEFT side with a crisp dark-indigo and rose ribbon; hair drawn as 6 to 9 large, smooth, cohesive locks lying naturally, never shredded into thin spiky strands. Expressive rose-amber eyes drawn exactly like her canon sheet. Wearing the exact tailored dark-indigo cardigan, cream blouse with collar ribbon, and pleated skirt from her canon sheet; a small cream paper tailor's tag pinned neatly near the collar with a brass safety pin (leave the tag surface BLANK—no text on it).
```

#### B. Drawing Style Block (`STYLE_BLOCK`)
```text
DRAWING: match the exact linework and colouring of the attached canon sheet: crisp, even, thin dark-indigo (#2B3248) ink outlines; flat modern anime cel fills; ONE hard-edged cool slate-lavender (#7C7E9D) shadow shape per form; few, structural cloth folds; clean eyes with flat shapes. No airbrush gradients, no glossy highlights, no sparkles, no blush haze, no painterly brush texture, no cross-hatching, no motion blur, no bloom.
```

#### C. Hand & Tailor-Tool Calibration Block (`HANDS_BLOCK`)
```text
HER HANDS (wherever visible): slender teenage hands drawn as simply as her face—narrow palm, four slim fingers and one thumb with simple rounded tips. Nothing drawn inside the hand: no palm creases, no knuckle lines, no veins, no tendons, no detailed fingernails. At most one simple hard-edged shadow shape per hand. A hand is never larger than her face from eyebrows to chin; a closer hand scales up in size without gaining realistic anatomy detail. Each hand is anatomically the correct left or right hand for its own arm, joined cleanly to its cuff.
```

#### D. Negative / Prohibition Block (`NEVER_BLOCK`)
```text
MUST NOT HAVE: extra or missing fingers; two left or two right hands; detached or floating props; generated Japanese or English letters anywhere on paper, tags, rulers, or fabric; glowing effects, UI overlays, sparkles, heart stickers, blood, or neon gradients; cut-off limbs touching the canvas edge unless explicitly requested by the framing; hair broken into dozens of fine strands.
```

#### E. Solid Matte Background Block (`MATTE_BG`)
```text
BACKGROUND: one perfectly flat, uniform solid magenta (#FF00FF) from edge to edge for clean alpha keying. No floor, no ground line, no cast shadow, no room background, no vignette, no border, no watermark, no text. Leave generous margin around hair tips, ribbons, and hands so nothing clips the frame edge.
```

### 5.4 Master-to-Variant Redraw Template (For Pose / Expression / Wind Swaps)
Never generate a second pose in the same camera shot from scratch — always anchor to the approved master frame of that shot:
```text
Redraw the FIRST attached image EXACTLY: the same girl, the same camera angle and perspective, the same pixel dimensions (W x H) and framing, the same head and body scale and position, the same proportions, line weight, flat cel colours, hard shadow shapes, and flat solid magenta (#FF00FF) background. Anything not named below must be traced pixel-for-pixel unchanged from the first image.
CHANGE ONLY THIS:
[One concrete change — e.g., "Her mouth shifts from a composed closed smile to a slightly parted, hesitant expression; her eyebrows tilt softly inward by a small amount; her eyes look slightly downward toward her hands. Her head, hair, ribbon, shoulders, and hands do not move."]
```

### 5.5 In-Between Drawing Template (Only Where Visual Review Shows a Jump)
```text
This is ONE IN-BETWEEN drawing for limited hand-drawn animation. The FIRST attached image is the finished frame immediately BEFORE this moment; the SECOND attached image is the finished frame immediately AFTER it, from the same fixed camera. Keep the exact same pixel dimensions, scale, line weight, flat cel colours, and solid magenta (#FF00FF) background. Trace everything that is identical in both drawings unchanged.
THIS MOMENT: exactly halfway between the first and second attached images—[specify the exact midpoint of the moving hand, scissor blades, ribbon tail, or hair locks]. Nothing new appears.
```

---

## 6. Rhythm, Motion Budget, Engineering Pipeline & QA Gates

### 6.1 Beat-Lock & Anti-Motion-Sickness Rules (`MOTION AUDIT`)
Adapted directly from `CurlewCornice-LostOnesWeeping/docs/制作约定.md` to prevent viewer fatigue at 171 BPM:
- **Beat Grid:** All cuts, pose landings, stitch completions, tag flips, and camera starts/stops snap to `t(k) = 0.0088 + k × 0.35086 s` (or half-beats `k + 0.5` only for light hand/ribbon lifts).
- **Full-Screen Impact Cap:** Max **1 full-screen camera impact per 8 beats** (~2.8 s) on average, max **20/min** across the whole MV; minimum **4 beats (1.40 s)** of steady hold between full-screen impacts (2 beats after a registered Big Hit).
- **Amplitude & Shape:** Normal screen impact ≤ `1.0%` frame width (~19 px at 1080p); registered Big Hits (`0:17.75`, `0:38.75`, `1:25.75`, `2:32.25`) ≤ `2.5%` (~48 px). Strictly **one-way impulse + settle** (1–3 frames in, ≤ 15% overshoot, zero oscillating camera shake, zero Dutch-tilt rotation).
- **Hold Minimums (`HOLD AUDIT`):** Standard pose/expression holds last ≥ 1 phrase or ≥ 2–4 beats (`0.70–1.40 s`). Drawn animation cycles (e.g., ribbon wind, scissor snip, tag flip) are tagged explicitly as cycles and reviewed in motion. **No A→B→A back-and-forth twitching.**
- **In-Frame Rhythm Carries the Groove:** Keep the camera calm while *inside* the frame: basting stitches advance on the beat, pattern ticks print on off-beats, tracing sheets shift parallax gently, and the collar tag flips cleanly on drum dropouts.

### 6.2 Recommended Engineering & Render Architecture
Mirroring `Fable5.2-Kokoro` and `CurlewCornice-LostOnesWeeping`:
```text
IDS/
├── input/
│   ├── 1-02 アイディスマイル.flac    # Master audio
│   └── IDS.lrc                      # Master LRC
├── art/
│   ├── canon/                       # Locked reference sheets (turnaround, hands, props)
│   ├── raw/                         # Raw #FF00FF matte generations
│   └── baked/                       # Alpha-cleaned, anchor-JSON-tagged cards
├── src/
│   ├── analysis/                    # Beat grid, Demucs vocal split, mora timing -> lyrics_timed.json
│   ├── matte.py / bake_cards.py     # Magenta keyer + edge unmatting + shared crop/baseline
│   └── assemble.py                  # FFmpeg frame sequence + FLAC mux + sync_check
├── web/
│   ├── segments.json                # Registry of S00..S15 with exact [f0, f1) frame ranges
│   ├── lib/                         # palette.js, score.js, pattern.js, lyrics.js, type.js, camera.js, print.js
│   └── scenes/                      # seg_00.js .. seg_15.js (pure deterministic draw(ctx, t))
└── tools/
    ├── capture_all.py               # Headless Chrome deterministic frame capture (30 fps, 1920x1080)
    └── audits/                      # beat_audit.py, hold_audit.py, motion_audit.py, overlap_audit.py
```

### 6.3 Multi-Pass QA & Delivery Gates
No segment is marked complete until it passes all five gates:
1. **Silent-Viewer Hook Gate:** Watch the segment muted. Does the first second establish a clear visual center? Is the story of the pattern lines, basting thread, and `居たい`/`痛い` tag readable without knowing Japanese?
2. **Automated Audit Suite:** Pass `BEAT AUDIT` (all events on grid), `HOLD AUDIT` (no accidental sub-2-beat flickers or A→B→A swaps), `MOTION AUDIT` (within full-screen impact & no-roll bounds), and `TYPE AUDIT` (zero text overlap, ≥ 60 px margin, readable on exact vocal onset frame).
3. **Contact & Anchor Check:** Inspect every cut (`t-1`, `t`, `t+1` frames) and every prop contact (fingers on needle/shears, safety pin on collar, thread entering paper eyelets) at 100% 1080p resolution.
4. **Phone-Width Check:** Downscale key frames from every segment to 360 px width and confirm lyrics, `居たい`/`痛い` tag text, and character silhouettes remain unmistakably legible.
5. **Full-Film Pass (With & Without Audio):** Watch `0:00.00–3:00.63` continuously twice — once with the FLAC for musical accents and silence-pocket timing (`0:16.50`, `1:03.50`, `2:22.75`, `2:31.25`, `2:58.25`), and once muted to verify visual progression from opening to closing bookend.
