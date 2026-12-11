// Page definitions for the MTW AI site.
import { SITE, esc, hrefFor, pageHead } from './layout.mjs';
import { GUIDES, GUIDE_AREAS } from './content/guides.mjs';
import { PROMPTS, PROMPT_CATEGORIES } from './content/prompts.mjs';
import { GLOSSARY } from './content/glossary.mjs';
import { RESOURCES } from './content/resources.mjs';

const NOTE = '<p class="note">Educational information only. Tools and AI products change quickly, so verify details that matter and use your own judgment. Nothing here is legal, financial, medical or other professional advice.</p>';

const strip = (html) => String(html).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function renderBlock(b) {
  switch (b.t) {
    case 'p': return `<p>${b.v}</p>`;
    case 'h': return `<h2>${esc(b.v)}</h2>`;
    case 'ul': return `<ul>${b.v.map((i) => `<li>${i}</li>`).join('')}</ul>`;
    case 'ol': return `<ol>${b.v.map((i) => `<li>${i}</li>`).join('')}</ol>`;
    case 'tip': return `<div class="callout tip"><strong>Tip</strong><p>${b.v}</p></div>`;
    case 'warn': return `<div class="callout warn"><strong>Caution</strong><p>${b.v}</p></div>`;
    case 'prompt': return promptBlock(b.v);
  }
  return '';
}

function promptBlock(text, title = '') {
  return `<div class="prompt-block">${title ? `<div class="prompt-title">${esc(title)}</div>` : ''}<pre>${esc(text)}</pre><button class="btn btn-sm btn-ghost" type="button" data-copy>Copy prompt</button></div>`;
}

const areaOf = (id) => GUIDE_AREAS.find((a) => a.id === id);

function guideCard(g, root) {
  return `<a class="card card-link" href="${root}guides/${g.slug}/"><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><span class="more">${g.time} min read →</span></a>`;
}

function toolCards(root) {
  const tools = [
    ['prompts', 'Prompt library', `${PROMPTS.length} copy-ready prompts for work and home, filterable by category and audience.`],
    ['tools/prompt-builder', 'Prompt builder', 'Fill in role, task, context, format and quality bar to assemble a strong prompt.'],
    ['tools/token-cost-estimator', 'Token & cost estimator', 'Estimate tokens and what a prompt or workload might cost at your prices.'],
    ['tools/ai-roi-calculator', 'Time-savings calculator', 'Estimate the hours and dollars AI could save across your repeated tasks.'],
    ['tools/use-case-prioritizer', 'Use-case prioritizer', 'Score AI ideas by value, ease and risk to pick where to start.'],
    ['tools/ai-policy-generator', 'AI use policy generator', 'Answer a few questions to produce an editable starter AI policy.'],
  ];
  return tools.map(([p, t, d]) => `<a class="card card-link" href="${root}${p}/"><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Open →</span></a>`).join('');
}

function toolPage(path, title, lede, inner, script) {
  return {
    path, title, description: lede, scripts: [script],
    body: `${pageHead({ title, lede, eyebrow: 'Tool', crumbs: [{ label: 'Home', href: '../../' }, { label: 'Tools', href: '../' }, { label: title }] })}
<div class="wrap section tight stack">${inner}<p class="small muted">Runs entirely in your browser. Your entries are saved only on this device and never sent anywhere.</p>${NOTE}</div>`,
  };
}

export function buildPages() {
  const pages = [];

  // ---------- Home ----------
  pages.push({
    path: '', title: 'Home', description: SITE.description,
    body: `<section class="hero"><div class="wrap">
  <div>
    <p class="eyebrow">Practical AI, personal and professional</p>
    <h1>Work smarter with AI.</h1>
    <p class="lede">Guides, prompts, calculators and checklists to help you get more done at home and at work, safely and without the hype.</p>
    <div class="hero-actions">
      <a class="btn btn-light" href="./start/">Start here</a>
      <a class="btn btn-outline-light" href="./prompts/">Browse prompts</a>
    </div>
    <div class="hero-stats">
      <div><strong>${GUIDES.length}</strong><span>guides</span></div>
      <div><strong>${PROMPTS.length}</strong><span>prompts</span></div>
      <div><strong>5</strong><span>tools</span></div>
      <div><strong>${GLOSSARY.length}</strong><span>terms</span></div>
    </div>
  </div>
</div></section>
<div class="wrap section stack">
  <div class="grid cols-2">
    <a class="card card-link" href="./guides/#personal"><h3>For your personal life</h3><p>Plan your week, learn faster, write better, manage money wisely, and make decisions with clarity.</p><span class="more">Personal guides →</span></a>
    <a class="card card-link" href="./guides/#business"><h3>For your work and business</h3><p>Email, meetings, research, documentation, sales, support, and rolling AI out across a team.</p><span class="more">Business guides →</span></a>
  </div>
  <div><h2>For builders, architects and automators</h2><div class="grid cols-3">
    <a class="card card-link" href="./guides/#dev"><h3>Software development</h3><p>Use AI across the lifecycle to speed up design, development, testing, review and operations.</p><span class="more">Development guides →</span></a>
    <a class="card card-link" href="./guides/#arch"><h3>Architecture</h3><p>Explore options, record decisions, draw diagrams, model threats and design AI-enabled systems.</p><span class="more">Architecture guides →</span></a>
    <a class="card card-link" href="./guides/#auto"><h3>Automation &amp; agents</h3><p>Scheduled and event-driven agents that do the work without anyone kicking them off.</p><span class="more">Automation guides →</span></a>
  </div></div>
  <div><h2>Free tools</h2><div class="grid cols-3">${toolCards('./')}</div></div>
  <div><h2>Popular guides</h2><div class="grid cols-3">${['prompting-basics', 'first-week-plan', 'privacy-and-security', 'meetings', 'team-rollout', 'accuracy-and-hallucinations'].map((s) => guideCard(GUIDES.find((g) => g.slug === s), './')).join('')}</div></div>
  <div class="card"><h2 class="card-title">Two ground rules</h2><ul class="checklist"><li><strong>You stay accountable.</strong> Review and verify anything that matters before it leaves your hands.</li><li><strong>Protect sensitive information.</strong> Keep secrets, personal data and confidential material out of tools you have not vetted.</li></ul></div>
  ${NOTE}
</div>`,
  });

  // ---------- Start here ----------
  pages.push({
    path: 'start', title: 'Start here', description: 'A short path through the site for beginners and for people who want to go deeper.',
    body: `${pageHead({ title: 'Start here', eyebrow: 'Welcome', lede: 'New to AI, or want to use it more deliberately? Follow the path that fits you.', crumbs: [{ label: 'Home', href: '../' }, { label: 'Start here' }] })}
<div class="wrap section stack prose">
<h2>If you are brand new</h2>
<ol><li>Read <a href="../guides/what-ai-assistants-are/">What AI assistants are (and are not)</a>.</li><li>Learn <a href="../guides/prompting-basics/">the five-part prompt</a>.</li><li>Follow the <a href="../guides/first-week-plan/">first-week plan</a>.</li><li>Skim <a href="../guides/privacy-and-security/">privacy and security basics</a> before sharing anything sensitive.</li></ol>
<h2>If you want results at work</h2>
<ol><li><a href="../guides/email-and-communication/">Email and communication</a> and <a href="../guides/meetings/">Meetings</a> are quick wins.</li><li>Pick ideas with the <a href="../tools/use-case-prioritizer/">use-case prioritizer</a>.</li><li>Estimate value with the <a href="../tools/ai-roi-calculator/">time-savings calculator</a>.</li><li>Plan the <a href="../guides/team-rollout/">30-60-90 rollout</a> and draft a <a href="../tools/ai-policy-generator/">policy</a>.</li></ol>
<h2>If you build software</h2>
<ol><li><a href="../guides/ai-across-the-sdlc/">AI across the software development lifecycle</a></li><li><a href="../guides/ai-coding-workflow/">An AI coding workflow that holds up</a></li><li><a href="../guides/ai-testing/">Testing with AI</a></li><li><a href="../guides/context-engineering/">Context engineering</a></li></ol>
<h2>If you are an architect</h2>
<ol><li><a href="../guides/ai-for-architects/">AI for architects</a></li><li><a href="../guides/architecture-decision-records/">Architecture decision records</a></li><li><a href="../guides/trade-off-analysis-with-ai/">Trade-off analysis</a></li><li><a href="../guides/architecting-ai-systems/">Architecting AI-enabled systems</a></li></ol>
<h2>If you want work to happen without you</h2>
<ol><li><a href="../guides/automation-with-ai-agents/">Automating work with AI agents</a></li><li><a href="../guides/scheduled-ai-agents/">Scheduled agents</a></li><li><a href="../guides/event-driven-agents/">Event-driven agents</a></li><li><a href="../guides/automation-guardrails/">Guardrails for unattended agents</a></li></ol>
<h2>Measure where you are</h2>
<p>Michael Wolfgang’s site has <a href="https://michaelwolfgang.com/developer/ai-maturity/" target="_blank" rel="noopener noreferrer">AI maturity assessments</a> for individuals and teams.</p>
${NOTE}</div>`,
  });

  // ---------- Guides index ----------
  pages.push({
    path: 'guides', title: 'Guides', description: 'Practical AI guides for personal life, work, builders and safety.',
    body: `${pageHead({ title: 'Guides', eyebrow: 'Learn', lede: `${GUIDES.length} practical guides in ${GUIDE_AREAS.length} areas.`, crumbs: [{ label: 'Home', href: '../' }, { label: 'Guides' }] })}
<div class="wrap section stack">${GUIDE_AREAS.map((a) => `<section id="${a.id}"><h2>${esc(a.title)}</h2><p class="muted">${esc(a.blurb)}</p><div class="grid cols-3">${GUIDES.filter((g) => g.area === a.id).map((g) => guideCard(g, '../')).join('')}</div></section>`).join('')}${NOTE}</div>`,
  });

  // ---------- Guide pages ----------
  GUIDES.forEach((g, i) => {
    const area = areaOf(g.area);
    const siblings = GUIDES.filter((x) => x.area === g.area);
    const idx = siblings.indexOf(g);
    const prev = siblings[idx - 1], next = siblings[idx + 1];
    const nav = `<nav class="guide-nav" aria-label="More guides">${prev ? `<a href="../${prev.slug}/">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">${esc(next.title)} →</a>` : '<span></span>'}</nav>`;
    pages.push({
      path: `guides/${g.slug}`, title: g.title, description: g.summary,
      scripts: [],
      body: `${pageHead({ title: g.title, eyebrow: area.title, lede: esc(g.summary), crumbs: [{ label: 'Home', href: '../../' }, { label: 'Guides', href: '../' }, { label: area.title, href: `../#${area.id}` }] })}
<div class="wrap section"><article class="prose guide"><p class="small muted">${g.time} min read</p>${g.body.map(renderBlock).join('\n')}${nav}${NOTE}</article></div>`,
      _guide: g,
    });
  });

  // ---------- Tools index ----------
  pages.push({
    path: 'tools', title: 'Tools', description: 'Free AI tools that run in your browser: prompt builder, cost estimator, ROI calculator, prioritizer and policy generator.',
    body: `${pageHead({ title: 'Tools', eyebrow: 'Use', lede: 'Free and private. Everything runs in your browser and your entries stay on your device.', crumbs: [{ label: 'Home', href: '../' }, { label: 'Tools' }] })}
<div class="wrap section stack"><div class="grid cols-3">${toolCards('../')}</div>${NOTE}</div>`,
  });

  // ---------- Prompt library ----------
  pages.push({
    path: 'prompts', title: 'Prompt library', description: `${PROMPTS.length} copy-ready AI prompts for work and personal life.`,
    scripts: ['prompt-library.js'],
    body: `${pageHead({ title: 'Prompt library', eyebrow: 'Tool', lede: 'Copy-ready prompts. Replace the [BRACKETED] parts with your details, and never paste confidential data into a tool you have not vetted.', crumbs: [{ label: 'Home', href: '../' }, { label: 'Prompts' }] })}
<div class="wrap section tight stack">
<div class="lib-controls card">
  <div class="field"><label for="plq">Search prompts</label><input id="plq" type="search" placeholder="e.g. meeting, budget, resume" autocomplete="off"></div>
  <div class="field"><span class="label">Audience</span><div class="chip-row" id="pl-aud"><button class="chip" type="button" data-aud="all" aria-pressed="true">All</button><button class="chip" type="button" data-aud="personal" aria-pressed="false">Personal</button><button class="chip" type="button" data-aud="work" aria-pressed="false">Work</button></div></div>
  <div class="field"><span class="label">Category</span><div class="chip-row" id="pl-cat"><button class="chip" type="button" data-cat="all" aria-pressed="true">All</button>${PROMPT_CATEGORIES.map((c) => `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div></div>
  <p class="small muted" id="pl-count" aria-live="polite"></p>
</div>
<div id="pl-list" class="prompt-list">${PROMPTS.map((p) => `<div class="prompt-item" id="${p.id}" data-cat="${esc(p.cat)}" data-aud="${p.aud}" data-text="${esc((p.title + ' ' + p.cat + ' ' + p.text).toLowerCase())}"><div class="prompt-meta"><span class="chip">${esc(p.cat)}</span><span class="chip">${p.aud === 'both' ? 'Personal + work' : p.aud === 'work' ? 'Work' : 'Personal'}</span></div>${promptBlock(p.text, p.title)}</div>`).join('')}</div>
${NOTE}</div>`,
  });

  // ---------- Tool pages ----------
  pages.push(toolPage('tools/prompt-builder', 'Prompt builder', 'Fill in the five parts of a strong prompt and copy the result.', `
<div class="grid cols-2"><div class="card">
<div class="field"><label for="pb-role">Role</label><input id="pb-role" type="text" placeholder="e.g. an experienced project manager"></div>
<div class="field"><label for="pb-task">Task</label><textarea id="pb-task" rows="3" placeholder="What should it do? e.g. draft a status update"></textarea></div>
<div class="field"><label for="pb-context">Context and source material</label><textarea id="pb-context" rows="5" placeholder="Audience, background, constraints, any text to work from"></textarea></div>
<div class="field"><label for="pb-format">Format</label><input id="pb-format" type="text" placeholder="e.g. under 150 words, three bullets, friendly tone"></div>
<div class="field"><label for="pb-quality">Quality bar and things to avoid</label><textarea id="pb-quality" rows="3" placeholder="What good looks like; what to avoid"></textarea></div>
<div class="field"><label><input type="checkbox" id="pb-ask"> Ask me clarifying questions first</label></div>
<div class="btn-row"><button class="btn btn-ghost btn-sm" id="pb-reset" type="button">Clear</button></div>
</div><div class="card"><h2 class="card-title">Your prompt</h2><pre id="pb-out" class="out-pre" aria-live="polite"></pre><div class="btn-row"><button class="btn" type="button" data-copy-target="pb-out">Copy prompt</button></div></div></div>`, 'prompt-builder.js'));

  pages.push(toolPage('tools/token-cost-estimator', 'Token & cost estimator', 'Estimate tokens in a prompt and what a workload could cost. Edit the prices to match your provider.', `
<div class="grid cols-2"><div class="card">
<div class="field"><label for="tc-text">Paste text to measure</label><textarea id="tc-text" rows="8" placeholder="Paste a prompt or document (avoid confidential content)"></textarea></div>
<div class="form-row"><div class="field"><label for="tc-out">Expected output tokens</label><input id="tc-out" type="number" min="0" value="500"></div><div class="field"><label for="tc-runs">Runs per month</label><input id="tc-runs" type="number" min="0" value="1000"></div></div>
<div class="field"><label for="tc-preset">Price preset (per 1M tokens)</label><select id="tc-preset"></select></div>
<div class="form-row"><div class="field"><label for="tc-pin">Input price ($/1M)</label><input id="tc-pin" type="number" min="0" step="0.01"></div><div class="field"><label for="tc-pout">Output price ($/1M)</label><input id="tc-pout" type="number" min="0" step="0.01"></div></div>
<p class="small muted">Presets are illustrative only. Look up your provider’s current pricing and enter it above.</p>
</div><div class="card"><h2 class="card-title">Estimate</h2><dl class="results" id="tc-results" aria-live="polite"></dl></div></div>`, 'cost-estimator.js'));

  pages.push(toolPage('tools/ai-roi-calculator', 'Time-savings calculator', 'Estimate how much time and money AI could save across tasks you repeat.', `
<div class="card"><div class="table-wrap"><table class="data" id="roi-table"><thead><tr><th>Task</th><th>Times / week</th><th>Minutes each</th><th>% saved</th><th></th></tr></thead><tbody></tbody></table></div>
<div class="btn-row"><button class="btn btn-sm" id="roi-add" type="button">Add task</button><button class="btn btn-ghost btn-sm" id="roi-reset" type="button">Reset</button></div>
<div class="form-row" style="margin-top:1rem"><div class="field"><label for="roi-rate">Value of an hour ($)</label><input id="roi-rate" type="number" min="0" value="50"></div><div class="field"><label for="roi-cost">AI tool cost per month ($)</label><input id="roi-cost" type="number" min="0" value="20"></div><div class="field"><label for="roi-weeks">Working weeks per year</label><input id="roi-weeks" type="number" min="1" max="52" value="48"></div></div></div>
<div class="card"><h2 class="card-title">Results</h2><dl class="results" id="roi-results" aria-live="polite"></dl><p class="small muted">Be conservative on “% saved” and remember to count review time. This is an illustration, not a forecast.</p></div>`, 'roi-calculator.js'));

  pages.push(toolPage('tools/use-case-prioritizer', 'Use-case prioritizer', 'Score AI ideas from 1 to 5 on value, ease and risk to see where to start.', `
<div class="card"><div class="table-wrap"><table class="data" id="uc-table"><thead><tr><th>Idea</th><th>Value<br><small>1 low – 5 high</small></th><th>Ease<br><small>1 hard – 5 easy</small></th><th>Risk<br><small>1 low – 5 high</small></th><th>Score</th><th></th></tr></thead><tbody></tbody></table></div>
<div class="btn-row"><button class="btn btn-sm" id="uc-add" type="button">Add idea</button><button class="btn btn-ghost btn-sm" id="uc-reset" type="button">Reset</button></div>
<p class="small muted">Score = value × ease, reduced by risk. High scores that also carry high risk deserve extra review and a human in the loop.</p></div>`, 'prioritizer.js'));

  pages.push(toolPage('tools/ai-policy-generator', 'AI use policy generator', 'Answer a few questions to produce an editable starter policy. Have legal, security and HR review it before adopting.', `
<div class="grid cols-2"><div class="card">
<div class="field"><label for="pg-org">Organization name</label><input id="pg-org" type="text" placeholder="Acme Co."></div>
<div class="field"><label for="pg-tools">Approved tools</label><input id="pg-tools" type="text" placeholder="e.g. Company-licensed assistant"></div>
<div class="field"><label for="pg-contact">Contact for questions</label><input id="pg-contact" type="text" placeholder="e.g. IT security team"></div>
<div class="field"><span class="label">Include these sections</span>
<label class="check"><input type="checkbox" data-pg="data" checked> Data handling</label>
<label class="check"><input type="checkbox" data-pg="review" checked> Human review</label>
<label class="check"><input type="checkbox" data-pg="disclosure" checked> Disclosure</label>
<label class="check"><input type="checkbox" data-pg="customers" checked> Customer-facing use</label>
<label class="check"><input type="checkbox" data-pg="code" checked> Code and technical work</label>
<label class="check"><input type="checkbox" data-pg="incidents" checked> Incident reporting</label>
<label class="check"><input type="checkbox" data-pg="review-cycle" checked> Review schedule</label></div>
<div class="field"><label for="pg-risk">Caution level</label><select id="pg-risk"><option value="balanced">Balanced</option><option value="strict">Strict (regulated or sensitive)</option><option value="open">Open (low-risk environment)</option></select></div>
</div><div class="card"><h2 class="card-title">Draft policy</h2><pre id="pg-out" class="out-pre policy" aria-live="polite"></pre><div class="btn-row"><button class="btn" type="button" data-copy-target="pg-out">Copy</button><button class="btn btn-ghost" id="pg-dl" type="button">Download .txt</button></div></div></div>`, 'policy-generator.js'));

  // ---------- Glossary ----------
  pages.push({
    path: 'glossary', title: 'Glossary', description: 'AI terms explained in plain English.', scripts: ['glossary.js'],
    body: `${pageHead({ title: 'Glossary', eyebrow: 'Learn', lede: `${GLOSSARY.length} AI terms in plain English.`, crumbs: [{ label: 'Home', href: '../' }, { label: 'Glossary' }] })}
<div class="wrap section tight stack"><div class="field"><label for="gq">Filter terms</label><input id="gq" type="search" placeholder="e.g. token, agent, RAG" autocomplete="off"></div>
<dl class="glossary" id="gl-list">${GLOSSARY.map((e) => `<div class="gl-item" data-text="${esc((e.term + ' ' + e.def).toLowerCase())}"><dt id="${e.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${esc(e.term)}</dt><dd>${esc(e.def)}</dd></div>`).join('')}</dl><p id="gl-none" class="muted" hidden>No matching terms.</p>${NOTE}</div>`,
  });

  // ---------- Resources ----------
  pages.push({
    path: 'resources', title: 'Resources', description: 'Trusted places to keep learning about AI.',
    body: `${pageHead({ title: 'Resources', eyebrow: 'Learn', lede: 'Primary documentation and free, widely used references. Links open in a new tab.', crumbs: [{ label: 'Home', href: '../' }, { label: 'Resources' }] })}
<div class="wrap section stack">${RESOURCES.map((g) => `<div class="card"><h2 class="card-title">${esc(g.group)}</h2><ul class="link-list">${g.items.map((i) => `<li><a class="ext" href="${i.url}" target="_blank" rel="noopener noreferrer">${esc(i.title)}</a><p>${esc(i.note)}</p></li>`).join('')}</ul></div>`).join('')}${NOTE}</div>`,
  });

  // ---------- Search ----------
  pages.push({
    path: 'search', title: 'Search', description: 'Search guides, prompts and glossary terms.', scripts: ['search.js'],
    body: `${pageHead({ title: 'Search', eyebrow: 'Find', lede: 'Search every guide, prompt, tool and glossary term.', crumbs: [{ label: 'Home', href: '../' }, { label: 'Search' }] })}
<div class="wrap section tight stack"><div class="field"><label for="sq">Search the site</label><input id="sq" type="search" placeholder="e.g. meeting notes, privacy, budget" autocomplete="off" autofocus></div><p class="small muted" id="s-status" aria-live="polite"></p><ul class="link-list" id="s-results"></ul></div>`,
  });

  // ---------- About ----------
  pages.push({
    path: 'about', title: 'About', description: 'About MTW AI.',
    body: `${pageHead({ title: 'About', eyebrow: 'MTW AI', lede: 'A free, growing collection of practical AI guidance.', crumbs: [{ label: 'Home', href: '../' }, { label: 'About' }] })}
<div class="wrap section prose stack"><p>MTW AI is a personal project by <a href="${SITE.ownerUrl}" target="_blank" rel="noopener noreferrer">${SITE.owner}</a>. It collects guides, prompts and small tools for using AI to be more productive, at home and at work.</p>
<h2>Principles</h2><ul><li><strong>Practical first:</strong> things you can try today.</li><li><strong>Private by design:</strong> tools run in your browser; nothing you enter is sent to a server.</li><li><strong>Honest about limits:</strong> AI is useful and fallible, so verification is part of every workflow.</li><li><strong>Tool-neutral:</strong> the techniques apply across assistants.</li></ul>
<h2>More from the same author</h2><ul><li><a href="${SITE.ownerUrl}" target="_blank" rel="noopener noreferrer">michaelwolfgang.com</a></li><li><a href="https://michaelwolfgang.com/developer/ai-maturity/" target="_blank" rel="noopener noreferrer">AI maturity assessments</a></li></ul>${NOTE}</div>`,
  });

  return pages;
}

export function buildSearchIndex(pages) {
  const out = [];
  for (const p of pages) {
    if (p.path === '') continue;
    if (p._guide) {
      out.push({ t: p.title, u: `${p.path}/`, k: 'Guide', x: strip(p.description + ' ' + p._guide.body.map((b) => (Array.isArray(b.v) ? b.v.join(' ') : b.v)).join(' ')).slice(0, 1500) });
    } else if (!['prompts', 'search', 'glossary'].includes(p.path) || true) {
      if (['search'].includes(p.path)) continue;
      out.push({ t: p.title, u: `${p.path}/`, k: p.path.startsWith('tools/') ? 'Tool' : 'Page', x: strip(p.description) });
    }
  }
  for (const pr of PROMPTS) out.push({ t: pr.title, u: `prompts/#${pr.id}`, k: 'Prompt', x: pr.cat + ' ' + pr.text.slice(0, 400) });
  for (const g of GLOSSARY) out.push({ t: g.term, u: `glossary/#${g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, k: 'Glossary', x: g.def });
  return out;
}
