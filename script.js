(() => {
'use strict';
const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const CD = {
  books: '<path d="M10 78 L84 74 L86 88 L12 92 Z"/><path d="M16 58 L88 54 L90 70 L18 74 Z"/><path d="M8 36 L80 32 L82 48 L10 52 Z"/><path d="M24 84h30M28 65h30M20 43h30"/>',
  star: '<path d="M50 8L61 38 93 40 68 60 77 92 50 74 23 92 32 60 7 40 39 38z"/>',
  heart: '<path d="M50 88C12 62 6 36 24 22c12-9 23-2 26 8 3-10 14-17 26-8 18 14 12 40-26 66z"/>',
  mic: '<rect x="38" y="10" width="24" height="44" rx="12"/><path d="M26 44c0 18 10 28 24 28s24-10 24-28M50 72v18M36 90h28"/>',
  camera: '<path d="M12 32h76v48H12z"/><path d="M34 32l6-10h20l6 10"/><circle cx="50" cy="56" r="15"/><circle cx="50" cy="56" r="6"/><path d="M76 42h5"/>',
  chat: '<path d="M10 18h56v34H36L22 64V52H10z"/><path d="M74 36h16v32h-8v12L68 68H44v-8"/><path d="M22 30h32M22 40h22"/>',
  eye: '<path d="M6 54c18-26 70-26 88 0-18 26-70 26-88 0z"/><circle cx="50" cy="54" r="12"/><path d="M50 18V8M26 24l-6-7M74 24l6-7"/>',
  dog: '<path d="M14 46c0-6 5-9 12-9h40c6 0 10 4 10 9v8c0 5-3 7-8 7H24c-6 0-10-3-10-8z"/><path d="M74 42c0-9 5-15 12-15 6 0 10 4 10 9 0 6-5 9-11 9"/><path d="M83 28c-5 2-8 9-6 17"/><path d="M24 61v12M33 61v12M60 61v12M68 61v12"/><path d="M14 47C8 45 5 40 4 34"/><path d="M92 36h.5"/>',
  drum: '<ellipse cx="50" cy="44" rx="34" ry="10"/><path d="M16 44v26c0 6 15 10 34 10s34-4 34-10V44"/><path d="M24 52l7 25M41 54l3 26M59 54l-3 26M76 52l-7 25"/><path d="M28 8l20 30M76 6L54 36"/>',
  momo: '<path d="M8 70h84c0 12-84 12-84 0z"/><path d="M20 66c-2-14 7-24 16-24s18 10 16 24"/><path d="M28 50c3 3 6 3 9 0M36 45v6M44 50c-2 2-4 2-6 1"/><path d="M50 66c-1-12 7-20 15-20s16 8 14 20"/><path d="M57 52c3 3 6 3 9 0M65 48v5"/>',
  camcorder: '<rect x="10" y="40" width="54" height="34" rx="5"/><path d="M64 52l24-12v34L64 62"/><circle cx="24" cy="28" r="10"/><circle cx="48" cy="28" r="10"/><path d="M18 52h14"/>',
  sun: '<circle cx="50" cy="50" r="17"/><path d="M50 8v13M50 79v13M8 50h13M79 50h13M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/>',
  nepal: '<path d="M24 6v90"/><path d="M24 10l46 32H40l34 36H24z"/><path d="M33 30c4 6 12 6 16 0"/><circle cx="40" cy="62" r="6"/>',
  notes: '<ellipse cx="26" cy="74" rx="11" ry="8" transform="rotate(-20 26 74)"/><ellipse cx="70" cy="64" rx="11" ry="8" transform="rotate(-20 70 64)"/><path d="M36 71V22l44-10v50"/><path d="M36 34l44-10"/><path d="M12 30c4-2 7 0 7 4M86 82c3 1 5 4 4 7"/>',
  headphones: '<path d="M18 62V50c0-18 14-32 32-32s32 14 32 32v12"/><rect x="11" y="56" width="17" height="27" rx="6"/><rect x="72" y="56" width="17" height="27" rx="6"/>',
  hoover: '<path d="M38 94V42h24v52"/><path d="M30 94h40"/><path d="M36 42l3-8h22l3 8"/><path d="M42 34c0-9 4-15 8-15s8 6 8 15"/><path d="M50 19V7"/><path d="M43 50h5v9h-5zM52 50h5v9h-5z"/><path d="M42 68h16M42 80h16"/>',
  box: '<path d="M12 34l38-15 38 15v41L50 90 12 75z"/><path d="M12 34l38 15 38-15M50 49v41"/><path d="M31 26l38 15v12"/>'
};
const doodle = k => `<svg class="doodle" viewBox="0 0 100 100" aria-hidden="true">${CD[k] || CD.star}</svg>`;

const cap = t => String(t).charAt(0) + String(t).slice(1);
const h2 = (a, b, emoji) => `<h2>${a} <em>${b}</em>${emoji ? ` <span class="emo">${emoji}</span>` : ''}</h2>`;
const links = ls => ls && ls.length ? `<p class="links">${ls.map(l => `<a href="${l.u}" target="_blank" rel="noopener">${l.t} &nearr;</a>`).join('')}</p>` : '';

const things = () => (S.things || []).map((t, i) => {
  const art = t.cutout ? `<img src="${t.cutout}" alt="" data-fallback="${t.doodle || 'star'}">` : doodle(t.doodle);
  return `<button type="button" class="bi${t.cutout ? ' cut' : ''}" data-i="${i}" aria-haspopup="dialog" style="--x:${t.x}%;--y:${t.y}%;--w:${t.w}vw;--r:${t.r}deg;--d:${5 + (i * 7 % 4)}s;--dl:${-i * 1.1}s">${art}<span class="tip">${t.title}</span></button>`;
}).join('');

const shot = (m, i) => `<figure class="polaroid${i ? '' : ' on'}">${m.type === 'video'
    ? `<video src="${m.src}" controls playsinline muted loop preload="${i ? 'none' : 'metadata'}"></video>`
    : `<img src="${m.src}" alt="">`}${m.cap ? `<figcaption>${m.cap}</figcaption>` : ''}</figure>`;

const scrap = t => {
  const ms = [].concat(t.media || []);
  const media = ms.length ? `<div class="pwrap"><div class="pstack">${ms.map(shot).join('')}</div>${ms.length > 1
    ? `<button type="button" class="pnext mono" aria-label="Next photo">1 / ${ms.length} &rarr;</button>` : ''}</div>` : '';
  return `<div class="sc${ms.length ? ' has-media' : ''}">
    <span class="tape" aria-hidden="true"></span>
    <button type="button" class="x" aria-label="Close">&times;</button>
    ${media}
    <div class="sct">
      ${ms.length ? '' : doodle(t.doodle)}
      <h3 id="scrap-title">${mtitle(t.title)}</h3>
      <p class="txt">${t.text}</p>
      ${t.link ? `<a class="ml" href="${t.link.u}" target="_blank" rel="noopener">${t.link.t} &nearr;</a>` : ''}
    </div>
  </div>`;
};

const playOn = dlg => $$('video', dlg).forEach(v => {
  if (v.closest('.on')) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
});

function scrapbook() {
  const dlg = document.createElement('dialog');
  dlg.className = 'scrap';
  dlg.setAttribute('aria-labelledby', 'scrap-title');
  document.body.append(dlg);
  $$('.bi').forEach(b => b.addEventListener('click', () => {
    dlg.innerHTML = scrap(S.things[+b.dataset.i]);
    dlg.style.setProperty('--tilt', `${(+b.dataset.i % 2 ? 1 : -1) * 1.2}deg`);
    dlg.showModal();
    $('.x', dlg).focus();
    playOn(dlg);
  }));
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('.x')) return dlg.close();
    const nb = e.target.closest('.pnext');
    if (!nb) return;
    const ps = $$('.polaroid', dlg), k = (ps.findIndex(p => p.classList.contains('on')) + 1) % ps.length;
    ps.forEach((p, i) => p.classList.toggle('on', i === k));
    nb.innerHTML = `${k + 1} / ${ps.length} &rarr;`;
    playOn(dlg);
  });
  dlg.addEventListener('close', () => $$('video', dlg).forEach(v => v.pause()));
}

const hero = () => `
  <section class="band white hero" id="home">
    <div class="brain" aria-label="a few things that make me, me">${things()}</div>
    <p class="mono hint">psst, everything up here is clickable</p>
    <div class="intro">
      <p class="mono lead">${S.lead}</p>
      <div class="title"><h1>${S.greeting.replace('Amesha', '<em>Amesha</em>')}</h1><p class="welcome"><span class="tick"></span>${S.welcome}</p></div>
    </div>
  </section>`;

const about = () => {
  const ph = S.photos || {};
  const src = ph.hero || S.bannerPhoto;
  return `
  <section class="band white about sec reveal" id="about">
    ${h2('about', 'me')}
    <div class="abt">
      <div class="at">
        <p class="txt xl">${S.statement}</p>
        <p class="txt tag">${S.aboutText || S.tagline}</p>
        <p class="lab">a few things about me</p>
        <ul class="few">${(S.aboutList || []).map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <figure class="portrait">${src ? `<img src="${src}" alt="Amesha Banjara" data-hide="1">` : ''}${S.photoCaption ? `<figcaption class="scrawl">${S.photoCaption}</figcaption>` : ''}</figure>
    </div>
  </section>`;
};

const mtitle = h => {
  const t = String(h).replace(/\.$/, '').split(' ');
  const last = t.pop();
  return `${t.length ? t.join(' ') + ' ' : ''}<em>${last}</em>`;
};
const mind = () => `
  <section class="band white sec reveal" id="mind">
    ${h2('on my', 'mind')}
    <p class="txt cap">${S.mindIntro}</p>
    <ol class="mind">${(S.mind || []).map((m, i) => `
      <li class="mi${i === 0 ? ' open' : ''}">
        <button type="button" class="mh" aria-expanded="${i === 0}" aria-controls="mb${i}" id="mh${i}">
          <span class="mono no">${String(i + 1).padStart(2, '0')}</span>
          <span class="mt">${mtitle(m.h)}</span>
          <span class="pm" aria-hidden="true"></span>
        </button>
        <div class="mb" id="mb${i}" role="region" aria-labelledby="mh${i}"><div class="mbi">
          <div><p class="txt">${m.t}</p>${(m.links || []).map(l => `<a class="ml" href="${l.u}" target="_blank" rel="noopener">${l.t} &nearr;</a>`).join('')}</div>
          ${doodle(m.doodle || 'star')}
        </div></div>
      </li>`).join('')}
    </ol>
  </section>`;

function mindList() {
  const items = $$('.mi');
  $$('.mi .doodle *').forEach(p => p.setAttribute('pathLength', '1'));
  items.forEach(li => {
    const btn = $('.mh', li);
    $('.mb', li).inert = !li.classList.contains('open');
    btn.addEventListener('click', () => {
      const open = !li.classList.contains('open');
      items.forEach(o => { o.classList.remove('open'); $('.mh', o).setAttribute('aria-expanded', 'false'); $('.mb', o).inert = true; });
      if (open) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); $('.mb', li).inert = false; }
    });
  });
}

const pic = e => {
  const src = e.photo || e.logo;
  return `<figure class="epic${e.photo ? '' : ' logo'}"><span class="mono mk">${String(e.co).trim()[0]}</span>${src ? `<img src="${src}" alt="" data-hide="1" class="${e.photo ? 'ph' : 'lg'}">` : ''}</figure>`;
};
const list = (label, xs) => xs && xs.length ? `<div class="earlier"><p class="lab">${label}</p><ul>${xs.map(e => `<li><span><b>${e.co}</b> <i>${e.role}</i></span>${e.date ? `<time>${e.date}</time>` : ''}</li>`).join('')}</ul></div>` : '';
const experience = () => {
  const feat = S.experience.filter(e => e.short), rest = S.experience.filter(e => !e.short);
  return `
  <section class="band white sec reveal" id="experience">
    ${h2('my', 'experience')}
    <p class="meta swipe">swipe &rarr;</p>
    <div class="exp">${feat.map(e => `
      <article class="ex">
        ${pic(e)}
        <h3>${e.co}</h3>
        <p class="meta">${e.role} · ${e.date}</p>
        <p class="txt">${e.short}</p>
        ${links(e.links)}
      </article>`).join('')}
    </div>
    <div class="more">${list('Earlier', rest)}${list('Campus Involvement', S.campus)}</div>
  </section>`;
};

const projects = () => `
  <section class="band white sec reveal" id="projects">
    ${h2('my', 'projects')}
    <p class="txt cap">${S.projectsIntro}</p>
    <p class="meta swipe">swipe &rarr;</p>
    <div class="pgrid">${S.projects.map(p => `
      <article class="proj">
        ${p.img ? `<button class="pthumb" type="button" data-img="${p.img}" aria-label="View ${p.name} larger"><img src="${p.img}" alt="${p.name} screenshot" loading="lazy"></button>` : ''}
        <h3>${p.name}</h3>
        <p class="txt">${cap(p.blurb || p.desc)}</p>
        ${p.award ? `<p class="txt award">${p.award}</p>` : ''}
        <p class="meta tags">${(p.tags || []).join(' · ')}</p>
        ${p.link ? `<p class="links"><a href="${p.link}" target="_blank" rel="noopener">${p.cta || 'View'} &nearr;</a></p>` : ''}
      </article>`).join('')}
    </div>
  </section>`;

const contact = () => `
  <section class="band white end sec reveal" id="contact">
    ${h2('let’s', 'talk')}
    <p class="txt lg">Now that you've gotten a little glimpse into my world, I'd love to hear about yours, too! Whether you have something in mind or just want to say hi, feel free to reach out.</p>
    <ul class="clist">${S.contact.map(c => `<li><a href="${c.u}"${c.t === 'Email' ? '' : ' target="_blank" rel="noopener"'}>${c.t} <span>&nearr;</span></a></li>`).join('')}</ul>
    <p class="meta">— Amesha</p>
  </section>`;

const NAV = [['about', 'about'], ['experience', 'experience'], ['projects', 'projects'], ['mind', 'mind'], ['contact', 'contact']];
$('#home-link').innerHTML = `<span class="np" lang="ne">${S.nameNepali}</span><i>/</i><span class="en">${S.nameEnglish || 'Amesha'}</span>`;
$('#links').innerHTML = NAV.map(([id, l]) => `<a href="#${id}" data-s="${id}">${l}</a>`).join('');
$('#top').innerHTML = hero() + about() + experience() + projects() + mind() + contact();
mindList();
scrapbook();

document.addEventListener('error', e => {
  const t = e.target;
  if (!t || t.tagName !== 'IMG') return;
  if (t.dataset.fallback) { t.replaceWith(Object.assign(document.createElement('span'), { innerHTML: doodle(t.dataset.fallback) }).firstChild); return; }
  if (t.dataset.hide) t.remove();
}, true);

if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('in'));
})();
// Project image lightbox: click a thumbnail to view it larger
{
  const box = document.createElement('dialog');
  box.className = 'lbox';
  box.innerHTML = '<img alt=""><button type="button" class="lbx" aria-label="Close">&times;</button>';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  document.querySelectorAll('.pthumb').forEach(b => b.addEventListener('click', () => {
    big.src = b.dataset.img; big.alt = b.querySelector('img').alt;
    box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target !== big) box.close(); });
}
