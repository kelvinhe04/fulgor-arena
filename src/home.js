import { GUIDE, SERIES } from './data/guide.js'; import { VIDEOS, KINDS, SHOWS, MAIN, FRAME } from './data/videos.js'; import { FICHAS, fichaUrl } from './data/fichas.js';
const $ = s => document.querySelector(s), norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const el = (t, cls, x) => { const e = document.createElement(t); if (cls) e.className = cls; if (x !== undefined) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
const byName = Object.fromEntries(GUIDE.map(c => [c.name, c])), game = v => v.kinds.includes('J');
const thumb = (v, big) => { const i = el('img'); i.alt = ''; i.loading = big ? 'eager' : 'lazy'; i.decoding = 'async'; i.src = `https://i.ytimg.com/vi/${v.id}/${big ? 'hq720' : 'mqdefault'}.jpg`; if (big) i.onerror = () => { i.onerror = null; i.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; }; return i; };
// ---- vídeos de cada personaje: primero su transformación o fusión, luego los clips donde va solo, luego los juegos
const rank = (v, n) => v.id === MAIN[n] ? -1 : (v.who[0] !== n ? 6 : 0) + (game(v) ? 2 : /[TF]/.test(v.kinds) ? 0 : v.kinds === 'P' ? 4 : v.who.length === 1 ? 1 : 3);
const clips = Object.fromEntries(GUIDE.map(c => [c.name, VIDEOS.filter(v => v.who.includes(c.name)).map((v, i) => [rank(v, c.name), i, v]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2])]));
// ---- reproductor: muestra la portada del vídeo y solo carga YouTube cuando se pulsa
function player(box, v, play) {
  if (play) { const f = el('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&hl=es`; f.title = v.title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; box.replaceChildren(f); return; }
  const b = el('button', 'poster'); b.setAttribute('aria-label', `Reproducir: ${v.title}`); b.append(thumb(v, true), el('span', 'play')); b.onclick = () => { player(box, v, true); box.firstChild.focus(); }; box.replaceChildren(b);
}
const caption = (box, v) => { const a = el('a', '', 'Abrir en YouTube'); a.href = `https://www.youtube.com/watch?v=${v.id}`; a.target = '_blank'; a.rel = 'noopener'; box.replaceChildren(el('b', '', v.title), el('span', '', SHOWS[v.show] + (v.es ? ', doblado al español' : '')), a); };
let now = null, kind = 'T', serie = '', ready = false;
function show(v, play) { now = v; player($('#marco'), v, play); caption($('#pie'), v); document.querySelectorAll('#carrete button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === v.id)); }
export function stopVideos() { if (now) player($('#marco'), now); if ($('#quien').open) $('#quien').close(); }
const item = (v, on) => { const b = el('button', 'toma'); b.dataset.id = v.id; const t = el('span', 'txt'); t.append(el('b', '', v.title)); if (v.es) t.append(el('span', '', 'Doblado al español')); b.append(thumb(v), t); b.onclick = () => on(v); return b; };
function reel(k) {
  kind = k; [...$('#tipos').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); const vs = VIDEOS.filter(v => v.kinds.includes(k)), order = k === 'J' ? ['SZ', 'FZ'] : Object.keys(SHOWS);
  $('#carrete').replaceChildren(...order.filter(s => vs.some(v => v.show === s)).map(s => { const g = el('section'); g.append(el('h3', '', SHOWS[s]), ...vs.filter(v => v.show === s).map(v => item(v, x => { show(x, true); if (innerWidth < 900) $('#marco').scrollIntoView({ block: 'center', behavior: 'smooth' }); }))); return g; })); $('#carrete').scrollTo(0, 0); show(vs[0]);
}
// ---- personajes
function open(c) {
  const vs = clips[c.name], fs = FICHAS[c.name] || [], d = $('#quien'), marco = $('#qMarco'), pie = $('#qPie'); $('#qNombre').textContent = c.name; $('#qRaza').textContent = `${c.race}. ${c.series.map(s => SERIES[s]).join(', ')}.`;
  marco.hidden = pie.hidden = !vs.length; const put = (v, play) => { player(marco, v, play); caption(pie, v); document.querySelectorAll('#qMas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === v.id)); };
  $('#qMas').replaceChildren(...(vs.length > 1 ? vs.map(v => item(v, x => { put(x, true); marco.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); })) : [])); $('#qMas').hidden = vs.length < 2; if (vs.length) put(vs[0]);
  const dl = $('#qDatos'), row = (t, x) => dl.append(el('dt', '', t), el('dd', '', x)); dl.replaceChildren(); row('Quién es', c.note); if (c.forms.length) row('Transformaciones', c.forms.join(', ')); if (c.techs.length) row('Técnicas', c.techs.join(', '));
  $('#qFichas').replaceChildren(...fs.map(f => { const a = el('a', '', fs.length > 1 ? `Imágenes: ${f.t}` : 'Ver imágenes en el sitio oficial'); a.href = fichaUrl(f.id); a.target = '_blank'; a.rel = 'noopener'; return a; })); $('#qSin').hidden = fs.length > 0; $('#qSin').textContent = vs.length ? 'El sitio oficial no tiene una ficha propia de este personaje.' : 'Todavía no hay vídeo ni ficha oficial propia de este personaje.';
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
const photo = c => clips[c.name].length > 0 && FRAME[c.name] !== 0;
const card = c => { const b = el('button', 'carta'), v = clips[c.name][0], f = FRAME[c.name]; if (photo(c)) { const i = thumb(v); if (f) i.src = `https://i.ytimg.com/vi/${v.id}/mq${f}.jpg`; b.append(i); } b.append(el('b', '', c.name), el('span', '', v && !photo(c) ? `${c.race}. Con vídeo` : c.race)); b.onclick = () => open(c); return b; };
function draw() {
  const q = norm($('#busca').value.trim()), r = GUIDE.filter(c => (!serie || c.series.includes(serie)) && (!q || norm([c.name, c.race, c.note, ...c.forms, ...c.techs].join(' ')).includes(q)));
  $('#cuenta').textContent = r.length ? `${r.length} ${r.length === 1 ? 'personaje' : 'personajes'}` : 'Nadie coincide con esa búsqueda. Prueba con otro nombre o quita el filtro de serie.';
  $('#lista').replaceChildren(...[...new Set(r.map(c => c.group))].map(g => { const s = el('section', 'grupo'), cs = r.filter(c => c.group === g), A = cs.filter(photo), B = cs.filter(c => !photo(c)); s.append(el('h3', '', g)); for (const [list, cls] of [[A, 'cartas'], [B, 'nombres']]) if (list.length) { const d = el('div', cls); d.append(...list.map(card)); s.append(d); } return s; }));
}
export function initHome() {
  if (ready) return; ready = true; const d = $('#quien');
  $('#tipos').append(...Object.entries(KINDS).map(([k, t]) => { const b = el('button', '', t); b.dataset.k = k; b.onclick = () => reel(k); return b; })); reel('T');
  $('#series').append(...[['', 'Todas'], ...Object.entries(SERIES)].map(([k, t]) => { const b = el('button', '', t); b.setAttribute('aria-pressed', k === serie); b.onclick = () => { serie = k; [...$('#series').children].forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; return b; })); $('#busca').addEventListener('input', draw); draw();
  $('#qCerrar').onclick = () => d.close(); d.addEventListener('close', () => $('#qMarco').replaceChildren()); d.addEventListener('click', e => { if (e.target === d) d.close(); });
}
