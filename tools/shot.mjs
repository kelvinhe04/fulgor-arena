// node tools/shot.mjs <url> <salida.png> [ancho] [alto]
import { chromium } from 'playwright-core'; import fs from 'fs';
const [url, out, w = 1600, h = 900] = process.argv.slice(2);
const b = await chromium.connect(fs.readFileSync('.cache/ws', 'utf8')); const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log(`[${m.type()}]`, m.text().slice(0, 900)); }); p.on('pageerror', e => console.log('[pageerror]', e.message, e.stack?.split('\n')[1]));
try { await p.goto(url); await Promise.race([p.waitForFunction('window.READY', null, { timeout: 25000 }), new Promise((_, no) => p.once('pageerror', () => no(new Error('error en la página'))))]); } catch (e) { console.log(e.message.split('\n')[0]); } await p.screenshot({ path: out }); await p.close(); await b.close();
