// Run from the standalone repo or the DE&TH DIARIES site checkout.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const slug = 'road-to-htb-cdep';
const standalone = fs.existsSync(path.join(__dirname, 'data.js'));
const base = standalone ? __dirname : path.join(__dirname, '../public/blogs', slug);
const canonical = standalone ? 'https://killandysec.github.io/road-to-detection-engineering/' : 'https://deathdiaries.com/blogs/road-to-htb-cdep/';
const write = (name, text) => fs.writeFileSync(path.join(base, name), text);
const d = JSON.parse(fs.readFileSync(path.join(base, 'data.js'), 'utf8').replace(/^window\.ROADMAP\s*=\s*/, '').replace(/;\s*$/, ''));
const stages = d.phases.flatMap(p => p.steps);
const modules = stages.filter(t => t.pathNumber);
assert.equal(stages.length, 28);
const prep = stages.filter(t => t.prepFor);
assert.deepEqual(prep.map(t => [stages.indexOf(t)+1, t.prepFor, t.sections, t.prepHours]),
  [[12,5,13,7], [18,9,33,32], [22,12,36,56]]);
for (const t of prep) assert.equal(stages[stages.indexOf(t)+1].pathNumber, t.prepFor);
assert.equal(modules.length, 13);
assert.deepEqual(modules.map(t => t.id), d.officialOrder);
assert.deepEqual(modules.map(t => t.pathNumber), Array.from({length:13}, (_,i) => i+1));
assert.equal(modules.reduce((n,t) => n + t.sections,0), 250);
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const num = n => String(n).padStart(2,'0');
const pos = t => num(stages.indexOf(t)+1);
const status = t => t.pathNumber ? `HTB ${num(t.pathNumber)} · ${t.sections} sections` : t.kind;
const ext = ([label, url]) => {
  assert.equal(new URL(url).protocol, 'https:');
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
};
const resources = links => links.length ? `<ul class="readings">${links.map(r=>`<li>${ext(r)}</li>`).join('')}</ul>` : '';
const goalLabel = t => t.prepFor ? 'Completion check' : 'Practice check';
function group(g) {
  const alias = g.id ? ` id="topic-${esc(g.id)}"` : '';
  const exercise = g.sample ? `<pre><code>${esc(g.sample)}</code></pre><details class="solution"><summary>Check your count</summary><p>${esc(g.check)}</p></details>` : '';
  return `<section class="reading"${alias}><h4>${esc(g.label)}</h4><p>${esc(g.text)}</p>${resources(g.links)}${exercise}</section>`;
}
function topic(t) {
  const label = esc(t.title);
  return `<div class="step">
    <label class="tick" hidden><input type="checkbox" data-stage="${t.id}" aria-label="Complete stage ${pos(t)} · ${label}"></label>
    <details class="topic" id="topic-${t.id}">
      <summary><span class="ordinal">${pos(t)}</span><span><small>${esc(status(t))}</small>${label}</span><span class="topic-chevron" aria-hidden="true">+</span></summary>
      <div class="topic-content">
        <p class="topic-summary">${esc(t.summary)}</p>
        ${t.moduleUrl ? ext([`Open HTB module ${num(t.pathNumber)}`,t.moduleUrl]) : ''}
        ${t.groups.map(group).join('\n')}
        <p class="goal"><strong>${goalLabel(t)}</strong> ${esc(t.goal)}</p>
        ${t.alternatives.length ? `<details class="optional"><summary>Optional references and paid alternatives</summary>${resources(t.alternatives)}</details>` : ''}
      </div>
    </details>
  </div>`;
}
const intro = 'Work on one stage at a time. Skip a review if you already know the material. Finish each full prep module and each path module at 100% in Academy.';
const distinction = 'The Purple introduction is required for the range. HTB recommends the background for modules 05, 09 and 12. This guide includes all three courses in full. They are separate from the 13 modules required for exam entry. The free readings cover selected concepts. HTB labs and TrainSec videos require separate access.';
const date = new Date(d.updated+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'});
const reaction = '<figure class="manga-panel"><img src="https://i.pinimg.com/736x/a6/80/1c/a6801c177dd75370cd92a33e823fe53d.jpg" alt="A puzzled, sweating Killy glances sideways in a black-and-white BLAME! panel." width="736" height="451" loading="lazy" referrerpolicy="no-referrer"><figcaption>BLAME! / Tsutomu Nihei · <a href="https://www.pinterest.com/pin/1107111520935494274/" target="_blank" rel="noopener noreferrer">source</a></figcaption></figure>';
const shell = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#080709">
  <meta name="description" content="${esc(d.summary)}">
  <meta property="og:title" content="Road to HTB CDEP">
  <meta property="og:description" content="${esc(d.summary)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="Road to HTB CDEP · DE&amp;TH DIARIES">
  <meta name="twitter:description" content="${esc(d.summary)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <link rel="canonical" href="${canonical}">
  <title>Road to HTB CDEP · DE&amp;TH DIARIES</title>
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css?v=20261219">
  <script defer src="app.js?v=20261219"></script>
</head>
<body>
  <a class="skip-link" href="#roadmap">Skip to roadmap</a>
  <main class="page">
    <a class="brand" href="https://deathdiaries.com/blogs"><img src="brand-wordmark.png" alt="DE&TH DIARIES" width="210" height="74"><span>Field notes</span></a>
    <header class="page-header">
      <h1><span>Road to</span> HTB CDEP</h1>
      <figure class="architecture"><img class="cyber-industrial" src="cyber-industrial.webp" alt="Industrial towers and dense cables, in the purple DE&amp;TH DIARIES palette" width="736" height="1308" fetchpriority="high"><img class="blame-architecture" src="https://i.pinimg.com/originals/76/86/8b/76868b0a032dbe0d4eab1f9badb4a2e5.jpg" alt="Industrial architecture and narrow bridges from BLAME! by Tsutomu Nihei" referrerpolicy="no-referrer" width="900" height="900"></figure>
    </header>
    <div class="guide-intro">
      <div class="edition">Edition ${esc(d.version)} · ${date}</div>
      <p class="lead">${esc(d.summary)}</p>
      <p>${esc(intro)}</p>
      <nav class="links"><a href="#topic-purple-intro" id="resume">Start at stage 01</a><a href="roadmap.md" download>Download Markdown</a></nav>
      <div class="meter" hidden><progress value="0" max="${stages.length}" aria-label="Completed stages"></progress><output aria-live="polite"></output></div>
      <div class="storage" hidden>Progress stays in this browser. Academy tracks certification credit.</div>
      <details class="topic guide" id="changes"><summary>What changed in ${esc(d.version)}<span class="topic-chevron" aria-hidden="true">+</span></summary><ul>${d.changes.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>
      <details class="topic guide" id="path"><summary>Official HTB path · 13 modules<span class="topic-chevron" aria-hidden="true">+</span></summary><p>${esc(distinction)}</p><ol id="official-order">${modules.map(t=>`<li><a href="#topic-${t.id}">${esc(t.title)}</a></li>`).join('')}</ol>${resources(d.references)}</details>
      <details class="topic guide" id="pace"><summary>Planning a five-hour study day<span class="topic-chevron" aria-hidden="true">+</span></summary>${d.pacing.map(p=>`<p>${esc(p)}</p>`).join('')}${ext(d.references[2])}</details>
    </div>
    <section id="roadmap" aria-label="Study roadmap">
    ${d.phases.map(p=>`<section class="phase" id="${p.id}" aria-labelledby="heading-${p.id}">
      <h2 id="heading-${p.id}">${esc(p.title)}</h2>
      <div class="phase-body">${p.steps.map(topic).join('\n')}</div></section>${p.id==='detection-core' ? reaction : ''}`).join('\n')}
      <section class="phase" id="extra-help"><h2>Extra help</h2><div class="phase-body"><details class="topic guide"><summary>Optional deeper study<span class="topic-chevron" aria-hidden="true">+</span></summary>${d.extra.map(group).join('')}</details></div></section>
    </section>
    <footer class="page-footer">
      <div class="footer-links"><a href="roadmap.md" download>Markdown</a><a href="https://github.com/killandysec/road-to-detection-engineering" target="_blank" rel="noopener noreferrer">GitHub</a></div>
      <p>Reviewed ${date}.</p>
      <p class="art-credit">BLAME! / Tsutomu Nihei · <a href="https://www.pinterest.com/pin/59180182590489000/" target="_blank" rel="noopener noreferrer">artwork</a></p>
    </footer>
  </main>
</body>
</html>
`.replace(/^[ \t]+$/gm, "");
const ids = Array.from(shell.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
assert.equal(ids.length, new Set(ids).size);
for (const [,id] of shell.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id),id);
write('index.html',shell);
if (!standalone) {
  const article = shell.replace(/(src|href)="(?!https:|#|\/)/g, `$1="/blogs/${slug}/`);
  write(`../../../app/blogs/${slug}/article-html.ts`, 'export const ARTICLE_HTML = '+JSON.stringify(article)+';\n');
}
const mdLinks = links => links.map(([l,u])=>`[${l}](${u})`).join(' · ');
const md = [`# ${d.title}`,`DE&TH DIARIES · Andy · Edition ${d.version} · ${date}`, d.summary, intro, distinction, mdLinks(d.references),
  '## What changed', d.changes.map(c=>'- '+c).join('\n'),
  '## Study plan', ...d.pacing,
  '## Track your progress', 'Mark a review complete when you can pass its check. For a full prep or path module, wait until Academy shows 100%. Only the 13 modules labeled HTB 01–13 count toward the official path.',
  stages.map(t=>`- [ ] ${pos(t)} · ${t.title} — ${status(t)}`).join('\n')];
const addGroup = g => {
  md.push(`**${g.label}** · ${g.text}`);
  if(g.links.length) md.push(mdLinks(g.links));
  if(g.sample) md.push('~~~csv\n'+g.sample+'\n~~~','**Check your count** · '+g.check);
};
for(const p of d.phases) {
  md.push('## '+p.title);
  for(const t of p.steps) {
    md.push(`### ${pos(t)} · ${t.title}`, `*${status(t)}*${t.moduleUrl ? ' · '+mdLinks([['Open module in Academy',t.moduleUrl]]) : ''}`,t.summary);
    t.groups.forEach(addGroup);
    md.push(`**${goalLabel(t)}** · ${t.goal}`);
    if(t.alternatives.length) md.push('**Optional references and paid alternatives** · '+mdLinks(t.alternatives));
  }
}
md.push('## Optional deeper study');
d.extra.forEach(addGroup);
md.push('[DE&TH DIARIES](https://deathdiaries.com/blogs/road-to-htb-cdep/) · [GitHub](https://github.com/killandysec/road-to-detection-engineering)');
write('roadmap.md', md.join('\n\n')+'\n');
console.log('Built Road to HTB CDEP · 28 stages · 13 path modules (250 sections) · 3 full prep modules (82 sections)');
