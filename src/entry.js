import './style.css';
import { initHome, stopVideos } from './home.js';
const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search); let arena;
// La portada es ligera; el motor 3D solo se descarga al abrir la arena.
function route() {
  const h = location.hash.slice(1), on = h === 'arena' || (!h && (Q.has('manual') || Q.has('p')));
  $('#db').hidden = on; $('#arena').hidden = !on; document.body.classList.toggle('en-db', !on);
  document.title = on ? 'Fulgor: arena de combate anime' : 'Dragon Ball: personajes, transformaciones y combates (página de aficionados)';
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === (on ? 'arena' : 'db') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (on) { stopVideos(); arena ??= import('./main.js').catch(e => { console.error(e); arena = null; $('#carga p').textContent = 'No se pudo cargar la arena. Revisa tu conexión y vuelve a abrirla.'; }); } else { initHome(); window.INICIO = true; }
}
addEventListener('hashchange', route); route();
