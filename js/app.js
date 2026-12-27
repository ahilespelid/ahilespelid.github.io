import { T, CONTACTS, SALARY, WECHAT_QR, BUDDHA } from './content.js';
import { REPOS, COLUMNS, YEARS, STACK } from './data.js';
import { about } from './about.js';

const PAGES = ['home', 'projects', 'stack', 'experience', 'contact'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8l2.7 8.1h8.5l-6.9 5 2.6 8.1L12 17l-6.9 5 2.6-8.1-6.9-5h8.5z"/></svg>';

let lang = 'zh'; // the site always opens in Chinese; EN and RU are one click away
let page = 'home', filter = 'all', scene = null, buddha = null;

// ---------- markup of each page
const view = {
  home: (t) => `
    <div class="stage home">
      <h1 class="cut">${t.name.map((x) => `<span><b>${x}</b></span>`).join(' ')}</h1>
      <p class="role cut">${t.role}</p>
      <p class="lead cut">${t.lead}</p>
      <div class="btns cut"><a class="btn solid" href="#projects">${t.toProjects}</a><a class="btn" href="#contact">${t.toContact}</a><button class="btn" data-print>${t.pdf}</button></div>
      <p class="hint">${matchMedia('(hover: hover)').matches ? t.hint : t.hintTouch}</p>
    </div>
    <dl class="facts">${t.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <section class="band red"><div class="inner">
      <h2>${t.does.title}</h2>
      <div class="does">${t.does.items.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    </div></section>`,

  projects: (t) => `
    <div class="stage low"><h1 class="title cut">${t.projects.title}</h1><p class="lead cut">${t.projects.lead}</p></div>
    <section class="band red"><div class="inner">
      <div class="filters" role="group" aria-label="${t.projects.filterLabel}">${Object.entries(t.projects.filters).map(([k, v]) => `<button data-filter="${k}" aria-pressed="${k === filter}">${v}</button>`).join('')}</div>
      <div class="plist">${cards(t)}</div>
      <p class="more">${t.projects.more}</p>
    </div></section>`,

  stack: (t) => `
    <div class="stage low stack"><h1 class="title cut">${t.stack.title}</h1><p class="lead cut" style="max-width:21em">${t.stack.lead}</p>
      <div class="collabels" aria-hidden="true">${COLUMNS.map((c) => `<span class="l">${innerWidth < 900 ? c.short : (c.key === 'other' ? t.stack.other : c.name)}</span><span class="c"></span>`).join('')}</div></div>
    <section class="band red charts" data-see><div class="inner">
      <h2>${t.stack.fwTitle}</h2><p class="sub">${t.stack.fwNote}</p>
      <ul class="hbars chart">${STACK.map(([n, v], i) => `<li><span class="n">${lang === 'ru' ? n.replace('1C-Bitrix', '1С-Битрикс') : n}</span><span class="t"><i style="--v:${v / STACK[0][1] * 100};--i:${i}"></i>${v}</span></li>`).join('')}</ul>
    </div></section>
    <section class="band paper charts" data-see><div class="inner">
      <h2>${t.stack.yearsTitle}</h2><p class="sub">${t.stack.yearsNote}</p>
      <div class="chart"><div class="years">${YEARS.map(([y, v], i) => `<button type="button" aria-label="${y}: ${v}">${v}<i style="--v:${v / Math.max(...YEARS.map((a) => a[1])) * 88};--i:${i}"></i></button>`).join('')}</div>
      <div class="xlab" aria-hidden="true">${YEARS.map(([y]) => `<span>${y}</span>`).join('')}</div></div>
    </div></section>
    <section class="band paper" style="padding-top:0"><div class="inner">
      <h2>${t.stack.groupsTitle}</h2>
      <div class="groups">${t.stack.groups.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    </div></section>`,

  experience: (t) => `
    <div class="stage low"><h1 class="title cut">${t.exp.title}</h1><p class="lead cut">${t.exp.lead}</p></div>
    <section class="band paper"><div class="inner">
      <h2>${t.exp.workTitle}</h2>
      <ol class="time">${t.exp.items.map((x) => `<li><p class="when">${x.when}</p><div><h3>${x.role}</h3><p class="where">${x.where}</p><ul>${x.did.map((d) => `<li>${d}</li>`).join('')}</ul></div></li>`).join('')}</ol>
    </div></section>
    <section class="band deep"><div class="inner two">
      <div><h2>${t.exp.eduTitle}</h2><dl class="pairs">${t.exp.edu.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      <div><h2>${t.exp.langTitle}</h2><dl class="pairs">${t.exp.langs.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
    </div></section>`,

  contact: (t) => `
    <div class="stage contact"><h1 class="title cut">${t.contact.title}</h1><p class="lead cut">${t.contact.lead}</p>
      <ul class="reach cut">
        <li><span class="k">${t.contact.city}</span><span class="v">${t.contact.cityValue}</span></li>
        <li><span class="k">${t.contact.pay}</span><span class="v">${SALARY[lang]} ${t.contact.payNote}</span></li>
        ${CONTACTS.filter((c) => c.value && (!c.only || c.only.includes(lang))).map((c) => `<li><span class="k">${c.name[lang] || c.name}</span><span class="v">${c.href ? `<a href="${c.href}"${c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${c.value}</a>` : c.value}</span><button class="copy" data-copy="${c.value}">${t.contact.copy}</button></li>`).join('')}
      </ul>${WECHAT_QR ? `<figure class="qr cut"><img src="${WECHAT_QR}" alt="WeChat QR" width="205" height="205"><figcaption>${t.contact.scan}</figcaption></figure>` : ''}</div>
    <footer class="foot"><span>${t.name.join(' ')}</span><span>${t.foot}</span></footer>`,
};

function cards(t) {
  return t.projects.items
    .filter((p) => filter === 'all' || p.tags.includes(filter))
    .map((p) => `<article class="card${p.big && filter === 'all' ? ' big paper' : ''}" data-tilt>
      <div><h3>${p.name}</h3><p class="kind">${p.kind}</p></div>
      <p class="what">${p.what}</p>
      <p class="tech">${p.tech.map((x) => `<span>${x}</span>`).join('')}</p>
      ${p.url ? `<a class="go" href="${p.url}" target="_blank" rel="noopener">${t.projects.open}</a>` : ''}
    </article>`).join('');
}

// ---------- drawing and routing
function draw() {
  const t = T[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.title = t.meta.title;
  $('meta[name=description]').content = t.meta.desc;
  $('.brand').innerHTML = `${STAR}<span>${t.brand}</span>`;
  $('.nav').setAttribute('aria-label', t.navLabel);
  $('.nav').innerHTML = PAGES.map((p) => `<a href="#${p}"${p === page ? ' aria-current="page"' : ''}>${t.nav[p]}</a>`).join('');
  $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('main').innerHTML = PAGES.map((p, i) => {
    const to = PAGES[i + 1];
    const next = to ? `<a class="next" href="#${to}"><span>${t.next}</span><b>${t.nav[to]}</b>${STAR}</a>` : '';
    return `<section class="page${p === page ? ' on' : ''}" id="p-${p}">${view[p](t)}${next}</section>`;
  }).join('');
  watch();
  fitName();
}

function go(p, first) {
  if (!PAGES.includes(p)) p = 'home';
  if (p === page && !first) return;
  page = p;
  $$('.page').forEach((x) => x.classList.toggle('on', x.id === `p-${p}`));
  $$('.nav a').forEach((a) => (a.hash === `#${p}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  scrollTo(0, 0);
  if (!first) { const h = $(`#p-${p} h1`); h.tabIndex = -1; h.focus({ preventScroll: true }); h.style.outline = 'none'; }
  fitName();
  scene?.go(p);
  buddha?.leave();
  onScroll();
}

// The name is set as a poster block: every line is as wide as the others.
function fitName() {
  const h = $('#p-home h1');
  if (!h || !h.offsetParent) return;
  const wide = innerWidth > 900;
  const width = wide ? Math.min(innerWidth * 0.36, innerHeight * 0.66, 640) : Math.min(h.parentElement.clientWidth - parseFloat(getComputedStyle(h.parentElement).paddingLeft) * 2, innerHeight * 0.4);
  for (const line of h.children) {
    line.style.fontSize = '100px';
    line.style.fontSize = `${100 * width / line.firstChild.getBoundingClientRect().width}px`;
  }
}

let seen;
function watch() {
  seen?.disconnect();
  seen = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('seen'); seen.unobserve(x.target); } }), { threshold: 0.12 });
  $$('[data-see]').forEach((x) => seen.observe(x));
}

function onScroll() {
  document.body.classList.toggle('scrolled', scrollY > 24);
  scene?.scroll(scrollY / innerHeight);
}

// ---------- events
addEventListener('hashchange', () => go(location.hash.slice(1) || 'home'));
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', fitName);
document.fonts?.ready.then(fitName);
document.fonts?.addEventListener?.('loadingdone', fitName);
document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('button');
  if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; const y = scrollY; draw(); scrollTo(0, y); }
  if (b.dataset.filter) {
    filter = b.dataset.filter;
    $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    const list = $('.plist');
    list.innerHTML = cards(T[lang]);
    if (!reduced) $$('.card', list).forEach((c, i) => c.animate([{ transform: 'rotateY(-38deg) scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: i * 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  }
  if ('print' in b.dataset) print();
  if (b.dataset.copy) {
    const t = T[lang].contact;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t.copied; } catch { b.textContent = t.copyFail; }
    setTimeout(() => { b.textContent = t.copy; }, 1800);
  }
});
if (matchMedia('(hover: hover)').matches && !reduced) {
  document.addEventListener('pointermove', (ev) => {
    const c = ev.target.closest?.('[data-tilt]');
    $$('[data-tilt]').forEach((x) => { if (x !== c) { x.style.removeProperty('--rx'); x.style.removeProperty('--ry'); } });
    if (!c) return;
    const r = c.getBoundingClientRect(), k = c.classList.contains('big') ? 3 : 7;
    c.style.setProperty('--ry', `${((ev.clientX - r.left) / r.width - 0.5) * k}deg`);
    c.style.setProperty('--rx', `${(0.5 - (ev.clientY - r.top) / r.height) * k}deg`);
  }, { passive: true });
}

// ---------- 3D
const tip = $('.tip');
function showTip(repo, x, y) {
  tip.classList.toggle('on', !!repo);
  if (!repo) return;
  const t = T[lang].tip, key = `${lang}${repo.id}`;
  if (tip.dataset.key !== key) {
    tip.dataset.key = key;
    tip.innerHTML = '<b></b><span></span><p></p>';
    tip.firstChild.textContent = repo.name.replace(/_/g, '_\u200b') || (repo.open ? t.open : t.closed);
    tip.children[1].textContent = [repo.lang, repo.year].filter(Boolean).join(', ');
    tip.lastChild.textContent = about(repo, lang) || t.other;
  }
  const w = tip.offsetWidth, h = tip.offsetHeight;
  // beside the star: right or left of it, then above or below, always inside the window
  const left = Math.max(8, Math.min(innerWidth - w - 8, x + 18 + w > innerWidth - 8 && x - 18 - w >= 8 ? x - 18 - w : x + 18));
  const top = Math.max(8, Math.min(innerHeight - h - 8, y - h - 14 < 72 ? y + 18 : y - h - 14));
  tip.style.transform = `translate(${left}px,${top}px)`;
}
function placeLabels(out) {
  const box = $('#p-stack .collabels');
  if (!box) return;
  if (!out) { box.style.opacity = 0; return; }
  box.style.opacity = out[0].show;
  const s = box.children;
  out.forEach((o, i) => {
    s[i * 2].style.transform = `translate(${o.low[0]}px,${o.low[1] + scrollY}px) translate(-50%,0)`;
    s[i * 2 + 1].textContent = o.count;
    s[i * 2 + 1].style.transform = `translate(${o.high[0]}px,${o.high[1] + scrollY}px) translate(-50%,-100%)`;
  });
}

page = PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
draw();
try {
  const { createScene } = await import('./scene.js');
  scene = createScene({ canvas: $('#scene'), repos: REPOS, columns: COLUMNS, reduced, onHover: showTip, onLabels: placeLabels });
  scene.go(page);
  const aim = (ev) => {
    if (ev.target.closest?.('.band,.facts,.foot,.head,.nav,a,button')) scene.leave();
    else scene.point(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2);
  };
  addEventListener('pointermove', aim, { passive: true });
  addEventListener('pointerdown', aim, { passive: true });
  // a finger leaves the screen right after a tap: keep the note until the next tap or scroll
  document.addEventListener('pointerleave', (ev) => { if (ev.pointerType !== 'touch') scene.leave(); });
  addEventListener('scroll', () => { if (matchMedia('(hover: none)').matches) scene.leave(); }, { passive: true });
  onScroll();
  scene.start();
  window.__scene = scene;
} catch (err) {
  console.warn('3D is off:', err);
  document.body.classList.add('no3d');
}

// ---------- the little dancer
if (BUDDHA && !reduced) {
  try {
    const { createBuddha } = await import('./buddha.js');
    buddha = createBuddha({ greeting: () => T[lang].contact.hello });
    window.__buddha = buddha;
  } catch (err) { console.warn('No dancer:', err); }
}
