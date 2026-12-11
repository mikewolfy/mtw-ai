// Shared site shell: navigation, header, footer, and the HTML document wrapper.

export const SITE = {
  name: 'MTW AI',
  owner: 'Michael Wolfgang',
  ownerUrl: 'https://michaelwolfgang.com/',
  tagline: 'Practical guidance, tools and playbooks for working with AI and getting more done, at home and at work.',
  description:
    'MTW AI: practical guides, a prompt library, calculators and checklists for using AI to be more productive in your personal and professional life.',
};

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// `path` is a page folder relative to the site root ('' = home). `hash` optionally jumps within a page.
export const NAV = [
  { label: 'Home', path: '' },
  { label: 'Start here', path: 'start' },
  {
    group: 'Guides',
    items: [
      { label: 'All guides', path: 'guides', desc: 'Every guide in one place' },
      { label: 'Foundations', path: 'guides', hash: 'start', desc: 'Prompting and getting started' },
      { label: 'Personal life', path: 'guides', hash: 'personal', desc: 'Planning, learning, money, home' },
      { label: 'Work & business', path: 'guides', hash: 'business', desc: 'Email, meetings, teams, policy' },
      { label: 'Software development', path: 'guides', hash: 'dev', desc: 'Design, code, test, release' },
      { label: 'Architecture', path: 'guides', hash: 'arch', desc: 'Decisions, diagrams, AI systems' },
      { label: 'Automation & agents', path: 'guides', hash: 'auto', desc: 'Scheduled and event-driven work' },
      { label: 'Safety & ethics', path: 'guides', hash: 'safety', desc: 'Privacy, accuracy, kids' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { label: 'All tools', path: 'tools', desc: 'Free, private, in your browser' },
      { label: 'Prompt library', path: 'prompts', desc: 'Copy-ready prompts' },
      { label: 'Prompt builder', path: 'tools/prompt-builder', desc: 'Assemble a strong prompt' },
      { label: 'Token & cost estimator', path: 'tools/token-cost-estimator', desc: 'Estimate size and spend' },
      { label: 'Time-savings calculator', path: 'tools/ai-roi-calculator', desc: 'What is AI worth to you?' },
      { label: 'Use-case prioritizer', path: 'tools/use-case-prioritizer', desc: 'Pick the best AI ideas' },
      { label: 'AI use policy generator', path: 'tools/ai-policy-generator', desc: 'A starter policy to edit' },
    ],
  },
  {
    group: 'Learn',
    items: [
      { label: 'Glossary', path: 'glossary', desc: 'AI terms in plain English' },
      { label: 'Resources', path: 'resources', desc: 'Trusted places to learn more' },
      { label: 'Search', path: 'search', desc: 'Find anything on the site' },
      { label: 'About', path: 'about', desc: 'What this site is' },
    ],
  },
];

export const rootFor = (path) => (path ? '../'.repeat(path.split('/').length) : './');
export const hrefFor = (root, path, hash = '') => (path ? `${root}${path}/` : root) + (hash ? `#${hash}` : '');

function header(root, current) {
  const link = (item) =>
    `<a href="${hrefFor(root, item.path, item.hash)}"${item.path === current && !item.hash && item.path !== 'guides' ? ' aria-current="page"' : item.path === current && !item.hash ? ' aria-current="page"' : ''}>${esc(item.label)}${
      item.desc ? `<small>${esc(item.desc)}</small>` : ''
    }</a>`;
  const nav = NAV.map((entry) => {
    if (!entry.group) return link(entry);
    const isCurrent = entry.items.some((i) => i.path === current);
    return `<div class="nav-group">
        <button class="nav-btn${isCurrent ? ' is-current' : ''}" type="button" aria-haspopup="true" aria-expanded="false">${esc(entry.group)}</button>
        <div class="menu"><div class="menu-title">${esc(entry.group)}</div>${entry.items.map(link).join('')}</div>
      </div>`;
  }).join('\n      ');
  return `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true">AI</span>MTW AI</a>
    <nav class="nav" id="site-nav" aria-label="Main">
      ${nav}
      <a class="nav-search" href="${hrefFor(root, 'search')}" aria-label="Search the site" title="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      </a>
      <button class="theme-toggle" type="button" aria-label="Toggle light / dark theme" title="Toggle theme">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      </button>
    </nav>
    <button class="nav-toggle" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>
</header>`;
}

function footer(root) {
  const a = (path, label, hash) => `<li><a href="${hrefFor(root, path, hash)}">${esc(label)}</a></li>`;
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true">AI</span>MTW AI</a>
        <p class="tag">${esc(SITE.tagline)}</p>
      </div>
      <div>
        <h4>Guides</h4>
        <ul>${a('start', 'Start here')}${a('guides', 'Foundations', 'start')}${a('guides', 'Personal life', 'personal')}${a('guides', 'Work & business', 'business')}${a('guides', 'Software development', 'dev')}${a('guides', 'Architecture', 'arch')}${a('guides', 'Automation & agents', 'auto')}${a('guides', 'Safety & ethics', 'safety')}</ul>
      </div>
      <div>
        <h4>Tools</h4>
        <ul>${a('prompts', 'Prompt library')}${a('tools/prompt-builder', 'Prompt builder')}${a('tools/token-cost-estimator', 'Token & cost estimator')}${a('tools/ai-roi-calculator', 'Time-savings calculator')}${a('tools/use-case-prioritizer', 'Use-case prioritizer')}${a('tools/ai-policy-generator', 'AI use policy generator')}</ul>
      </div>
      <div>
        <h4>Learn</h4>
        <ul>${a('glossary', 'Glossary')}${a('resources', 'Resources')}${a('search', 'Search')}${a('about', 'About')}<li><a href="${SITE.ownerUrl}" target="_blank" rel="noopener noreferrer">${esc(SITE.owner)} ↗</a></li></ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date().getFullYear()} ${esc(SITE.owner)}. General information only, not professional advice. AI tools change quickly, so check current features, pricing and terms.</span>
    </div>
  </div>
</footer>`;
}

/** Header band at the top of inner pages. */
export function pageHead({ title, lede, eyebrow, crumbs = [] }) {
  const trail = crumbs.length
    ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs
        .map((c) => (c.href ? `<a href="${c.href}">${esc(c.label)}</a><span aria-hidden="true">/</span>` : `<span>${esc(c.label)}</span>`))
        .join('')}</nav>`
    : '';
  return `<section class="page-head"><div class="wrap">
    ${trail}
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
  </div></section>`;
}

export function renderDocument({ path, title, description, body, scripts = [], inlineHead = '' }) {
  const root = rootFor(path);
  const fullTitle = path === '' ? `${SITE.name}: Work smarter with AI` : `${title} — ${SITE.name}`;
  const desc = esc(description || SITE.description);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0e7490">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="${root}assets/css/site.css">
${inlineHead}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(root, path)}
<main id="main">
${body}
</main>
${footer(root)}
<script src="${root}assets/js/site.js"></script>
${scripts.map((s) => `<script src="${root}assets/js/${s}"></script>`).join('\n')}
</body>
</html>
`;
}
