<p align="center">
  <img src="docs/images/cover.jpg" alt="《アイディスマイル (IDSMILE)》MV 封面：午夜黑与硫酸纸白的分割构图、手工疏缝字标与瑞希" width="100%">
</p>

<h1 align="center">Hachimi-IDSMILE</h1>

<p align="center">
  <b>《アイディスマイル (IDSMILE)》同人 MV 的完整实时渲染工程</b><br>
  70–80% 场景、镜头、纸样机关与卡点排版全部由代码实时驱动，生图仅用于关键角色姿态与核心道具。
</p>

<p align="center">
  简体中文 · <a href="README.en.md">English</a>
</p>

<p align="center">
  <img alt="Canvas 2D + 2.5D" src="https://img.shields.io/badge/render-Canvas%202D%20%2B%202.5D-df2e66">
  <img alt="Vanilla ES Modules" src="https://img.shields.io/badge/JS-ES%20Modules-2c4c8a">
  <img alt="Python 3" src="https://img.shields.io/badge/Python-3-3776ab">
  <img alt="1920x1080 60fps" src="https://img.shields.io/badge/1920%C3%971080-60fps-12111a">
</p>

<p align="center">
  原曲／词曲 <b>とあ (Toa)</b> · 演唱 <b>25時、ナイトコードで。 × MEIKO</b><br>
  MV <b>Hachimi Atelier</b> × <b>哈基米 (Gemini)</b>
</p>

<p align="center">
  <a href="#成片预览">成片预览</a> ·
  <a href="#这支片子讲什么">这支片子讲什么</a> ·
  <a href="#怎么做的">怎么做的</a> ·
  <a href="#运行工程">运行工程</a> ·
  <a href="#工程文档">工程文档</a> ·
  <a href="#灵感与致谢">灵感与致谢</a>
</p>

---

## 成片预览

<table>
  <tr>
    <td width="33%"><img src="docs/images/loop_opening.webp" alt="开场：微距黄铜针眼拉紧绯红疏缝线，切入瑞希眨眼与纸样落位"></td>
    <td width="33%"><img src="docs/images/loop_chorus1.webp" alt="副歌 1：穿孔转场进入四色对位灯箱，四张纸样严丝合缝重合"></td>
    <td width="33%"><img src="docs/images/loop_final.webp" alt="最终副歌：手工牵引黄铜针，用歪斜的红线跨过空隙将四块纸样缝合"></td>
  </tr>
  <tr>
    <td align="center"><sub>开场「仮縫い」：针眼拉线与秘密折痕</sub></td>
    <td align="center"><sub>副歌 1「重なる」：穿孔匹配剪辑与四色对位灯箱</sub></td>
    <td align="center"><sub>最终副歌「繋がる」：跨过空隙的歪斜手工缝线</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/stills_grid.jpg" alt="成片九格：片名标题卡、不可修改的服装尺码标、FACE TO FACE 平视对峙、副歌 1 四色灯箱、硫酸纸とうせんぼ屏障、暮色通勤电车、电车车窗真相倒影、间奏斜切 25-ji 画报、最终副歌歪斜手工缝线" width="100%">
</p>

> 全片约 3 分 00 秒 · 1920 × 1080 · 171.01 BPM · 14 个连续段落 · 58 张抠图与道具素材 · 浏览器 60fps 实时可交互放映

---

## 这支片子讲什么

整部 MV 以一间裁缝工作室为舞台，只用一条贯穿始终的工艺规则讲述晓山瑞希与“25时，在Nightcord。”的故事——**「仮縫い（疏缝线）」**：

- 其余三位同伴（奏、真冬、绘名）的服装纸样已经完整定型；唯独瑞希的那一张底下悄悄折藏着不可言说的秘密。
- 越想靠近，红线就绷得越紧；为了维持那份灿烂的笑容，代价是亲手剪掉一部分真实的自己（`切り取って 笑って`）。
- **三段副歌各司其职，绝不重复套模板：**
  1. **副歌 1「重なる（重叠）」：** 穿孔匹配剪辑切入四色对位灯箱，短暂完美重合后一角撕裂，瑞希拉上半透明硫酸纸屏障（`とうせんぼ`），把同伴柔焦在纸背之后。
  2. **副歌 2「隠れる（躲藏）」：** 悬挂在黄铜导轨上的深蓝图纸幕布缓缓合拢，巨大的 **`隠・れ・ん・ぼ`** 镂空字形百叶窗重击落下，连歌词本身都化作遮掩自我的幕布。
  3. **最终副歌「繋がる（连结）」：** 夕阳照进工作室，四色 25-ji 丝带交织飞舞；最后落定在四拼纸样上——瑞希的那一块**依然留着明显的空隙**，但一只手握着黄铜针，用**歪斜却坚定的绯红手工针脚**跨过空隙将四人缝在一起（`こうやって繋いでいられるなら`）。

**视觉纪律：** 午夜墨（`#12111A`）、硫酸纸白（`#F4EFE6`）、绯红（`#DF2E66`）、钴蓝（`#2C4C8A`）与黄铜（`#C6A35C`）构成核心工作室色系，叠加 25-ji 官方成员代表色（奏 `#BB6588` · 真冬 `#8889CC` · 绘名 `#CCAA87` · 瑞希 `#E4A8CA`）。全片以**“静音可看懂”**与**“隐藏角色图层后依然成立（Hide Characters）”**作为验收标准。

---

## 怎么做的

| 层级 | 技术栈与工具 | 用途 |
|---|---|---|
| **核心渲染引擎** | 原生 **ES Modules JS** + **HTML5 Canvas 2D** + **`Path2D`** | 零打包、纯确定性 `draw(ctx, t, w, h, assets)` 时间轴渲染，支持 1080p60 实时放映与任意帧精准拖拽。 |
| **矢量与排版库** | 本地集成 **`flubber.mjs`**、**`svg-path-properties.mjs`**、**`opentype.mjs`** | SVG 路径变形、描边路径生长动画、日文字体（`NotoSerifCJK-Bold` / `MPLUS1p`）矢量轮廓提取与卡点动态文字。 |
| **自研 2.5D 与转场** | `stage25d.js`、`kinetic_type.js`、`full_mv.js` | 自研 `Camera25D` 透视投影（3D 翻转纸样环、立体书页展开）与双缓冲场景转场合成器。 |
| **角色与道具素材** | **Google Flow**（纯 `#00FF00` 绿幕底）+ **Python 3 / Pillow / NumPy** | 生图仅用于关键角色姿态与核心道具（黄铜针、心形别针、裁缝剪、握针之手）；Python 脚本自动化完成绿幕去溢色、2px 去白边与表情切换瞳孔像素级对齐。 |
| **音视频与质检** | 自研 **Python HTTP/1.1 Range 服务器** (`serve.py`) + **`MediaRecorder` API** + **FFmpeg** | 支持 `206 Partial Content` 实现 FLAC 精准拖拽；放映室内置一键录制 `.webm` 并支持 FFmpeg 封装音画同步 MP4。 |

---

## 运行工程

> **关于音频文件：** 为尊重版权，本仓库不含原曲商业音频。请将你本地的《アイディスマイル》无损音频（`171.01 BPM`）放入 `web/audio/idsmile_padded.flac`（片头含 1 秒静默预卷）或 `web/audio/idsmile_master.flac`。

```bash
# 1. 在仓库根目录启动支持 HTTP Range 的本地放映服务器
python3 web/serve.py 8765

# 2. 用现代浏览器打开放映室
# http://localhost:8765/web/
```

放映室内置功能：
- 顶部段落页签（Full MV / Chorus 1 Proof / 各独立段落）与底部 14 段快速跳转按钮
- **`Mute`**：一键静音检验纯视觉叙事可读性
- **`Hide Characters`**：一键隐藏全部角色立绘，单独检验 70–80% 矢量动态图形与排版是否成立
- **`Rec Proof (.webm)`**：按当前页签实时录制 60fps 视频样片

---

## 工程文档

- [FINAL_MV_DESIGN_DOC.md](FINAL_MV_DESIGN_DOC.md) —— 全片 14 段落完整终版设计规格书与技术架构文档
- [ART_DIRECTION_AND_MOTIFS_BILINGUAL.md](ART_DIRECTION_AND_MOTIFS_BILINGUAL.md) —— 美术设定、核心意象、创作理念与技术栈（中英双语）
- [VIEWER_INTRODUCTION_BILINGUAL.md](VIEWER_INTRODUCTION_BILINGUAL.md) —— 面向观众的简短观影导览（中英双语）
- [USER_DESIGN_IDEAS.md](USER_DESIGN_IDEAS.md) —— 迭代过程中沉淀的全部导演意见与设计决策汇总
- [MY_MV_DESIGN_FLOW.md](MY_MV_DESIGN_FLOW.md) —— 运动节奏、镜头语法与复盘设计工作流

---

## 灵感与致谢

本项目深受以下开源 MV 工程与创作者生态启发：
- **RepressedAlliance** 系列开源 MV：[Opus5.5-MeltDown](https://github.com/RepressedAlliance/Opus5.5-MeltDown) · [CurlewCornice-YoungGirlA](https://github.com/RepressedAlliance/CurlewCornice-YoungGirlA) · [Fable5.2-Kokoro](https://github.com/RepressedAlliance/Fable5.2-Kokoro) · [CurlewCornice-LostOnesWeeping](https://github.com/RepressedAlliance/CurlewCornice-LostOnesWeeping)
- **Nyankomintsu**：[world-execute-me-lyric-mv](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)
- 原曲与角色版权归 **とあ (Toa)**、**SEGA / Colorful Palette / Crypton Future Media** 所有。本仓库仅作非商业同人学习与技术交流。
