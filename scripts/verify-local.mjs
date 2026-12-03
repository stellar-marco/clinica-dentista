import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 4173;
const BASE = `http://localhost:${PORT}`;
const OUT_DIR = 'docs/research/clinicadentaldiazfonseca/upgraded';
fs.mkdirSync(OUT_DIR, { recursive: true });

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  shell: true,
  stdio: 'ignore',
});

async function waitForServer(url, ms = 15000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Preview server did not start in time');
}

const allRoutes = [
  '/',
  '/profesionales.html',
  '/instalaciones.html',
  '/tratamientos.html',
  '/contacto.html',
  '/localizacion.html',
  '/aviso-legal-y-politica-privacidad.html',
  '/politica-de-cookies.html',
  '/odontopediatria-y-prevencion.html',
  '/odontologia-restauradora-y-estetica.html',
  '/endodoncia.html',
  '/periodoncia.html',
  '/ortodoncia.html',
  '/rehabilitacion-oral.html',
  '/apnea-sueno.html',
  '/radiografia-TAC-3D.html',
  '/cirugia-oral-implantologia.html',
];

const shotRoutes = [
  ['index', '/'],
  ['profesionales', '/profesionales.html'],
  ['instalaciones', '/instalaciones.html'],
  ['cirugia', '/cirugia-oral-implantologia.html'],
];

let exitCode = 0;
try {
  await waitForServer(BASE);
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });

  // 1. Check all 17 routes for status, broken images, overflow, JS errors
  const routeChecks = [];
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const route of allRoutes) {
    const errors = [];
    page.removeAllListeners('pageerror');
    page.on('pageerror', (e) => errors.push(String(e)));
    const res = await page.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 20000 });
    await page.waitForTimeout(200);
    // Scroll to wake lazy images
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(250);
    const info = await page.evaluate(() => {
      const brokenImgs = [...document.images]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
      const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
      return { imgCount: document.images.length, brokenImgs, overflow };
    });
    routeChecks.push({ route, status: res?.status(), ...info, errors });
  }
  await ctx.close();

  // 2. Capture desktop & mobile screenshots
  for (const [name, route] of shotRoutes) {
    for (const vp of [{ label: 'desktop', width: 1440, height: 900 }, { label: 'mobile', width: 390, height: 844 }]) {
      const vctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
      const vpage = await vctx.newPage();
      await vpage.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 20000 });
      await vpage.waitForTimeout(350);
      await vpage.screenshot({ path: path.join(OUT_DIR, `${name}-${vp.label}.png`), fullPage: true });
      await vctx.close();
    }
  }

  // 3. Test interactions
  const ictx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const ipage = await ictx.newPage();
  await ipage.goto(`${BASE}/`, { waitUntil: 'load' });

  // Cookie banner
  const cookieBefore = await ipage.locator('#barraaceptacion').isVisible();
  await ipage.click('#cookie-accept-btn');
  const cookieAfter = await ipage.locator('#barraaceptacion').isVisible();

  // FAQ accordion
  const faq2Before = await ipage.locator('#faq-2').isVisible();
  await ipage.click('button[aria-controls="faq-2"]');
  const faq2After = await ipage.locator('#faq-2').isVisible();

  // Booking form submission
  await ipage.fill('#nombre', 'María López');
  await ipage.fill('#telefono', '600123456');
  await ipage.check('#cita-form input[name="privacidad"]');
  await ipage.click('#cita-form button[type="submit"]');
  const formStatusVisible = await ipage.locator('#cita-status').isVisible();

  // Instalaciones filter + lightbox
  await ipage.goto(`${BASE}/instalaciones.html`, { waitUntil: 'load' });
  await ipage.click('.filter-tab[data-filter="tecnologia"]');
  const techCount = await ipage.locator('.gallery-item-btn:visible').count();
  await ipage.locator('.gallery-item-btn:visible').first().click();
  const lightboxVisible = await ipage.locator('#gallery-lightbox').isVisible();

  // Mobile overflow + drawer
  await ipage.setViewportSize({ width: 390, height: 844 });
  await ipage.goto(`${BASE}/`, { waitUntil: 'load' });
  const mobileOverflow = await ipage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await ipage.click('#menu-toggle');
  const drawerVisible = await ipage.locator('#mobile-drawer').isVisible();

  await ictx.close();
  await browser.close();

  const failed = routeChecks.filter((r) => r.status !== 200 || r.brokenImgs.length > 0 || r.overflow || r.errors.length > 0);
  console.log(`Checked ${routeChecks.length} routes. Failures: ${failed.length}`);
  if (failed.length) {
    console.log('Failed routes:', JSON.stringify(failed, null, 2));
    exitCode = 1;
  }
  console.log('Interactions:', JSON.stringify({
    cookie: { before: cookieBefore, after: cookieAfter },
    faq: { before: faq2Before, after: faq2After },
    bookingForm: { statusVisible: formStatusVisible },
    gallery: { techFilteredCount: techCount, lightboxVisible },
    mobile: { overflow: mobileOverflow, drawerVisible },
  }, null, 2));
} catch (err) {
  console.error(err);
  exitCode = 1;
} finally {
  try {
    execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' });
  } catch {}
  process.exit(exitCode);
}
