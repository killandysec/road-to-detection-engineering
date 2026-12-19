(() => {
  'use strict';
  const key = 'deathdiaries.cdep.v2.completed';
  const checks = [...document.querySelectorAll('[data-stage]')];
  const meter = document.querySelector('.meter');
  const info = document.querySelector('.storage');
  const resume = document.getElementById('resume');
  let saved = [];
  let remember = true;
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(parsed)) saved = parsed;
  } catch { remember = false; }

  function update(save) {
    const done = checks.filter(el => el.checked).map(el => el.dataset.stage);
    if (remember && save) {
      try { localStorage.setItem(key, JSON.stringify(done)); }
      catch { remember = false; }
    }
    if (!remember) info.textContent = 'Browser storage is unavailable. Progress lasts until you close or refresh this page.';
    const next = checks.findIndex(el => !el.checked);
    const number = String(next + 1).padStart(2, '0');
    resume.textContent = next === -1 ? 'Review the exam' : (done.length ? 'Continue at stage ' : 'Start at stage ') + number;
    resume.href = '#topic-' + (next === -1 ? 'official-path' : checks[next].dataset.stage);
    meter.querySelector('output').textContent = done.length + ' / ' + checks.length + ' stages';
    meter.querySelector('progress').value = done.length;
  }
  for (const el of checks) {
    el.checked = saved.includes(el.dataset.stage);
    el.parentElement.hidden = false;
    el.addEventListener('change', () => update(true));
  }
  meter.hidden = info.hidden = false;
  update(false);

  function reveal() {
    const node = document.getElementById(location.hash.slice(1));
    if (!node) return;
    for (let p = node; p; p = p.parentElement) {
      if (p.tagName === 'DETAILS') p.open = true;
    }
    node.scrollIntoView({block: 'start'});
  }
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash) reveal();
  });
  window.addEventListener('hashchange', reveal);
  reveal();
})();
