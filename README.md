# PTE Core 备考素材整理 · 模考 4B / PTE Core Prep Materials · Mock 4B

本仓库把 PTE **学术类**模考（**PTE Core 模考 4B**）的整页长截图，按题**逐一**裁剪成单独图片（每张都**带答案/评分**），并在此基础上把每道题**逐题誊录、重新排版**成干净可打印的 **错题与详解 · 整理卷 PDF**。

This repo slices the full-page PTE **Academic** mock-exam screenshots (**PTE Core Mock 4B**) into **one image per question** (each **includes the answer / feedback**), and then **manually transcribes & re-typesets** every question into clean, printable **"错题与详解 · 整理卷" (mistakes & explanations) PDFs**.

> ## 📕 最终成品 · 整理卷 PDF / Final deliverable — the typeset booklets
> 在 **[`整理卷/`](整理卷/)** 根目录，共 5 个 PDF（[`build/`](build/) 是 LaTeX 排版源码，[`交接文档/`](交接文档/) 是制作流程）：
> In **[`整理卷/`](整理卷/)** — five PDFs (LaTeX sources in [`build/`](build/), method docs in [`交接文档/`](交接文档/)):
>
> | 文件 / File | 内容 / Content | 页数 |
> |---|---|---|
> | **`PTE模考4B_总整理卷.pdf`** ⭐ | 合订本：封面 + 目录 + 听·说·读·写全部 65 题 / the full book | 44 |
> | `PTE模考4B_听力_整理卷.pdf` | 听力 Listening 15 题 | 11 |
> | `PTE模考4B_阅读_整理卷.pdf` | 阅读 Reading 16 题 | 13 |
> | `PTE模考4B_口语_整理卷.pdf` | 口语 Speaking 30 题（含 DI 配图、AI 逐词配色）| 15 |
> | `PTE模考4B_写作_整理卷.pdf` | 写作 Writing 4 题 | 7 |
>
> 每题**忠于原图**逐字誊录：题干/原文/录音原文、范文/正确答案、你的作答、逐项评分、**彩色批改**（红=改/蓝=删/紫=插/橙=补）、口语 **AI 语音识别逐词配色**（优绿/良橙/差红），并为每题加**中文翻译**。逐题渲染后与原截图并排比对核校。/ Every question is transcribed **faithfully** from the screenshot — passage/transcript, model answer, your response, per-dimension scores, **color-coded corrections**, speaking **word-level AI-recognition colors**, plus a **Chinese translation** — then each rendered page was diffed against its source screenshot.

> **本次范围 / Scope of this round：** 这是**完整一套模考**（Listening + Reading + Speaking + Writing 全部题目），**每一道题都裁剪了**（口语是**全题型**：RA/RS/DI/RTS/ASQ 都裁，不再只留 DI；写作 SWT/WE 也全部裁）。共 **65 道主题图**，另加 **29 张「AI 评分详情」弹窗图**（`xxb`），合计 **94 张**。
> This round covers a **complete** mock exam — **every question** in Listening, Reading, Speaking, and Writing was cropped (Speaking is **all types**: RA/RS/DI/RTS/ASQ, no longer DI-only; Writing SWT/WE is fully included). **65 main crops** plus **29 "AI-scoring detail" popup crops** (`xxb`) = **94 images**.

> **关于「AI 评分详情」弹窗 / About the "AI-scoring detail" popups：** 口语/写作/听力 SST 里那些需要点开才显示的**详细评分弹窗**（Content/Pronunciation/Fluency 细项、逐词颜色标注、语法批改等）来自你提供的 `听力.docx / 口语.docx / 写作.docx`（弹窗截图打包在里面）。本轮已从 docx 解出、裁掉灰色蒙层只留白色弹窗，**按题库编号 `#xxx`/答案内容逐张对应到题**，以 `xxb` 命名紧跟在对应主图之后。**ASQ 没有弹窗**（对/错简单判分），**阅读也没有**（答案主图已完整）。
> The **detailed AI-scoring popups** for Speaking/Writing/Listening-SST (Content/Pronunciation/Fluency breakdown, word-level color coding, grammar corrections) come from the `听力.docx / 口语.docx / 写作.docx` files you provided (popup screenshots bundled inside). This round they were extracted from the docx, the gray backdrop trimmed off to keep only the white modal, **each matched to its question by bank ID `#xxx` / answer content**, and saved as the `xxb` file right after its main crop. **ASQ has no popup** (simple right/wrong score); **Reading has none** (the main crop is already complete).

---

## 📁 目录结构 / Folder structure

```
original_screenshots/          原始整页长截图 + 弹窗 docx（未改动）/ untouched originals
    听力1.jpeg 听力2.jpeg          Listening pages 1–2  (15 题/questions)
    阅读1.jpeg 阅读2.jpeg          Reading   pages 1–2  (16 题/questions)
    口语1.jpeg 口语2.jpeg 口语3.jpeg  Speaking  pages 1–3  (30 题/questions)
    写作1.jpeg                    Writing   page 1     (4 题/questions)
    listening.docx / speaking.docx / writing.docx
        — 平台里额外截的「AI 评分详情」弹窗（每题详细评分/带色标改错），
          逐题裁剪时已拆出白色弹窗挂到对应题目，见下方 xxb 文件。
        — Supplementary "AI-scoring" popup screenshots; the white modal was
          cropped out of each and attached to its question as the xxb file.

cropped_questions/             逐题裁剪成品（要交付的）/ per-question crops (the deliverable)
    listening/   L01 … L15  + L01b(SST 弹窗)            = 16 files
    reading/     R01 … R16                              = 16 files
    speaking/    S01 … S30  + 24 张弹窗(RA/RS/DI/RTS)    = 54 files
    writing/     W01 … W04  + 4 张弹窗(SWT/WE)           = 8 files
```

**命名规则 / Naming:** `前缀+序号[b]_题型_题库编号[_标题].png`
`L`=Listening, `R`=Reading, `S`=Speaking, `W`=Writing；序号两位补零，**跨图连续编号**；
题型里的 `(C)` 写成 `-C`（`RTS (C)`→`RTS-C`、`SWT (C)`→`SWT-C`、`WE (C)`→`WE-C`）；`FIBD&D`→`FIBDD`；
标题里空格→`_`、撇号删掉、只保留 `A-Za-z0-9-_`；没有独立标题的（WFD/RS/ASQ）省略标题。
`b` 后缀 = 该题的「AI 评分详情」弹窗图，紧跟在主图之后（文件名排序自然相邻）。

例 / e.g.: `L06_MCS-L_128_Insects_and_Streetlights.png`、`S19_DI_687_Death_Rates.png` + `S19b_DI_687_Death_Rates.png`（弹窗）、`W03_WE-C_17_Enhancing_Inclusivity_for_Newcomers.png` + `W03b_…`。

---

## 🎧 Listening（听力，15 题）

| # | 题型 Type | 编号 ID | 标题 Title |
|---|---|---|---|
| 01 | SST (C) | 7 | Geographical Landscape （+ L01b 评分弹窗 / popup） |
| 02 | MCM-L | 120 | Self-rescue |
| 03 | FIB-L | 195 | Political Violence |
| 04 | FIB-L | 168 | Hungry Money |
| 05 | FIB-L | 174 | Rival Silicon Valley |
| 06 | MCS-L | 128 | Insects and Streetlights |
| 07 | SMW | 119 | Forgiving |
| 08 | SMW | 115 | Marshmallow Test |
| 09 | HIW | 322 | American Indian |
| 10 | HIW | 312 | Human and Chimp |
| 11 | HIW | 311 | Animal Sounds |
| 12 | WFD | 1929 | — |
| 13 | WFD | 1926 | — |
| 14 | WFD | 1856 | — |
| 15 | WFD | 1831 | — |

## 📖 Reading（阅读，16 题）

| # | 题型 Type | 编号 ID | 标题 Title |
|---|---|---|---|
| 01 | FIB (R&W) | 384 | Starvation |
| 02 | FIB (R&W) | 373 | Information Revolution |
| 03 | FIB (R&W) | 361 | Idea of Beauty |
| 04 | FIB (R&W) | 337 | Dropouts for Ph. D. s |
| 05 | FIB (R&W) | 323 | Cyberbullying |
| 06 | MCM-R | 116 | Wound Healing |
| 07 | MCM-R | 114 | Persistent Back Pain |
| 08 | RO | 367 | Quantum Behavior |
| 09 | RO | 358 | Valley Fever |
| 10 | FIBD&D | 554 | Vegetative Propagation |
| 11 | FIBD&D | 551 | Social Norms |
| 12 | FIBD&D | 534 | Nigerian Libraries |
| 13 | FIBD&D | 525 | Cargo Ship Munchen |
| 14 | FIBD&D | 524 | Lightning |
| 15 | MCS-R | 162 | Social Distancing |
| 16 | MCS-R | 156 | Dual-Mode Vehicle |

## 🗣️ Speaking（口语，30 题，本次**全题型**裁剪）

| # | 题型 Type | 编号 ID | 标题 Title |
|---|---|---|---|
| 01 | RA | 771 | Venture Capitals |
| 02 | RA | 761 | Films |
| 03 | RA | 758 | Biodiversity Decline |
| 04 | RA | 738 | Alien Life |
| 05 | RA | 722 | Hydrogen Technology |
| 06 | RA | 717 | Train Noise |
| 07 | RA | 711 | Lecture Beginning |
| 08 | RS | 1636 | — |
| 09 | RS | 1632 | — |
| 10 | RS | 1629 | — |
| 11 | RS | 1623 | — |
| 12 | RS | 1614 | — |
| 13 | RS | 1611 | — |
| 14 | RS | 1591 | — |
| 15 | RS | 1545 | — |
| 16 | RS | 1541 | — |
| 17 | RS | 1523 | — |
| 18 | RS | 1520 | — |
| 19 | DI | 687 | Death Rates（折线图 / line chart） |
| 20 | DI | 666 | Lake（照片 / photo） |
| 21 | DI | 708 | Rock Cycle（示意图 / diagram） |
| 22 | RTS (C) | 35 | Destination Choice |
| 23 | RTS (C) | 36 | Choosing a Place |
| 24 | RTS (C) | 37 | Activity Preference |
| 25 | ASQ | 1409 | — |
| 26 | ASQ | 1397 | — |
| 27 | ASQ | 1385 | — |
| 28 | ASQ | 1369 | — |
| 29 | ASQ | 1354 | — |
| 30 | ASQ | 1351 | — |

> **弹窗 / Popups：** RA/RS/DI/RTS（S01–S24）每题都补了 `xxb` 评分弹窗（共 24 张）；**ASQ（S25–S30）没有弹窗**（对/错简单判分，主图已完整）。/ RA/RS/DI/RTS (S01–S24) each have an `xxb` popup (24 total); **ASQ (S25–S30) has none** (simple right/wrong, already complete in the main crop).

## ✍️ Writing（写作，4 题，每题都带 `xxb` 评分弹窗 / each with an `xxb` popup）

| # | 题型 Type | 编号 ID | 标题 Title |
|---|---|---|---|
| 01 | SWT (C) | 66 | Melanin |
| 02 | SWT (C) | 55 | Bridges in Digital Age |
| 03 | WE (C) | 17 | Enhancing Inclusivity for Newcomers |
| 04 | WE (C) | 18 | Improving Employee Satisfaction and Engagement |

> `(C)` 是平台自己标的，代表这题按 **PTE Core** 版本的题型/评分规则出的（Academic 模考里混入的 Core 专项题），正常裁剪即可。
> The `(C)` tag comes from the platform itself, marking a question that uses the **PTE Core** variant of that type/rubric (a Core-specific item mixed into this Academic mock).

---

## ✅ 完整性核查结果 / Completeness check

- **总计 65 道题，全部裁剪完成**：听力 15 + 阅读 16 + 口语 30 + 写作 4。/ **65 questions total, all cropped**: 15 Listening + 16 Reading + 30 Speaking + 4 Writing.
- 另有 **29 张「AI 评分详情」弹窗**（听力 SST 1 + 口语 24 + 写作 4）已从 docx 裁出并挂到对应题目（`xxb` 文件）；**每张都逐一核对了弹窗里的 `#题库编号` 或答案内容与主图一致**（部分弹窗是 `AI 评分` 版式没有编号，则读转写文本/作文内容比对确认）。合计 **94 张图**。/ Plus **29 "AI-scoring detail" popups** (1 Listening SST + 24 Speaking + 4 Writing) extracted from the docx and attached to their questions (`xxb` files); **each was verified against its `#bank-ID` or answer content** (some popups use the `AI 评分` skin without an ID — those were matched by reading the transcript/essay text). **94 images** in total.
- 已用脚本核对**题号连续性**（每部分序号 01…N 无缺号无重复），弹窗数量与题型对得上（RA/RS/DI/RTS/SST/SWT/WE 共 29 张，ASQ 与阅读无弹窗）。/ Verified **sequence-number continuity** programmatically (no gaps/dupes per section); popup counts reconcile with question types (29 for RA/RS/DI/RTS/SST/SWT/WE; none for ASQ or Reading).
- 生成 contact sheet **逐张目检边界**：每张都从题号标题开始、到该题**评分行**（`评分详情 x/x分 … 答题用时`）结束；标题没被切、没混进下一题、**没有页脚 / 翻页条 / 站点导航条 / 右侧浮动按钮残留**。/ Eyeballed every crop's boundaries via a generated contact sheet: each runs from the numbered title down to that question's **score row**, with no clipped titles, no bleed from the next question, and **no footer / pagination-bar / site-nav-bar / floating-button leftovers**.
- **DI 图表/图片、WE 作文**这类特别高的题，已单独核对图表/图片和答案区**完整无缺**。/ Extra-tall items (DI charts/photos, WE essays) were separately checked — the chart/image and answer area are **fully captured**.
- **本次没有发现「站点导航条压住真实内容」的情况**（逐张排查了每张源图的左边距，导航条只出现在每张图最顶端、第 1 题之前，不落在任何裁剪范围里）。/ **No "site nav-bar occluding real content" cases were found** (each source's left margin was scanned; the nav bar appears only at the very top of each image, before Q1, and falls outside every crop).
- **已知缺口 / Known gaps： 无。** 没有任何题目因为截图缺失/遮挡而裁不全。如果你在核对时发现某题内容不全，告诉我，我再回平台补截图。/ **None.** No question was left incomplete due to missing/obscured source. If you spot anything incomplete while reviewing, tell me and I'll re-capture it.

---

## 🛠️ 处理说明 / Processing notes
- 每张裁剪图都从**题号标题**开始，到该题的**评分/答案行**结束；已去掉页脚、翻页条、站点导航条、右侧浮动按钮。/ Each crop runs from the numbered title down to that question's score/answer line; footers, pagination bars, the site nav bar, and the right-side floating button are all excluded.
- 口语/写作/听力 SST 主截图里只有精简评分胶囊（`RA V6.0 / 评分详情 x/90分`），**详细评分（Content/Pronunciation/Fluency 细项、逐词颜色标注、语法批改等）来自 docx 里的弹窗截图**，已裁出白色弹窗部分（去掉灰色蒙层和背景里露出的浮动按钮/导航条），以 `xxb` 命名紧跟主图。/ The main screenshot only shows a compact score pill; the **detailed rubric (Content/Pronunciation/Fluency breakdown, word-level color coding, grammar corrections) comes from the popup screenshots in the docx** — the white modal was cropped out (dropping the gray backdrop and any nav-bar/floating-button showing through) and saved as the `xxb` file after its main crop.
- 原始长截图与弹窗 docx 完整保留在 `original_screenshots/`，未做任何修改。/ Originals (long screenshots + popup docx) are kept untouched in `original_screenshots/`.
