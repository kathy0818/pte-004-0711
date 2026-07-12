export const meta = {
  name: 'transcribe-reading-4b',
  description: 'Draft LaTeX qblocks for PTE 4B reading Q1-Q16 from cropped screenshots',
  phases: [{ title: 'Transcribe', detail: 'one focused agent per reading question' }],
}
const REF = '/tmp/claude-0/-home-user-pte-004-0711/b45cb5f8-68ca-5dfd-b116-40e90dae439a/scratchpad/ref-typeset/build/paper/sec_reading_body.tex'
const STY = '/home/user/pte-004-0711/build/paper/ptestyle.sty'
const DIR = '/home/user/pte-004-0711/cropped_questions/reading'
const Q = [
  {n:1,type:'FIB',file:'R01_FIB_384_Starvation.png'},
  {n:2,type:'FIB',file:'R02_FIB_373_Information_Revolution.png'},
  {n:3,type:'FIB',file:'R03_FIB_361_Idea_of_Beauty.png'},
  {n:4,type:'FIB',file:'R04_FIB_337_Dropouts_for_Ph_D_s.png'},
  {n:5,type:'FIB',file:'R05_FIB_323_Cyberbullying.png'},
  {n:6,type:'MCM-R',file:'R06_MCM-R_116_Wound_Healing.png'},
  {n:7,type:'MCM-R',file:'R07_MCM-R_114_Persistent_Back_Pain.png'},
  {n:8,type:'RO',file:'R08_RO_367_Quantum_Behavior.png'},
  {n:9,type:'RO',file:'R09_RO_358_Valley_Fever.png'},
  {n:10,type:'FIBDD',file:'R10_FIBDD_554_Vegetative_Propagation.png'},
  {n:11,type:'FIBDD',file:'R11_FIBDD_551_Social_Norms.png'},
  {n:12,type:'FIBDD',file:'R12_FIBDD_534_Nigerian_Libraries.png'},
  {n:13,type:'FIBDD',file:'R13_FIBDD_525_Cargo_Ship_Munchen.png'},
  {n:14,type:'FIBDD',file:'R14_FIBDD_524_Lightning.png'},
  {n:15,type:'MCS-R',file:'R15_MCS-R_162_Social_Distancing.png'},
  {n:16,type:'MCS-R',file:'R16_MCS-R_156_Dual_Mode_Vehicle.png'},
]
const SCHEMA = {type:'object',additionalProperties:false,properties:{
  qblock:{type:'string'}, verbatim_check:{type:'string'}, notes:{type:'string'},
}, required:['qblock','verbatim_check','notes']}
const rules = `You are transcribing ONE PTE Core mock-exam (4B) READING question from a cropped screenshot into a LaTeX \`qblock\` for a printable study booklet. FIDELITY IS ABSOLUTE — transcribe every word EXACTLY as shown, INCLUDING the test-taker's mistakes (never correct them). Replicate colour annotations exactly. Never invent unreadable text.

STEP 1 — learn the format: Read ${STY} (macros) and ${REF} (worked examples for FIB/MCM-R/RO/FIBD&D/MCS-R). Those examples are a DIFFERENT exam (3B) — use ONLY for format/macros; transcribe YOUR image.
STEP 2 — read your crop carefully; zoom small text with Bash+Pillow crops if needed; capture the WHOLE passage.
STEP 3 — produce the qblock mirroring the SAME-type example:
  • Title: {Qn\\quad TYPE \\#ID\\ \\ Title}{中文题型 · 评分 \\textcolor{cAccent}{\\bfseries x / y}}.
  • FIB (dropdown, each blank 4 options): full passage in promptbox with blanks inline as \\rok{correct} (chosen right) or \\rno{your-wrong}{correct} (wrong). Then \\ptesub{选项 Choices（每空 4 选 1，正确项加粗）} listing each blank's 4 options with the correct one \\textbf{bold}. Then 你的答案 line + 得分 + 用时.
  • FIBD&D (drag words, shared bank): same, but the option block is \\ptesub{词库 Word Bank（拖词入空，正确答案加粗）} = one shared numbered list, correct answers \\textbf{bold}. If a blank was left empty, mark it as in the example.
  • MCM-R / MCS-R: passage promptbox; \\ptesub{题目 Question} notebox; \\ptesub{选项 Choices（正确项绿色加粗）} with correct options \\color{cFix}\\textbf{...}; then 正确答案 / 你的答案 / 本题得分 / 用时.
  • RO: the 4 (or more) shuffled paragraphs in a promptbox labelled \\textbf{1)}..\\textbf{n)} (transcribe them in the on-screen order/numbering the image shows); then 正确顺序 (green) / 你的顺序 (green if right else red) / 得分 / 用时.
  • If the image shows an expanded 解析 bubble for a blank, include it in a notebox \\ptesub{解析 Explanation}; if not expanded, omit.
  • Always append \\zh{...}: a faithful Chinese translation of the passage (you author it).
  • For MCM/MCS, mark correct options by the green highlight in the image; your answer by which you picked (red if wrong).
Return qblock + verbatim_check (raw passage + raw your-answer) + notes.`
phase('Transcribe')
const results = await parallel(Q.map(q => () =>
  agent(`${rules}\n\n=== YOUR QUESTION ===\nLabel: Q${q.n}  ·  Type: ${q.type}\nImage: ${DIR}/${q.file}`,
    { label:`R${String(q.n).padStart(2,'0')}:${q.type}`, phase:'Transcribe', schema:SCHEMA })
    .then(r => ({n:q.n, type:q.type, ...r}))))
return results.filter(Boolean).sort((a,b)=>a.n-b.n)
