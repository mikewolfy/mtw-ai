import { GUIDES_EXTRA } from './guides-extra.mjs';
// Guides. Text fields may contain simple inline HTML (<strong>, <em>, <a>, <code>).
const p = (t) => ({ t: 'p', v: t });
const h = (t) => ({ t: 'h', v: t });
const ul = (...v) => ({ t: 'ul', v });
const ol = (...v) => ({ t: 'ol', v });
const tip = (t) => ({ t: 'tip', v: t });
const warn = (t) => ({ t: 'warn', v: t });
const prompt = (t) => ({ t: 'prompt', v: t });

export const GUIDE_AREAS = [
  { id: 'start', title: 'Foundations', blurb: 'The core skills behind every good AI result: what the tools are, how to ask well, and how to improve weak answers.' },
  { id: 'personal', title: 'Personal life', blurb: 'Use AI to plan your week, learn faster, write better, decide with clarity, and run your home and career.' },
  { id: 'business', title: 'Work & business', blurb: 'Email, meetings, research, documents, sales, support, data, and rolling AI out across a team.' },
  { id: 'dev', title: 'Software development', blurb: 'AI across the software lifecycle: requirements, design, coding, testing, review, release and operations.' },
  { id: 'arch', title: 'Architecture', blurb: 'Using AI for architecture work: options, decisions, diagrams, threat models, modernization, and designing AI-enabled systems.' },
  { id: 'auto', title: 'Automation & agents', blurb: 'Make work happen without kicking it off: scheduled agents, event-driven agents, recipes and guardrails.' },
  { id: 'safety', title: 'Safety & ethics', blurb: 'Protect privacy, catch mistakes, respect copyright and fairness, and guide kids.' },
];

const BASE_GUIDES = [
  // ---------- Foundations ----------
  {
    slug: 'what-ai-assistants-are', area: 'start', title: 'What AI assistants are (and are not)', time: 6,
    summary: 'A plain-English mental model that makes every other guide easier.',
    body: [
      p('An AI assistant is software built on a <strong>large language model</strong>: a system trained on huge amounts of text to predict and produce language. You type instructions, and it writes back. It can draft, summarize, explain, brainstorm, translate, reformat, analyze and write code.'),
      h('What it is good at'),
      ul('Producing a decent first draft in seconds', 'Summarizing and restructuring long material', 'Explaining unfamiliar ideas at your level', 'Generating options, outlines, questions and examples', 'Transforming text: tone, length, format, language'),
      h('What it is not'),
      ul('<strong>Not a database of facts.</strong> It generates plausible text and can be confidently wrong (a “hallucination”).', '<strong>Not a mind reader.</strong> It only knows what you tell it in the conversation.', '<strong>Not accountable.</strong> You are responsible for anything you send, publish or decide.'),
      tip('Treat it like a fast, well-read intern: enthusiastic, tireless, and in need of clear direction and a review before the work goes out.'),
      h('Three habits that matter most'),
      ol('Give context: who it is for, what you need, what good looks like.', 'Iterate: the first answer is a draft, not a verdict.', 'Verify: check facts, numbers and anything high-stakes yourself.'),
      p('Next: <a href="../prompting-basics/">Prompting basics</a> shows exactly how to ask.'),
    ],
  },
  {
    slug: 'first-week-plan', area: 'start', title: 'Your first week with AI: a day-by-day plan', time: 7,
    summary: 'Seven small experiments that build real skill without overwhelm.',
    body: [
      p('The fastest way to get value is repetition on real tasks. Spend 15 minutes a day for a week using one assistant of your choice.'),
      ol(
        '<strong>Day 1: Explain.</strong> Ask it to explain something you have been meaning to understand, then ask follow-up questions.',
        '<strong>Day 2: Rewrite.</strong> Paste an email you wrote and ask for a clearer, shorter version. Compare.',
        '<strong>Day 3: Summarize.</strong> Give it an article or notes (nothing confidential) and ask for a summary and three action items.',
        '<strong>Day 4: Plan.</strong> Describe tomorrow’s tasks and constraints and ask for a realistic schedule.',
        '<strong>Day 5: Brainstorm.</strong> Ask for 15 ideas on a real problem, then ask it to rank them against your criteria.',
        '<strong>Day 6: Critique.</strong> Share a draft and ask it to find weak spots, unclear points and missing evidence.',
        '<strong>Day 7: Reflect.</strong> Ask which tasks saved you the most time and where it let you down. Write down three repeatable use cases.',
      ),
      tip('Keep a running note of prompts that worked. The <a href="../../prompts/">prompt library</a> is a good place to start from.'),
      p('At the end of the week, use the <a href="../../tools/ai-roi-calculator/">time-savings calculator</a> to estimate what you gained.'),
    ],
  },
  {
    slug: 'prompting-basics', area: 'start', title: 'Prompting basics: the five-part prompt', time: 8,
    summary: 'A simple structure that turns vague requests into useful results.',
    body: [
      p('Most disappointing answers come from underspecified requests. A strong prompt usually contains five parts:'),
      ol('<strong>Role:</strong> who the assistant should act as (“an experienced HR manager”).', '<strong>Task:</strong> the specific thing to do, in a verb phrase (“draft”, “compare”, “critique”).', '<strong>Context:</strong> background, audience, constraints, and any source material.', '<strong>Format:</strong> length, structure and tone (“a table with three columns”, “under 150 words”).', '<strong>Quality bar:</strong> what good looks like, and what to avoid.'),
      h('Weak versus strong'),
      p('<strong>Weak:</strong> “Write a message about the late project.”'),
      prompt('You are a calm, direct project manager. Draft a message to a client explaining that the launch will slip by one week because a vendor delivered late. Context: they are a long-time customer, a little anxious, and care most about the new date. Format: under 130 words, plain language, one clear next step. Do not blame the vendor or over-apologize.'),
      tip('Use the <a href="../../tools/prompt-builder/">prompt builder</a> to assemble these parts with a live preview.'),
      h('Extra levers'),
      ul('<strong>Show an example</strong> of the style or format you want.', '<strong>Ask for questions first:</strong> “Ask me up to five clarifying questions before you answer.”', '<strong>Set limits:</strong> word counts, reading level, things to exclude.', '<strong>Separate instructions from material</strong> using labels or quote marks, so the assistant does not confuse them.'),
    ],
  },
  {
    slug: 'prompt-patterns', area: 'start', title: 'Prompt patterns worth memorizing', time: 7,
    summary: 'Reusable moves: critique, compare, persona, step-by-step, and more.',
    body: [
      p('A few patterns cover a surprising share of everyday needs. Learn these and adapt them.'),
      h('1. Draft, critique, revise'),
      prompt('Draft [the thing]. Then critique your draft against [criteria]. Then produce an improved version.'),
      h('2. Ask me first'),
      prompt('Before you answer, ask me up to five questions that would most improve your answer. Wait for my replies.'),
      h('3. Compare options'),
      prompt('Compare [option A], [option B] and [option C] for [goal]. Use a table with these criteria: [list]. End with a recommendation and the main risk of that choice.'),
      h('4. Explain at my level'),
      prompt('Explain [topic] to someone with [background]. Use one analogy and one concrete example. Then give me three questions to test my understanding.'),
      h('5. Think step by step'),
      prompt('Work through this problem step by step, showing your assumptions. Then give a final answer and how confident you are.'),
      h('6. Counter-argument'),
      prompt('Here is my plan: [plan]. Argue against it as persuasively as you can, then tell me which objections are strongest.'),
      h('7. Template maker'),
      prompt('Turn this finished example into a reusable template with [BRACKETED] placeholders and short instructions for each one: [paste example].'),
    ],
  },
  {
    slug: 'fixing-weak-outputs', area: 'start', title: 'Fixing weak outputs: a troubleshooting guide', time: 6,
    summary: 'When the answer is generic, wrong, too long or off-tone, here is what to try.',
    body: [
      p('When a result disappoints, change one thing at a time. Use this checklist.'),
      ul(
        '<strong>Too generic?</strong> Add specifics: audience, situation, constraints, and an example of what you like.',
        '<strong>Wrong tone?</strong> Describe the tone with examples (“warm but professional, like a note from a trusted colleague”) or paste a sample of your own writing.',
        '<strong>Too long?</strong> Set a hard limit and ask for the most important points first.',
        '<strong>Made-up facts?</strong> Provide the source text and say “use only the material below; if it is not there, say so.”',
        '<strong>Missed instructions?</strong> Shorten the prompt, number the requirements, and ask it to check its answer against the list.',
        '<strong>Stuck in a rut?</strong> Start a fresh conversation with a cleaner prompt. Long, messy threads degrade quality.',
        '<strong>Needs deeper thinking?</strong> Ask for step-by-step reasoning, or use a model designed for reasoning if your tool offers one.',
      ),
      h('A useful repair prompt'),
      prompt('That is not what I needed. Here is what is wrong: [issue]. Keep [what was good]. Change [what to change]. Produce a new version.'),
      tip('Telling the assistant specifically what to keep and what to change works far better than “try again.”'),
    ],
  },

  // ---------- Personal ----------
  {
    slug: 'plan-your-week', area: 'personal', title: 'Plan your week and protect your time', time: 6,
    summary: 'Turn a pile of tasks into a realistic schedule and a short list that matters.',
    body: [
      p('AI is excellent at organizing, sequencing and pressure-testing a plan. You supply the priorities and constraints.'),
      ol('Brain-dump everything on your mind into one message.', 'Add fixed commitments, energy patterns and deadlines.', 'Ask for a realistic plan and for what to drop.'),
      prompt('Here is everything on my plate: [dump]. Fixed commitments: [list]. I focus best in the [morning/afternoon]. Identify the three outcomes that matter most this week, propose a day-by-day plan with time blocks, flag anything unrealistic, and suggest what to postpone or delegate.'),
      h('Daily and weekly rhythm'),
      ul('Each morning: ask for a “top three” and a rough timeline.', 'Each Friday: paste what you finished and ask what patterns it notices and what to carry over.', 'When overwhelmed: ask it to break one big task into 20-minute steps.'),
      tip('Keep personal data minimal. You can plan effectively without names, addresses or account numbers.'),
    ],
  },
  {
    slug: 'learn-faster', area: 'personal', title: 'Learn almost anything faster', time: 7,
    summary: 'Use AI as a patient tutor, quiz master and study planner.',
    body: [
      p('The best use of AI for learning is active: have it question you, not just lecture you.'),
      h('A simple learning loop'),
      ol('<strong>Map:</strong> ask for a learning roadmap with milestones.', '<strong>Explain:</strong> request explanations at your level with examples.', '<strong>Practice:</strong> ask for quizzes and problems, one at a time.', '<strong>Review:</strong> have it summarize what you got wrong and plan spaced review.'),
      prompt('Act as a patient tutor for [subject]. My level: [level]. Goal: [goal] in [timeframe]. Start with a short diagnostic of five questions, one at a time. Adapt to my answers and explain mistakes kindly.'),
      h('Study tips'),
      ul('Ask it to explain a concept three ways: simply, with an analogy, and with a worked example.', 'Teach it back: explain the idea in your own words and ask it to find gaps.', 'Cross-check important facts in a textbook or reliable source.'),
      warn('For graded schoolwork, follow your school’s rules on AI. Use it to learn, not to submit work that is not yours.'),
    ],
  },
  {
    slug: 'write-better', area: 'personal', title: 'Write better, faster', time: 6,
    summary: 'Drafting, editing and finding your voice without losing it.',
    body: [
      p('AI is strongest as an editor and drafting partner. You bring the ideas and the voice; it brings speed and polish.'),
      h('Workflow'),
      ol('Write a rough version yourself, even as bullet points.', 'Ask it to organize and draft from your points.', 'Edit hard: remove generic phrases, add your real examples.', 'Ask for a final pass: tighten, check clarity, fix grammar.'),
      prompt('Edit the text below for clarity and concision. Keep my voice and meaning. Do not add new claims. Show the revised version, then list the three biggest changes you made. Text: [paste]'),
      h('Keep your voice'),
      ul('Paste two or three samples of your own writing and ask it to describe your style, then reuse that description.', 'Ban phrases you dislike (“delve”, “in today’s fast-paced world”).', 'Read the result out loud. If it does not sound like you, change it.'),
      tip('Be honest about AI use where it matters, such as publications, school and some workplaces.'),
    ],
  },
  {
    slug: 'decide-with-clarity', area: 'personal', title: 'Make better decisions', time: 6,
    summary: 'Use AI to widen options, test assumptions and expose blind spots.',
    body: [
      p('AI will not decide for you, and it should not. It can help you think more completely.'),
      ul('<strong>Widen the options:</strong> “What are five approaches I have not considered?”', '<strong>Clarify criteria:</strong> “Help me define what matters most and weight it.”', '<strong>Pre-mortem:</strong> “Assume this failed in a year. List the likely reasons.”', '<strong>Steelman the other side:</strong> “Argue for the option I am rejecting.”'),
      prompt('I am deciding between [A] and [B]. Context: [situation, constraints, values]. 1) Ask me clarifying questions. 2) Build a weighted decision table. 3) Run a pre-mortem on each option. 4) Tell me what information would most change the decision.'),
      warn('For major medical, legal, tax or financial decisions, use AI to prepare good questions, then consult a qualified professional.'),
    ],
  },
  {
    slug: 'personal-finance-with-ai', area: 'personal', title: 'Personal finance with AI: use it safely', time: 7,
    summary: 'Budgets, goals and explanations, without sharing sensitive data or trusting it blindly.',
    body: [
      p('AI can explain concepts such as compound interest, expense ratios and emergency funds, help you organize a budget, and prepare questions for an advisor. It should not be your only source for decisions about money.'),
      h('Good uses'),
      ul('Explain a financial term or product in plain language', 'Draft a monthly budget from numbers you provide (rounded, no account details)', 'Compare the trade-offs of paying down debt versus investing, in general terms', 'Prepare a list of questions for a tax or financial professional'),
      prompt('Explain [concept] in plain English with a simple numeric example. Then list three common mistakes and what I should ask a qualified advisor.'),
      h('Guardrails'),
      ul('Never paste account numbers, full statements, passwords or Social Security numbers.', 'Verify any number or rule (tax limits, rates) against an official source.', 'Remember that AI may use outdated rules.'),
      p('For hands-on practice, Michael Wolfgang’s site has free <a href="https://michaelwolfgang.com/money/" target="_blank" rel="noopener noreferrer">money assessments, calculators and a financial-life game</a>. They are educational only.'),
    ],
  },
  {
    slug: 'home-and-family', area: 'personal', title: 'Home and family: everyday uses', time: 5,
    summary: 'Meals, trips, projects, gifts and the small logistics that add up.',
    body: [
      p('Some of the most satisfying uses are mundane ones.'),
      ul('<strong>Meals:</strong> “Plan five dinners under 30 minutes using chicken, rice and what is in my pantry: [list]. Include one grocery list.”', '<strong>Travel:</strong> “Draft a relaxed three-day itinerary for [place] for a family with [ages], with rainy-day backups.” Verify hours, prices and bookings.', '<strong>Projects:</strong> “I want to [fix/build]. List tools, steps and common mistakes, and when to call a professional.”', '<strong>Gifts and cards:</strong> ask for ten ideas given interests and budget, and for a warm, short message in your voice.', '<strong>Household admin:</strong> turn chaotic notes into checklists, chore charts or a calendar of recurring tasks.'),
      tip('For anything involving safety (electrical, medical, chemical), treat AI as a starting point and confirm with an expert or the manufacturer’s instructions.'),
    ],
  },
  {
    slug: 'career-growth', area: 'personal', title: 'Career growth: resume, interviews and skills', time: 7,
    summary: 'Sharpen your story, practice interviews, and plan your next skill.',
    body: [
      ul('<strong>Resume:</strong> paste a role description and your experience, and ask for tailored, truthful bullet points that show results.', '<strong>Interview practice:</strong> ask it to play the interviewer, ask one question at a time, and give feedback on each answer.', '<strong>Skill gaps:</strong> ask what skills a target role needs and a 90-day plan to close the biggest gaps.', '<strong>Negotiation:</strong> rehearse your points and responses to likely objections.'),
      prompt('Act as a hiring manager interviewing me for [role]. Ask one question at a time. After each answer, give feedback on clarity, evidence and structure, then ask the next question. Start now.'),
      warn('Never invent experience. Employers check, and your credibility is worth more than a polished line.'),
    ],
  },

  // ---------- Business ----------
  {
    slug: 'email-and-communication', area: 'business', title: 'Email and communication at work', time: 6,
    summary: 'Faster, clearer messages and a calmer inbox.',
    body: [
      ul('<strong>Draft from bullets:</strong> give the key points, audience and desired action; ask for a short email.', '<strong>Tone repair:</strong> “Rewrite this to be firm but friendly.”', '<strong>Triage:</strong> paste a long thread (with sensitive details removed) and ask for a summary, decisions needed and who owes what.', '<strong>Difficult messages:</strong> ask for three versions with different levels of directness.'),
      prompt('Write an email to [recipient/role] about [topic]. Goal: [desired outcome]. Key facts: [bullets]. Tone: [tone]. Under 120 words. Put the ask in the first two lines and end with a clear next step.'),
      tip('Always read before sending. Check names, dates, commitments and anything you did not actually intend to promise.'),
    ],
  },
  {
    slug: 'meetings', area: 'business', title: 'Better meetings: before, during and after', time: 6,
    summary: 'Agendas, notes, action items and follow-ups.',
    body: [
      ol('<strong>Before:</strong> turn a goal into a tight agenda with time boxes and decisions needed.', '<strong>During:</strong> take your own key notes, or use an approved transcription tool.', '<strong>After:</strong> convert notes into decisions, owners and dates, then a short follow-up message.'),
      prompt('From these notes, produce: 1) a five-line summary, 2) decisions made, 3) action items as a table (owner, task, due date), 4) open questions, 5) a short follow-up email to attendees. Notes: [paste]'),
      warn('Check your organization’s rules before recording or transcribing meetings, and get consent where required.'),
    ],
  },
  {
    slug: 'research-and-analysis', area: 'business', title: 'Research and analysis', time: 7,
    summary: 'Scope questions, synthesize sources and check the work.',
    body: [
      p('AI speeds the early and middle stages of research: framing the question, building an outline, and synthesizing material you supply. It is weakest on precise facts and citations, so keep verification in your hands.'),
      ol('Define the decision the research must inform.', 'Ask for sub-questions and sources of evidence to look for.', 'Gather real sources yourself, or use a tool that cites them and open each citation.', 'Ask for synthesis, contradictions and gaps.', 'Verify key claims against the original source.'),
      prompt('I need to decide [decision]. Break it into the key sub-questions, list what evidence would answer each, and suggest the best types of sources. Then, using only the text I provide next, summarize what it says and flag where sources disagree.'),
      warn('Never trust a citation, statistic or quote you have not opened and checked.'),
    ],
  },
  {
    slug: 'documents-and-sops', area: 'business', title: 'Documents, SOPs and knowledge', time: 6,
    summary: 'Turn tribal knowledge into clear, reusable documentation.',
    body: [
      ul('<strong>SOPs:</strong> describe a process in messy bullet points, and ask for a numbered procedure with roles, tools, checks and common errors.', '<strong>Templates:</strong> turn a good past document into a reusable template with placeholders.', '<strong>Summaries:</strong> condense long reports into a one-page brief for executives.', '<strong>Review:</strong> ask it to check a document for ambiguity, missing steps and inconsistent terms.'),
      prompt('Turn these notes into a standard operating procedure. Include purpose, scope, roles, prerequisites, numbered steps, a quality checklist, and common mistakes. Keep steps short and start each with a verb. Notes: [paste]'),
      tip('Have the process owner test the SOP by following it exactly. Every stumble is a fix.'),
    ],
  },
  {
    slug: 'marketing-and-sales', area: 'business', title: 'Marketing and sales', time: 7,
    summary: 'Positioning, content, outreach and objection handling.',
    body: [
      ul('<strong>Positioning:</strong> describe your customer, problem and alternatives; ask for three positioning statements and their trade-offs.', '<strong>Content:</strong> ask for an outline and angle ideas, then write the final version in your voice with real examples and data.', '<strong>Outreach:</strong> personalize with real research; avoid mass-produced spam.', '<strong>Objections:</strong> list the top objections and ask for honest, respectful responses.', '<strong>Testing:</strong> generate subject-line or headline variants to A/B test.'),
      prompt('Our product: [product]. Customer: [customer]. Their main alternatives: [alternatives]. Write three positioning statements, each with who it is for, the problem, the key benefit and the proof we would need. Point out which is riskiest.'),
      warn('Check claims for accuracy and follow advertising, privacy and anti-spam rules in your region.'),
    ],
  },
  {
    slug: 'customer-support', area: 'business', title: 'Customer support with AI', time: 6,
    summary: 'Faster, kinder responses with humans staying accountable.',
    body: [
      ul('<strong>Draft replies</strong> from your knowledge base and past good answers.', '<strong>Summarize tickets</strong> and suggest categories and priority.', '<strong>Find patterns</strong> in feedback: top issues, trends and quotes.', '<strong>Improve the help center:</strong> identify unclear articles from repeated questions.'),
      prompt('You are a support agent for [company]. Using only the policy text below, write a warm, concise reply to this customer. If the policy does not cover the situation, say what you would need to confirm. Policy: [paste]. Customer message: [paste].'),
      tip('Keep a human in the loop for refunds, safety, legal and emotional situations. Tell customers when they are talking to an AI.'),
    ],
  },
  {
    slug: 'data-and-spreadsheets', area: 'business', title: 'Data and spreadsheets', time: 6,
    summary: 'Formulas, cleaning, analysis and charts, with sanity checks.',
    body: [
      ul('<strong>Formulas:</strong> describe what you want in words; ask for the formula and an explanation.', '<strong>Cleaning:</strong> ask for steps to standardize dates, names or categories.', '<strong>Analysis:</strong> describe the columns and question, and ask which analysis to run and how to interpret it.', '<strong>Charts:</strong> ask which chart type best shows the pattern, and why.'),
      prompt('I have a sheet with columns: [columns]. I want to know [question]. Suggest the best approach, give exact formulas for [Excel/Google Sheets], explain each, and list three ways the result could be misleading.'),
      warn('Always sanity-check totals with a calculation you trust. Remove personal or confidential data before sharing with a tool.'),
    ],
  },
  {
    slug: 'team-rollout', area: 'business', title: 'Roll out AI across a team: 30-60-90 plan', time: 8,
    summary: 'A pragmatic path from curiosity to consistent, safe use.',
    body: [
      h('Days 1–30: learn and set guardrails'),
      ul('Pick one approved tool and publish a short <a href="../../tools/ai-policy-generator/">AI use policy</a>.', 'Run a one-hour workshop on <a href="../prompting-basics/">prompting</a> and <a href="../privacy-and-security/">privacy</a>.', 'Ask each person to try AI on two real tasks and share what worked.'),
      h('Days 31–60: focus on a few use cases'),
      ul('Score ideas with the <a href="../../tools/use-case-prioritizer/">use-case prioritizer</a>.', 'Pilot two or three with owners, a baseline measurement and a review date.', 'Build a shared prompt library for the winners.'),
      h('Days 61–90: embed and measure'),
      ul('Add the proven workflows to onboarding and SOPs.', 'Measure time saved and quality using the <a href="../../tools/ai-roi-calculator/">time-savings calculator</a>.', 'Retire what did not work, then pick the next batch.'),
      tip('The people closest to the work usually find the best use cases. Reward sharing, and make it safe to say “this did not work.”'),
    ],
  },
  {
    slug: 'ai-policy', area: 'business', title: 'Writing a practical AI policy', time: 6,
    summary: 'What a good, short policy covers.',
    body: [
      p('A useful policy is short enough that people read it. Cover:'),
      ul('<strong>Approved tools</strong> and how to request new ones', '<strong>Data rules:</strong> what may and may not be entered (customer data, credentials, confidential material)', '<strong>Human review</strong> requirements for external or high-stakes output', '<strong>Disclosure:</strong> when to tell customers or colleagues AI was used', '<strong>Accountability:</strong> the person using AI owns the result', '<strong>Incident reporting</strong> and a point of contact', '<strong>Review schedule:</strong> revisit every quarter'),
      p('Start from the <a href="../../tools/ai-policy-generator/">AI use policy generator</a>, then have legal, security and HR review it.'),
      warn('A generated policy is a starting point, not legal advice.'),
    ],
  },
  {
    slug: 'evaluating-ai-tools', area: 'business', title: 'How to evaluate an AI tool', time: 6,
    summary: 'A checklist for choosing tools without getting swept up in demos.',
    body: [
      ol('<strong>Job to be done:</strong> which task, and how will we measure improvement?', '<strong>Quality:</strong> test with 10–20 of your real examples, including hard ones.', '<strong>Data handling:</strong> where is data stored, is it used for training, and what are retention and deletion terms?', '<strong>Security and compliance:</strong> access controls, audit logs, certifications you need.', '<strong>Integration:</strong> does it fit tools and workflows you already use?', '<strong>Cost:</strong> per-seat versus usage pricing; estimate with the <a href="../../tools/token-cost-estimator/">cost estimator</a>.', '<strong>Exit plan:</strong> can you export your content and switch?'),
      tip('Score each finalist on the same test set. Demos are optimized; your data is the truth.'),
    ],
  },

  // ---------- Developers ----------
  {
    slug: 'ai-coding-workflow', area: 'dev', title: 'An AI coding workflow that holds up', time: 8,
    summary: 'Plan, generate, test and review so speed does not cost quality.',
    body: [
      ol('<strong>Clarify:</strong> write the goal, constraints and acceptance criteria first.', '<strong>Plan:</strong> ask for an approach and risks before any code.', '<strong>Small steps:</strong> request one change at a time so each diff is reviewable.', '<strong>Test:</strong> have it write tests first or alongside, then run them yourself.', '<strong>Review:</strong> read every line as if a stranger wrote it, because one did.', '<strong>Commit often:</strong> keep a path to roll back.'),
      prompt('Task: [goal]. Constraints: [stack, style, performance]. Before writing code, propose a plan and list risks and assumptions. After I approve, implement in small steps, include tests, and explain any trade-offs.'),
      warn('Do not paste secrets, keys or proprietary code into tools your organization has not approved. Review dependencies and licenses it suggests.'),
    ],
  },
  {
    slug: 'context-engineering', area: 'dev', title: 'Context engineering: give models what they need', time: 7,
    summary: 'The quality of an answer tracks the quality of the context.',
    body: [
      p('<strong>Context engineering</strong> is the practice of deciding what information a model sees, in what order and in what form. Better context usually beats cleverer wording.'),
      ul('<strong>Be relevant:</strong> include only material that helps. Noise dilutes attention.', '<strong>Be specific:</strong> give exact files, schemas, examples and error messages.', '<strong>Structure it:</strong> label sections and separate instructions from data.', '<strong>Ground it:</strong> supply source text and ask it to answer only from that.', '<strong>Manage length:</strong> summarize earlier steps rather than carrying everything forward.', '<strong>Persist rules:</strong> keep standing instructions (style, conventions) in a project instruction file.'),
      tip('Evaluate changes with a fixed set of test cases, so you know whether a new prompt really improved results.'),
    ],
  },
  {
    slug: 'agents-tools-mcp', area: 'dev', title: 'Agents, tools and MCP', time: 7,
    summary: 'How assistants act in the world, and how to keep that safe.',
    body: [
      p('An <strong>agent</strong> is an assistant that can plan steps and call tools: search the web, read files, run code, update a ticket. The <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Model Context Protocol (MCP)</a> is an open standard for connecting assistants to such tools and data.'),
      h('Practical guidelines'),
      ul('<strong>Least privilege:</strong> give only the access the task needs, preferably read-only first.', '<strong>Approvals:</strong> require a human click for irreversible actions: sending, deleting, paying, deploying.', '<strong>Watch for prompt injection:</strong> text in web pages or files can try to hijack instructions. Treat tool output as untrusted.', '<strong>Log and review:</strong> keep a record of what the agent did.', '<strong>Start small:</strong> automate one narrow workflow, measure, then expand.'),
      warn('An agent with broad access and no review is a risk, however smart it seems.'),
    ],
  },

  // ---------- Safety ----------
  {
    slug: 'privacy-and-security', area: 'safety', title: 'Privacy and security basics', time: 6,
    summary: 'What to keep out of prompts, and how to check a tool’s data practices.',
    body: [
      h('Do not paste'),
      ul('Passwords, API keys, recovery codes', 'Financial account numbers, government IDs, medical records', 'Confidential customer or employee data', 'Unreleased financials, trade secrets, legal matters', 'Anything your employer has said not to share'),
      h('Check each tool'),
      ul('Is my content used to train models? Can I opt out?', 'How long is data retained, and can I delete it?', 'Who can see my conversations (admins, reviewers)?', 'Does it offer business plans with stronger controls?'),
      h('Smart habits'),
      ul('Anonymize: replace names with roles and rough numbers.', 'Use work accounts for work, personal accounts for personal.', 'Turn on two-factor authentication.', 'Be wary of AI-powered phishing, cloned voices and fake video. Verify unusual requests through another channel.'),
    ],
  },
  {
    slug: 'accuracy-and-hallucinations', area: 'safety', title: 'Accuracy and hallucinations', time: 6,
    summary: 'Why AI is sometimes confidently wrong, and how to catch it.',
    body: [
      p('Models generate likely text, not verified truth. They can invent facts, sources and quotes, especially for niche topics, precise numbers and recent events.'),
      h('Lower the risk'),
      ul('Provide source text and say “answer only from this.”', 'Ask it to quote the supporting passage.', 'Ask for uncertainty: “What are you least sure about?”', 'Use tools that cite sources, then open them.', 'Check numbers, dates, names, laws and citations independently.'),
      h('Raise the checking for'),
      ul('Medical, legal, tax and safety topics', 'Anything you will publish or send to a customer', 'Calculations that drive decisions'),
      prompt('List every factual claim in your answer and mark each as well-established, uncertain, or could not verify. Tell me what to check first.'),
    ],
  },
  {
    slug: 'bias-ethics-copyright', area: 'safety', title: 'Bias, ethics and copyright', time: 6,
    summary: 'Fairness, transparency and respecting other people’s work.',
    body: [
      ul('<strong>Bias:</strong> outputs can reflect stereotypes in training data. Review hiring, lending, grading and similar uses with great care, and keep a human accountable.', '<strong>Transparency:</strong> disclose AI use where people would reasonably want to know.', '<strong>Copyright:</strong> rules are evolving. Do not present AI output as a copy of someone else’s work, and check the licenses and terms of the tool and any images or code it produces.', '<strong>Attribution:</strong> credit sources you rely on.', '<strong>Impact:</strong> consider who could be harmed by a mistake and who has no way to appeal.'),
      tip('A good test: would you be comfortable explaining exactly how AI was used to the people affected?'),
      warn('Laws vary by place and change quickly. For high-stakes uses, consult a qualified professional.'),
    ],
  },
  {
    slug: 'ai-and-kids', area: 'safety', title: 'AI and kids: guidance for parents and teachers', time: 6,
    summary: 'Healthy, age-appropriate use and open conversations.',
    body: [
      ul('<strong>Check age rules:</strong> many AI services have minimum ages and require adult involvement.', '<strong>Co-use first:</strong> explore together, and talk about what it got right and wrong.', '<strong>Teach skepticism:</strong> “Check it before you trust it.”', '<strong>Protect privacy:</strong> no real names, school, address or photos of children in prompts.', '<strong>Keep thinking in the loop:</strong> use AI to explain and quiz, not to do the homework.', '<strong>Talk about deepfakes</strong> and online manipulation in age-appropriate terms.', '<strong>Agree on family or classroom rules</strong> and revisit them as tools change.'),
      prompt('Explain [topic] to a [age]-year-old using a fun analogy. Then ask me three questions one at a time to see if I understood, and give hints instead of answers if I get stuck.'),
    ],
  },
];

export const GUIDES = [...BASE_GUIDES, ...GUIDES_EXTRA];
export const guideHref = (g) => `guides/${g.slug}`;
