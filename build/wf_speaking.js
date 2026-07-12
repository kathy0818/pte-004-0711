export const meta = {
  name: 'transcribe-speaking-4b',
  description: 'Draft LaTeX qblocks for PTE 4B speaking S1-S24 (RA/RS/DI/RTS) + ASQ',
  phases: [{ title: 'Transcribe', detail: 'one agent per speaking question (+1 for ASQ)' }],
}
const REF = '/tmp/claude-0/-home-user-pte-004-0711/b45cb5f8-68ca-5dfd-b116-40e90dae439a/scratchpad/ref-typeset/build/paper/sec_speaking_body.tex'
const STY = '/home/user/pte-004-0711/build/paper/ptestyle.sty'
const DIR = '/home/user/pte-004-0711/cropped_questions/speaking'
const DIimg = {19:'img/di_death_rates.png',20:'img/di_lake.png',21:'img/di_rock_cycle.png'}
const Q = [
  {n:1,type:'RA',t:'Venture Capitals',id:771},{n:2,type:'RA',t:'Peptic... (read title)',id:761},
  {n:3,type:'RA',id:758},{n:4,type:'RA',id:738},{n:5,type:'RA',id:722},{n:6,type:'RA',id:717},{n:7,type:'RA',id:711},
  {n:8,type:'RS',id:1636},{n:9,type:'RS',id:1632},{n:10,type:'RS',id:1629},{n:11,type:'RS',id:1623},
  {n:12,type:'RS',id:1614},{n:13,type:'RS',id:1611},{n:14,type:'RS',id:1591},{n:15,type:'RS',id:1545},
  {n:16,type:'RS',id:1541},{n:17,type:'RS',id:1523},{n:18,type:'RS',id:1520},
  {n:19,type:'DI',id:687},{n:20,type:'DI',id:666},{n:21,type:'DI',id:708},
  {n:22,type:'RTS',id:35},{n:23,type:'RTS',id:36},{n:24,type:'RTS',id:37},
]
// resolve exact filenames at runtime not possible; pass basenames patterns
const files = {
1:['S01_RA_771_Venture_Capitals.png','S01b_RA_771_Venture_Capitals.png'],
2:['S02_RA_761_Films.png','S02b_RA_761_Films.png'],
3:['S03_RA_758_Biodiversity_Decline.png','S03b_RA_758_Biodiversity_Decline.png'],
4:['S04_RA_738_Alien_Life.png','S04b_RA_738_Alien_Life.png'],
5:['S05_RA_722_Hydrogen_Technology.png','S05b_RA_722_Hydrogen_Technology.png'],
6:['S06_RA_717_Train_Noise.png','S06b_RA_717_Train_Noise.png'],
7:['S07_RA_711_Lecture_Beginning.png','S07b_RA_711_Lecture_Beginning.png'],
8:['S08_RS_1636.png','S08b_RS_1636.png'],9:['S09_RS_1632.png','S09b_RS_1632.png'],
10:['S10_RS_1629.png','S10b_RS_1629.png'],11:['S11_RS_1623.png','S11b_RS_1623.png'],
12:['S12_RS_1614.png','S12b_RS_1614.png'],13:['S13_RS_1611.png','S13b_RS_1611.png'],
14:['S14_RS_1591.png','S14b_RS_1591.png'],15:['S15_RS_1545.png','S15b_RS_1545.png'],
16:['S16_RS_1541.png','S16b_RS_1541.png'],17:['S17_RS_1523.png','S17b_RS_1523.png'],
18:['S18_RS_1520.png','S18b_RS_1520.png'],
19:['S19_DI_687_Death_Rates.png','S19b_DI_687_Death_Rates.png'],
20:['S20_DI_666_Lake.png','S20b_DI_666_Lake.png'],
21:['S21_DI_708_Rock_Cycle.png','S21b_DI_708_Rock_Cycle.png'],
22:['S22_RTS-C_35_Destination_Choice.png','S22b_RTS-C_35_Destination_Choice.png'],
23:['S23_RTS-C_36_Choosing_a_Place.png','S23b_RTS-C_36_Choosing_a_Place.png'],
24:['S24_RTS-C_37_Activity_Preference.png','S24b_RTS-C_37_Activity_Preference.png'],
}
const SCHEMA = {type:'object',additionalProperties:false,properties:{
  qblock:{type:'string'}, verbatim_check:{type:'string'}, notes:{type:'string'},
}, required:['qblock','verbatim_check','notes']}

const rules = `You are transcribing ONE PTE Core (4B) SPEAKING question into a LaTeX \`qblock\`. FIDELITY IS ABSOLUTE. The hardest part is the platform's "AI 语音识别" (speech recognition) which colours EVERY word by pronunciation quality — you must reproduce each word's colour EXACTLY.

Colour macros (from ${STY}): \\sg{w}=绿/优(good)  \\sy{w}=橙/琥珀/良(ok)  \\sr{w}=红/差(bad)  \\smiss{w}=红删除线(漏读/omitted, RS only)  \\pse=灰色停顿斜杠(a pause "/" shown between words). Also \\asrlegend prints the legend line, \\begin{asrbox}..\\end{asrbox} is the white recognition box, \\sfull/\\spart/\\szero colour the sub-scores (green/orange/red).

You have TWO images: the MAIN crop (passage/sentence/situation, model answer, total score, 用时) and the POPUP (…b, the AI-scoring detail: sub-scores 内容/发音/流利度 and often the clearest colour-coded recognition). Prefer whichever image shows the colour-coded recognition most clearly (usually the popup for RA; the main crop also shows it). READ EVERY WORD'S COLOUR.

STEP 1 learn format: Read ${STY} and ${REF} (RA/RS/DI/RTS/ASQ worked examples — a DIFFERENT exam, format only).
STEP 2 read BOTH images; zoom with Bash+Pillow for the recognition text so you can read each word's colour precisely.
STEP 3 produce the qblock per the SAME-type example:
  • RA: title {Qn\\quad RA \\#ID\\ \\ Title}{朗读 · 总分 \\textcolor{cAccent}{\\bfseries TOT}/90}; \\ptesub{原文 Text（朗读对象）} promptbox(passage)+\\zh; \\ptesub{你的朗读（AI 语音识别逐词配色）}\\asrlegend\\begin{asrbox} <every recognised word wrapped \\sg/\\sy/\\sr, \\pse for pauses, keep repetitions/stumbles exactly> \\end{asrbox}; then {\\small\\textbf{评分：}内容 \\sfull/\\spart{c/5} · 发音 {p/90} · 流利度 {f/90}} + 用时.
  • RS: title {Qn\\quad RS \\#ID}{复述句子 · 总分 ...}; \\ptesub{原句 Sentence（复述对象）} promptbox+\\zh; recognition asrbox = the ORIGINAL sentence words, each coloured by how it was said, with words the test-taker did NOT say marked \\smiss{word}; scores 内容(c/3)·发音·流利度 + 录音时长/用时.
  • DI: title {Qn\\quad DI \\#ID\\ \\ Title}{描述图 · 总分 ...}; \\ptesub{配图 Image}\\begin{center}\\includegraphics[width=0.85\\linewidth]{IMGPATH}\\end{center} (use the IMGPATH given to you); \\ptesub{范文 Model Answer} modelbox(the 答案/model text shown in the MAIN crop)+\\zh; \\ptesub{你的作答（AI 语音识别逐词配色）} asrbox(coloured recognition, free-form speech incl. errors); scores 内容(c/5)·发音·流利度 + 录音/用时.
  • RTS: title {Qn\\quad RTS (C) \\#ID\\ \\ Title}{情景应答 · 总分 ...}; \\ptesub{情景 Situation} promptbox(the situation prompt)+\\zh; \\ptesub{参考答案 Model Answer} modelbox(the 答案/model text in the MAIN crop)+\\zh; \\ptesub{你的作答（AI 语音识别逐词配色）} asrbox; scores 恰当性(a/90)·发音·流利度 + 录音/用时.
  • Read the exact sub-scores from the popup table (内容/发音/流利度 or 恰当性...). Total score (TOT/90) is on the main crop's 评分详情 capsule.
  • \\zh translations you author faithfully.
Return qblock + verbatim_check (raw passage/sentence/situation + raw model answer + the recognised words in order with a colour tag per word like "Venture(r) capitals(r) and(g)...") + notes.`

phase('Transcribe')
const main = await parallel(Q.map(q => () => {
  const img = DIimg[q.n] ? `\nDI image path to use in \\includegraphics: ${DIimg[q.n]}` : ''
  return agent(`${rules}\n\n=== YOUR QUESTION ===\nLabel: Q${q.n} · Type: ${q.type}\nMAIN: ${DIR}/${files[q.n][0]}\nPOPUP: ${DIR}/${files[q.n][1]}${img}`,
    { label:`S${String(q.n).padStart(2,'0')}:${q.type}`, phase:'Transcribe', schema:SCHEMA })
    .then(r => ({n:q.n, type:q.type, ...r}))
}))

// ASQ Q25-30: one agent, all six (question + answer + time; no ASR)
const asq = await agent(
`You are transcribing the 6 ASQ (Answer Short Question) items of PTE Core 4B speaking into ONE LaTeX notebox, EXACTLY like the ASQ block at the end of ${REF} (read it for format). Read ${STY} for macros.
Each ASQ crop shows: "N. ASQ #ID ASQ" header, the spoken question (transcribed on screen), "Answer: X" (the reference answer, green), a 评分详情 capsule (0/1 or 1/1), and 用时.
Read these 6 crops and build the single notebox with, for each: \\textbf{Q{n}\\quad ASQ \\#{id}}\\quad{\\footnotesize\\color{gray}（用时 mm:ss，得分 \\szero{0/1} or \\sfull{1/1}）}\\\\ then the question line, then \\zh{中文翻译}\\\\ then 参考答案：{\\color{cFix}\\textbf{Answer}}（中文词义）.
Crops:
Q25 ${DIR}/S25_ASQ_1409.png  (#1409)
Q26 ${DIR}/S26_ASQ_1397.png  (#1397)
Q27 ${DIR}/S27_ASQ_1385.png  (#1385)
Q28 ${DIR}/S28_ASQ_1369.png  (#1369)
Q29 ${DIR}/S29_ASQ_1354.png  (#1354)
Q30 ${DIR}/S30_ASQ_1351.png  (#1351)
Return the full \\begin{notebox}...\\end{notebox} (wrapped by \\ptetask{简短回答}{Answer Short Question · ASQ　Q25--30（单题 0/1）} before it) as qblock; verbatim_check = each question + answer + score/time; notes.`,
  { label:'S25-30:ASQ', phase:'Transcribe', schema:SCHEMA })

return { main: main.filter(Boolean).sort((a,b)=>a.n-b.n), asq }
