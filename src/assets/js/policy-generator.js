(function () {
  var out = document.getElementById('pg-out');
  if (!out) return;
  var org = document.getElementById('pg-org'), tools = document.getElementById('pg-tools'), contact = document.getElementById('pg-contact'), risk = document.getElementById('pg-risk');
  var checks = Array.prototype.slice.call(document.querySelectorAll('[data-pg]'));
  var KEY = 'mtwai-policy';
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) { org.value = s.org || ''; tools.value = s.tools || ''; contact.value = s.contact || ''; risk.value = s.risk || 'balanced'; checks.forEach(function (c) { c.checked = s.on ? s.on.indexOf(c.getAttribute('data-pg')) !== -1 : true; }); } } catch (e) {}
  function build() {
    var name = org.value.trim() || '[Organization]', t = tools.value.trim() || '[approved tools]', c = contact.value.trim() || '[contact]', lv = risk.value;
    var on = checks.filter(function (x) { return x.checked; }).map(function (x) { return x.getAttribute('data-pg'); });
    var n = 0, L = [];
    L.push(name.toUpperCase() + ' — ARTIFICIAL INTELLIGENCE USE POLICY', 'Draft for review. Have legal, security and HR approve before adopting.', '');
    function sec(title, lines) { n++; L.push(n + '. ' + title); lines.forEach(function (l) { L.push('   - ' + l); }); L.push(''); }
    sec('Purpose and scope', ['This policy explains how people at ' + name + ' may use AI tools such as chat assistants and code assistants in their work.', 'It applies to employees, contractors and anyone acting on our behalf.']);
    sec('Approved tools', ['Approved tools: ' + t + '.', lv === 'open' ? 'Other tools may be tried with low-risk, non-confidential content. Tell ' + c + ' about useful ones.' : 'Do not use other AI tools for work until ' + c + ' has approved them.']);
    if (on.indexOf('data') !== -1) sec('Data handling', [lv === 'strict' ? 'Do not enter customer, employee, health, financial or other regulated data into any AI tool unless ' + c + ' has expressly approved that use.' : 'Do not enter customer personal data, credentials, secrets or confidential business information into AI tools that are not approved for it.', 'Remove or anonymize personal details where possible.', 'Follow our data retention and privacy commitments.']);
    if (on.indexOf('review') !== -1) sec('Human review and accountability', ['You are responsible for anything you create or send with AI assistance.', 'Verify facts, figures, citations and code before relying on them.', lv === 'open' ? 'Higher-stakes outputs need a second reviewer.' : 'Outputs used externally or for decisions affecting people need review by a qualified person.']);
    if (on.indexOf('disclosure') !== -1) sec('Disclosure', ['Be open about AI use when others would reasonably expect to know, including with customers, regulators and in published work.', 'Never present AI output as a person’s independent expert opinion.']);
    if (on.indexOf('customers') !== -1) sec('Customer-facing use', ['AI-generated customer communication needs review unless ' + c + ' has approved an automated workflow.', 'Make it clear when a customer is interacting with an automated system.', 'Provide a way to reach a person.']);
    if (on.indexOf('code') !== -1) sec('Code and technical work', ['Do not paste secrets, keys or proprietary code into unapproved tools.', 'Review AI-generated code, tests and dependencies, including licenses, before merging.', 'Follow normal security review for all code.']);
    sec('Prohibited uses', ['Using AI to deceive, harass, discriminate or infringe others’ rights.', 'Making fully automated decisions about hiring, pay, discipline, credit or similar matters affecting people' + (lv === 'open' ? ' without human review.' : '.'), 'Bypassing security controls or this policy.']);
    if (on.indexOf('incidents') !== -1) sec('Incident reporting', ['Report suspected data exposure, harmful output or policy breaches to ' + c + ' promptly.', 'Reports made in good faith will not be penalized.']);
    if (on.indexOf('review-cycle') !== -1) sec('Review of this policy', ['This policy will be reviewed at least ' + (lv === 'strict' ? 'quarterly' : 'twice a year') + ' because tools and risks change quickly.']);
    out.textContent = L.join('\n').replace(/\n+$/, '\n');
    try { localStorage.setItem(KEY, JSON.stringify({ org: org.value, tools: tools.value, contact: contact.value, risk: lv, on: on })); } catch (e) {}
  }
  [org, tools, contact].forEach(function (e) { e.addEventListener('input', build); });
  risk.addEventListener('change', build); checks.forEach(function (c) { c.addEventListener('change', build); });
  document.getElementById('pg-dl').addEventListener('click', function () {
    var blob = new Blob([out.textContent], { type: 'text/plain' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'ai-use-policy.txt'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  build();
})();
