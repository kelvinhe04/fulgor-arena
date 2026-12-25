// Navegador headless persistente para que cada captura no tenga que arrancar otro.
import { chromium } from 'playwright-core'; import fs from 'fs';
const s = await chromium.launchServer({ headless: true, executablePath: process.env.CHROME || process.env.LOCALAPPDATA + '/ms-playwright/chromium-1255/chrome-win64/chrome.exe', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
fs.mkdirSync('.cache', { recursive: true }); fs.writeFileSync('.cache/ws', s.wsEndpoint()); console.log('listo'); setTimeout(() => s.close(), 4 * 3600e3);
