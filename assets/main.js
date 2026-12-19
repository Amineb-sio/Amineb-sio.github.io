// Barre de progression de lecture
const bar = document.getElementById('progress');
addEventListener('scroll', () => {
  const h = document.documentElement;
  bar && (bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%');
});

// Menu mobile
const nav = document.querySelector('nav.top');
const burger = document.querySelector('.burger');
burger?.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.classList.toggle('x', o); burger.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger?.classList.remove('x'); document.body.classList.remove('lock'); }));

// Titres découpés lettre par lettre
document.querySelectorAll('.split').forEach(el => {
  const txt = el.textContent;
  el.innerHTML = '';
  [...txt].forEach((c, i) => {
    const s = document.createElement('span');
    s.textContent = c === ' ' ? '\u00a0' : c;
    s.style.transitionDelay = i * 35 + 'ms';
    el.appendChild(s);
  });
});

// Apparition au défilement
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.rv,.split').forEach(el => io.observe(el));

// Décalage en cascade dans les grilles
document.querySelectorAll('.gal,.certs,.tiles,.skills').forEach(g =>
  [...g.children].forEach((c, i) => { c.classList.add('rv'); c.style.transitionDelay = (i % 6) * 80 + 'ms'; io.observe(c); }));

// Compteurs animés
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.n; let n = 0;
  const step = () => { n += Math.max(1, Math.ceil(end / 40)); el.textContent = Math.min(n, end) + (el.dataset.s || ''); if (n < end) requestAnimationFrame(step); };
  step(); cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-n]').forEach(el => cio.observe(el));

// Sous-titre qui s'écrit tout seul
const role = document.querySelector('.role .t');
if (role) {
  const words = JSON.parse(role.dataset.words); let w = 0, i = 0, del = false;
  const tick = () => {
    const cur = words[w];
    role.textContent = cur.slice(0, i);
    if (!del && i < cur.length) i++;
    else if (!del) { del = true; return setTimeout(tick, 1800); }
    else if (i > 0) i--;
    else { del = false; w = (w + 1) % words.length; }
    setTimeout(tick, del ? 28 : 55);
  };
  tick();
}

// Bouton retour en haut
(() => {
  const b = document.createElement('button');
  b.id = 'totop'; b.setAttribute('aria-label', 'Revenir en haut de la page'); b.title = 'Haut de page';
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  b.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(b);
  addEventListener('scroll', () => b.classList.toggle('on', scrollY > 700), { passive: true });
})();

// Curseur « viseur » : souris uniquement, désactivé si animations réduites
(() => {
  if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const root = document.documentElement;
  const dot = document.createElement('div'); dot.className = 'cur-dot';
  const ring = document.createElement('div'); ring.className = 'cur-ring'; ring.innerHTML = '<i></i><i></i><i></i><i></i>';
  document.body.append(dot, ring);
  root.classList.add('cur-ready');
  let x = -100, y = -100, rx = x, ry = y;
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate(${x}px,${y}px)`;
    root.classList.add('cur-on');
    const t = e.target;
    root.classList.toggle('cur-hover', !!t.closest('a,button,.tile,[data-zoom] img,.schema .pane img,label,select'));
    root.classList.toggle('cur-text', !!t.closest('input,textarea,[contenteditable],iframe'));
  }, { passive: true });
  document.addEventListener('mouseleave', () => root.classList.remove('cur-on'));
  addEventListener('mousedown', () => root.classList.add('cur-down'));
  addEventListener('mouseup', () => root.classList.remove('cur-down'));
  (function loop() {
    rx += (x - rx) * 0.22; ry += (y - ry) * 0.22;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
})();
