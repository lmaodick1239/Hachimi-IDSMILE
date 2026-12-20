#!/usr/bin/env python3
"""Build work/audio/beat_grid.json and work/audio/lyrics_timed.json from IDS.lrc + measured FLAC constants."""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LRC_PATH = ROOT / "IDS.lrc" if (ROOT / "IDS.lrc").exists() else ROOT.parent / "IDS.lrc"
OUT_DIR = ROOT / "work" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Measured directly from 1-02 アイディスマイル.flac (44.1kHz stereo, 180.631474s)
BPM = 171.010
BEAT_SEC = 60.0 / BPM          # 0.3508567 s
BAR_SEC = 4.0 * BEAT_SEC       # 1.4034267 s
PHASE_T0 = 0.0088
DURATION = 180.631474
FPS = 30

# Registered musical landmarks (from FLAC band-energy audit)
LANDMARKS = {
    "intro_start": 0.25,
    "silence_v1a": [16.50, 17.25],
    "drums_in_v1b": 17.75,
    "dropout_pre1": [35.75, 38.75],
    "chorus1_hit": 38.75,
    "dropout_itai1": [61.50, 64.75],
    "silence_itai1": [63.50, 64.25],
    "dropout_pre2": [82.75, 85.75],
    "chorus2_hit": 85.75,
    "bridge_heartbeat_start": 108.50,
    "bridge_drive_start": 116.00,
    "break_drop": 125.50,
    "break_breath_stop": 142.75,
    "c_section_start": 143.25,
    "c_section_dead_stop": 151.25,
    "final_chorus_hit": 152.25,
    "coda_dropout": 176.25,
    "final_cutoff": 178.25,
}

# Registered full-screen Big Hits (MOTION AUDIT compliant: <= 2.5% amplitude)
BIG_HITS = [
    {"t": 17.75, "reason": "Full drums & bass enter (Verse 1B)"},
    {"t": 38.75, "reason": "Chorus 1 explosion after 3.0s dropout"},
    {"t": 85.75, "reason": "Chorus 2 explosion after 3.0s dropout"},
    {"t": 152.25, "reason": "Final Chorus peak climax (-10.2 dB) after dead-stop"},
]

beat_grid = {
    "source_audio": "1-02 アイディスマイル.flac",
    "bpm": BPM,
    "beat_sec": round(BEAT_SEC, 6),
    "bar_sec": round(BAR_SEC, 6),
    "phase_t0": PHASE_T0,
    "duration_sec": round(DURATION, 6),
    "fps": FPS,
    "total_frames": int(round(DURATION * FPS)),
    "landmarks": LANDMARKS,
    "big_hits": BIG_HITS,
}
(OUT_DIR / "beat_grid.json").write_text(json.dumps(beat_grid, ensure_ascii=False, indent=2), encoding="utf-8")

# Parse IDS.lrc with pre-production fixes:
# - Split Line 43 ("淡い期待にとうせんぼ 塞いで曖昧 知らん顔") into 43a (164.33s) and 43b (166.90s)
# - Extract parenthetical echoes like "（ならせたなら）"
raw_lines = []
for idx, raw in enumerate(LRC_PATH.read_text(encoding="utf-8").splitlines(), 1):
    m = re.match(r"\[(\d+):(\d+\.\d+)\]\s*(.*)", raw.strip())
    if not m:
        continue
    t = int(m.group(1)) * 60 + float(m.group(2))
    text = m.group(3).strip()
    if idx == 43 and "淡い期待にとうせんぼ" in text and "塞いで曖昧" in text:
        raw_lines.append({"lrc_line": "43a", "t": t, "text": "淡い期待にとうせんぼ"})
        raw_lines.append({"lrc_line": "43b", "t": round(t + 2.57, 2), "text": "塞いで曖昧 知らん顔"})
    else:
        raw_lines.append({"lrc_line": str(idx), "t": t, "text": text})

timed_lines = []
for i, item in enumerate(raw_lines):
    t_start = item["t"]
    t_end = raw_lines[i + 1]["t"] if i + 1 < len(raw_lines) else DURATION
    text = item["text"]
    if not text:
        timed_lines.append({
            "id": item["lrc_line"],
            "t": t_start,
            "t_end": round(t_end, 3),
            "frame": int(t_start * FPS),
            "beat": round((t_start - PHASE_T0) / BEAT_SEC, 2),
            "clear_marker": True,
            "text": "",
            "echo": None,
            "chars": [],
        })
        continue

    echo_match = re.search(r"（([^）]+)）", text)
    echo = echo_match.group(1) if echo_match else None
    main_text = re.sub(r"（[^）]+）", "", text).strip()

    # Estimate uniform mora/char sweep across active window (to be refined by ear/Demucs in Stage 2)
    visible_chars = [c for c in main_text if c != " "]
    span = min(max(0.6, (t_end - t_start) * 0.78), 3.6)
    char_entries = []
    n = max(1, len(visible_chars))
    for ci, ch in enumerate(visible_chars):
        ct = t_start + (ci / n) * span
        char_entries.append({"ch": ch, "t": round(ct, 3), "frame": int(ct * FPS)})

    timed_lines.append({
        "id": item["lrc_line"],
        "t": t_start,
        "t_end": round(t_end, 3),
        "frame": int(t_start * FPS),
        "beat": round((t_start - PHASE_T0) / BEAT_SEC, 2),
        "clear_marker": False,
        "text": main_text,
        "echo": echo,
        "chars": char_entries,
    })

out_lyrics = {
    "source_lrc": "IDS.lrc",
    "fps": FPS,
    "line_count": len([x for x in timed_lines if not x["clear_marker"]]),
    "lines": timed_lines,
}
(OUT_DIR / "lyrics_timed.json").write_text(json.dumps(out_lyrics, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Wrote beat_grid.json and lyrics_timed.json ({out_lyrics['line_count']} sung lines).")
