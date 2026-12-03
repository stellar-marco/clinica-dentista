import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ORIGIN = 'https://clinicadentaldiazfonseca.es';
const OUT_DIR = 'docs/research/clinicadentaldiazfonseca/source';
const ASSETS_DIR = 'public/assets';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.join(ASSETS_DIR, 'fotos_clinica'), { recursive: true });

// 1. Download all real assets used across the 17 pages
const assetMap = [
  ['favicon.ico', 'favicon.ico'],
  ['clinicadentaldiazfonseca_files/logo2.jpg', 'logo2.jpg'],
  ['clinicadentaldiazfonseca_files/phone-256.png', 'phone-256.png'],
  ['clinicadentaldiazfonseca_files/clinicadentaldiazfonseca.jpg', 'clinicadentaldiazfonseca.jpg'],
  ['clinicadentaldiazfonseca_files/tw.png', 'tw.png'],
  ['clinicadentaldiazfonseca_files/phone.png', 'phone.png'],
  ['clinicadentaldiazfonseca_files/email.png', 'email.png'],
  ['clinicadentaldiazfonseca_files/cv.jpg', 'cv.jpg'],
  ['clinicadentaldiazfonseca_files/odontopediatria.jpg', 'odontopediatria.jpg'],
  ['clinicadentaldiazfonseca_files/sonrisa.jpg', 'sonrisa.jpg'],
  ['clinicadentaldiazfonseca_files/endodoncia.jpg', 'endodoncia.jpg'],
  ['clinicadentaldiazfonseca_files/periodoncia.png', 'periodoncia.png'],
  ['clinicadentaldiazfonseca_files/brackets-transparentes.png', 'brackets-transparentes.png'],
  ['clinicadentaldiazfonseca_files/ortodoncia2.jpeg', 'ortodoncia2.jpeg'],
  ['clinicadentaldiazfonseca_files/ortodoncia.png', 'ortodoncia.png'],
  ['clinicadentaldiazfonseca_files/rehabilitacion-oral.jpg', 'rehabilitacion-oral.jpg'],
  ['clinicadentaldiazfonseca_files/apnea-sueno.jpg', 'apnea-sueno.jpg'],
  ['clinicadentaldiazfonseca_files/tac3d.jpg', 'tac3d.jpg'],
  ['clinicadentaldiazfonseca_files/imagenes/diazfonseca/fondo.png', 'fondo.png'],
  // Instalaciones gallery (20 active photos)
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/equipo.jpg', 'fotos_clinica/equipo.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/entrada.jpg', 'fotos_clinica/entrada.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/areaclinica.jpg', 'fotos_clinica/areaclinica.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/salaespera1.jpg', 'fotos_clinica/salaespera1.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/salaespera2.jpg', 'fotos_clinica/salaespera2.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/sala.jpg', 'fotos_clinica/sala.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete7.jpg', 'fotos_clinica/gabinete7.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete8.jpg', 'fotos_clinica/gabinete8.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete9.jpg', 'fotos_clinica/gabinete9.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete10.jpg', 'fotos_clinica/gabinete10.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete1.jpg', 'fotos_clinica/gabinete1.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/TAC3D.jpg', 'fotos_clinica/TAC3D.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/TAC3D2.jpg', 'fotos_clinica/TAC3D2.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/ordenador.jpg', 'fotos_clinica/ordenador.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete11.jpg', 'fotos_clinica/gabinete11.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete12.jpg', 'fotos_clinica/gabinete12.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete13.jpg', 'fotos_clinica/gabinete13.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete14.jpg', 'fotos_clinica/gabinete14.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete15.jpg', 'fotos_clinica/gabinete15.jpg'],
  ['clinicadentaldiazfonseca_files/fotos_clinica/JPG/gabinete16.jpg', 'fotos_clinica/gabinete16.jpg'],
];

const assetReport = [];
for (const [remotePath, localRel] of assetMap) {
  const url = `${ORIGIN}/${remotePath}`;
  try {
    const res = await fetch(url);
    const ct = res.headers.get('content-type') || '';
    if (!res.ok || ct.includes('text/html')) {
      assetReport.push({ remotePath, localRel, status: res.status, ct, ok: false });
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const dest = path.join(ASSETS_DIR, localRel);
    fs.writeFileSync(dest, buf);
    assetReport.push({ remotePath, localRel, status: res.status, ct, bytes: buf.length, ok: true });
  } catch (err) {
    assetReport.push({ remotePath, localRel, error: String(err), ok: false });
  }
}

// 2. Capture live screenshots + measurements with Chrome
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const pagesToShot = [
  ['index', '/'],
  ['profesionales', '/profesionales.html'],
  ['instalaciones', '/instalaciones.html'],
  ['tratamientos', '/tratamientos.html'],
  ['contacto', '/contacto.html'],
  ['localizacion', '/localizacion.html'],
];

const measurements = {};
for (const [name, route] of pagesToShot) {
  for (const vp of [{ label: 'desktop', width: 1440, height: 900 }, { label: 'mobile', width: 390, height: 844 }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(`${ORIGIN}${route}`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, `${name}-${vp.label}.png`), fullPage: true });
    if (name === 'index' && vp.label === 'desktop') {
      measurements.index = await page.evaluate(() => {
        const pick = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return {
            w: Math.round(r.width), h: Math.round(r.height),
            font: cs.fontFamily, size: cs.fontSize, color: cs.color, bg: cs.backgroundColor,
            padding: cs.padding, borderLeft: cs.borderLeft, borderBottom: cs.borderBottom
          };
        };
        const imgs = [...document.images].map(i => ({
          src: i.getAttribute('src'), natural: `${i.naturalWidth}x${i.naturalHeight}`,
          rendered: `${Math.round(i.clientWidth)}x${Math.round(i.clientHeight)}`, complete: i.complete
        }));
        return {
          body: pick('body'),
          wrapper: pick('#wrapper'),
          head: pick('#head'),
          menu: pick('#menu'),
          menuLink: pick('#menu a'),
          banner: pick('#banner'),
          header2h2: pick('#header2 h2'),
          content: pick('#content'),
          feet: pick('#feet'),
          cookieBar: pick('#barraaceptacion'),
          imgs
        };
      });
    }
    await ctx.close();
  }
}
await browser.close();

fs.writeFileSync('docs/research/clinicadentaldiazfonseca/report.json', JSON.stringify({ assetReport, measurements }, null, 2));
const okCount = assetReport.filter(a => a.ok).length;
const bad = assetReport.filter(a => !a.ok);
console.log(`Assets: ${okCount}/${assetReport.length} downloaded.`);
if (bad.length) console.log('Missing/failed assets:', bad);
console.log('Index measurements:', JSON.stringify(measurements.index, null, 2));
