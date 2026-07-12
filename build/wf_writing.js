export const meta = {
  name: 'transcribe-writing-4b',
  description: 'Draft LaTeX qblocks for PTE 4B writing W1-W4 from crops + popups',
  phases: [{ title: 'Transcribe', detail: 'one focused agent per writing question' }],
}
const REF = '/tmp/claude-0/-home-user-pte-004-0711/b45cb5f8-68ca-5dfd-b116-40e90dae439a/scratchpad/ref-typeset/build/paper/sec_writing_body.tex'
const STY = '/home/user/pte-004-0711/build/paper/ptestyle.sty'
const DIR = '/home/user/pte-004-0711/cropped_questions/writing'
const Q = [
  {n:1,type:'SWT',main:'W01_SWT-C_66_Melanin.png',pop:'W01b_SWT-C_66_Melanin.png'},
  {n:2,type:'SWT',main:'W02_SWT-C_55_Bridges_in_Digital_Age.png',pop:'W02b_SWT-C_55_Bridges_in_Digital_Age.png'},
  {n:3,type:'WE',main:'W03_WE-C_17_Enhancing_Inclusivity_for_Newcomers.png',pop:'W03b_WE-C_17_Enhancing_Inclusivity_for_Newcomers.png'},
  {n:4,type:'WE',main:'W04_WE-C_18_Improving_Employee_Satisfaction_and_Engagement.png',pop:'W04b_WE-C_18_Improving_Employee_Satisfaction_and_Engagement.png'},
]
const SCHEMA = {type:'object',additionalProperties:false,properties:{
  qblock:{type:'string'}, verbatim_check:{type:'string'}, notes:{type:'string'},
}, required:['qblock','verbatim_check','notes']}
const rules = `You are transcribing ONE PTE Core mock-exam (4B) WRITING question into a LaTeX \`qblock\`. FIDELITY IS ABSOLUTE — transcribe every word EXACTLY, INCLUDING the test-taker's mistakes (never correct them). Replicate colour annotations exactly. Never invent unreadable text.

You have TWO images:
  • MAIN crop = the question: 原文/题干 (source text or email task prompt), 范文 (model answer, WE only), 你的作答 (your response, plain), 评分胶囊 (total score) and 答题用时.
  • POPUP (…b) = the "AI 评分" detail: the per-dimension score table (单项/得分/建议 with Content/Form/... rows), and your response RE-SHOWN WITH COLOUR-CODED CORRECTIONS (红=修改, 蓝=删除, 紫=插入). USE THE POPUP for the correction marks and the score table.

STEP 1 — learn the format: Read ${STY} (macros) and ${REF} (SWT + WE worked examples). Those examples are a DIFFERENT exam (3B) — use ONLY for format/macros.
STEP 2 — read BOTH your images carefully; zoom small text with Bash+Pillow if needed.
STEP 3 — produce the qblock mirroring the SAME-type example:
  • Title: {Qn\\quad TYPE \\#ID\\ \\ Title}{x / y\\quad·\\quad 用时 mm:ss} (SWT y=8, WE y=15).
  • SWT: \\ptesub{原文 Source Text} promptbox (full source) + \\zh{...}; \\ptesub{你的作答 Your Response} youbox with any \\fix/\\del/\\ins corrections shown in the popup (if the popup shows NO colour marks, transcribe plainly — SWT here may be full marks with no corrections); \\ptesub{评分明细 Score Breakdown} using the \\scorehead + tabularx pattern (Content/Form/Grammar/Vocabulary rows, each 得分 via \\sfull/\\spart + the exact AI 建议 Chinese text); then 本题得分.
  • WE: \\ptesub{题干 Task Prompt} promptbox (the email task; render the three themes as an itemize like the example) + \\zh{...}; \\ptesub{范文 Model Answer（平台参考）} modelbox (the platform model answer) + \\zh{...}; \\ptesub{你的作答 Your Response（含批改）} youbox with the popup's colour corrections (\\fix{orig}{correct}=红/spelling/grammar, \\del=蓝, \\ins=紫); a small gray note about which corrections appeared; \\ptesub{评分明细 Score Breakdown} with all 7 rows (Content/Form/Email Conventions/Organization/Vocabulary/Grammar/Spelling) + exact 得分 + AI 建议; then 本题得分.
  • Transcribe the AI 建议 (Chinese suggestion) text for each dimension EXACTLY as in the popup.
  • \\zh translations you author faithfully (not in image).
Return qblock + verbatim_check (raw source/prompt + raw model answer + raw your-response + the score table as text) + notes (which correction marks you saw and where).`
phase('Transcribe')
const results = await parallel(Q.map(q => () =>
  agent(`${rules}\n\n=== YOUR QUESTION ===\nLabel: Q${q.n} · Type: ${q.type}\nMAIN image: ${DIR}/${q.main}\nPOPUP image: ${DIR}/${q.pop}`,
    { label:`W0${q.n}:${q.type}`, phase:'Transcribe', schema:SCHEMA })
    .then(r => ({n:q.n, type:q.type, ...r}))))
return results.filter(Boolean).sort((a,b)=>a.n-b.n)
