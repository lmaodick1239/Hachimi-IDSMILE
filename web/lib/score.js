// Design A — Single Song Clock & Beat-Grid Utility (171.01 BPM, 30 fps)

export const BPM = 171.010;
export const BEAT_SEC = 60.0 / BPM;       // 0.3508567 s
export const BAR_SEC = 4.0 * BEAT_SEC;    // 1.4034267 s
export const PHASE_T0 = 0.0088;
export const FPS = 30;
export const DURATION_SEC = 180.631474;

export const LANDMARKS = Object.freeze({
  introStart: 0.25,
  silenceV1a: [16.50, 17.25],
  drumsInV1b: 17.75,
  dropoutPre1: [35.75, 38.75],
  chorus1Hit: 38.75,
  dropoutItai1: [61.50, 64.75],
  silenceItai1: [63.50, 64.25],
  dropoutPre2: [82.75, 85.75],
  chorus2Hit: 85.75,
  bridgeHeartbeatStart: 108.50,
  bridgeDriveStart: 116.00,
  breakDrop: 125.50,
  breakBreathStop: 142.75,
  cSectionStart: 143.25,
  cSectionDeadStop: 151.25,
  finalChorusHit: 152.25,
  codaDropout: 176.25,
  finalCutoff: 178.25,
});

export function beatAt(t) {
  return (t - PHASE_T0) / BEAT_SEC;
}

export function timeOfBeat(k) {
  return PHASE_T0 + k * BEAT_SEC;
}

export function barAt(t) {
  return beatAt(t) / 4.0;
}

/** 0..1 phase within current beat */
export function beatPhase(t) {
  const b = beatAt(t);
  return b - Math.floor(b);
}

/** Smooth 0..1 clamp */
export function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

/** Cubic ease-out */
export function easeOut3(x) {
  const u = 1 - clamp01(x);
  return 1 - u * u * u;
}

/** Beat-locked one-way impulse (0 -> 1 in 2 frames, decays cleanly, zero oscillation) */
export function beatImpulse(t, hitTime, decaySec = 0.22) {
  const dt = t - hitTime;
  if (dt < 0 || dt > decaySec) return 0;
  const rise = clamp01(dt / (2 / FPS));
  const fall = 1 - clamp01(dt / decaySec);
  return rise * fall * fall;
}

/**
 * Piecewise-linear anchors [choreoSec, flacSongSec] aligning hachimi's internal
 * choreography clock to BOTH the actual musical landmarks (silence pockets,
 * chorus drops, dead stop, final cutoff) AND the spoken/sung vocal onsets in
 * `1-02 アイディスマイル.flac`.
 */
export const FLAC_ANCHORS = Object.freeze([
  [0.00, 0.00],       // Start
  [6.35, 5.29],       // 交わる線と線
  [9.15, 8.16],       // 着飾る大好きな アレコレソレ
  [13.40, 12.36],     // そう いつだって
  [15.16, 13.93],     // 譲れないアイデンティティ
  [16.50, 16.50],     // V1A silence pocket start
  [17.25, 17.28],     // V1A silence pocket end -> Verse 1B
  [18.21, 17.75],     // 重なる円と円
  [21.07, 20.04],     // 深まる多分もっと face to face
  [25.23, 24.22],     // ねぇ いつだっけ
  [27.18, 25.87],     // 飛び越えられないマイノリティ
  [30.41, 29.28],     // 進めない行き止まりでも
  [34.24, 32.70],     // 繋いでたいから
  [36.02, 35.04],     // 外せない 秘め事
  [38.35, 37.85],     // M2 punched-hole cut start
  [38.95, 38.35],     // M2 hole cut -> Chorus 1 drop
  [39.21, 38.50],     // 惹かれあって存在 映すセカイ
  [42.56, 41.47],     // 共鳴らせたなら
  [45.06, 44.06],     // ねぇ このままで ままで 居られるかな
  [51.05, 49.87],     // 淡い期待にとうせんぼ
  [53.61, 52.67],     // 塞いで曖昧 知らん顔
  [56.77, 55.53],     // こうやって繋いで いられたなら
  [62.12, 61.00],     // いたい いたい のどっちだ
  [63.50, 63.45],     // Chorus 1 tag silence start
  [64.75, 64.35],     // Chorus 1 tag silence end -> Verse 2
  [65.39, 64.70],     // 手探り 手繰り寄せても
  [68.23, 67.10],     // 繰り返し 絡まるの気持ちの糸
  [72.22, 71.02],     // ねぇ いつだって
  [74.27, 73.03],     // 諦めたままのディスタンス
  [77.39, 76.24],     // キリのない振りはしても
  [81.05, 79.94],     // 繋いでたいから
  [82.91, 81.81],     // 外さない 秘め事
  [86.00, 85.35],     // L1 -> L2 Chorus 2 drop
  [86.42, 85.60],     // 巡り会って 存在 繋ぐセカイ
  [89.62, 88.38],     // 共鳴らせたなら
  [92.10, 91.36],     // ねぇこのままで ままでいられるかな
  [98.09, 96.89],     // 思い余って 隠れんぼ
  [100.86, 99.37],    // 迷って 混在 メランコリー
  [103.76, 102.65],   // こうやって繋いでいられたなら
  [108.50, 107.98],   // Bridge Pt 1 start
  [109.34, 108.45],   // 縫い合わせて 編み合わせて
  [113.41, 112.24],   // 繕ってさ 何が出来るだろう
  [116.00, 115.60],   // Bridge Pt 2 start
  [117.37, 116.32],   // 切り取って 笑って
  [119.51, 118.32],   // 距離とって 笑えるけど
  [123.82, 122.58],   // 笑えてるけど
  [125.50, 125.40],   // Instrumental break drop
  [142.75, 142.70],   // Break breath stop
  [143.25, 142.95],   // C-Section start
  [144.34, 143.55],   // 滲みだした境界
  [149.94, 149.14],   // もうこのままじゃ ままじゃ
  [151.55, 151.20],   // C-Section dead stop / Heart Pin unclasp
  [152.25, 151.70],   // Final Chorus explosion
  [152.71, 152.00],   // 想いあって 存在 映すセカイ
  [155.95, 154.65],   // 共鳴らせたなら
  [158.49, 157.54],   // ねぇ このままで ままで 居られるかな
  [164.33, 163.30],   // 淡い期待にとうせんぼ
  [166.90, 166.10],   // 塞いで曖昧 知らん顔 (final chorus vocal onset)
  [170.16, 169.16],   // こうやって繋いでいられるなら
  [176.85, 175.71],   // いたい いたい のどっちだ
  [178.25, 178.10],   // Final cutoff
  [DURATION_SEC, DURATION_SEC],
]);

/** Map real FLAC audio time (seconds) -> internal choreography time (seconds). */
export function songToChoreo(songSec) {
  if (songSec <= 0) return 0;
  if (songSec >= DURATION_SEC) return DURATION_SEC;
  let lo = 0, hi = FLAC_ANCHORS.length - 2;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (FLAC_ANCHORS[mid + 1][1] <= songSec) lo = mid + 1;
    else if (FLAC_ANCHORS[mid][1] > songSec) hi = mid - 1;
    else { lo = mid; break; }
  }
  const [c0, s0] = FLAC_ANCHORS[lo];
  const [c1, s1] = FLAC_ANCHORS[lo + 1];
  return c0 + ((songSec - s0) / (s1 - s0)) * (c1 - c0);
}

/** Map internal choreography time (seconds) -> real FLAC audio time (seconds). */
export function choreoToSong(choreoSec) {
  if (choreoSec <= 0) return 0;
  if (choreoSec >= DURATION_SEC) return DURATION_SEC;
  let lo = 0, hi = FLAC_ANCHORS.length - 2;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (FLAC_ANCHORS[mid + 1][0] <= choreoSec) lo = mid + 1;
    else if (FLAC_ANCHORS[mid][0] > choreoSec) hi = mid - 1;
    else { lo = mid; break; }
  }
  const [c0, s0] = FLAC_ANCHORS[lo];
  const [c1, s1] = FLAC_ANCHORS[lo + 1];
  return s0 + ((choreoSec - c0) / (c1 - c0)) * (s1 - s0);
}
