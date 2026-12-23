import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { PDFDocument } from 'pdf-lib';

const root = process.cwd();
const outDir = path.join(root, 'guides-pdf');
const baseUrl = process.env.DIJ_BASE_URL || 'http://127.0.0.1:8000';
const languages = ['fr', 'en', 'es'];

const posts = [
  {
    slug: 'decoupe-cisaille',
    titles: { fr: 'Découpe cisaille', en: 'Shear cutting', es: 'Corte con cizalla' },
    markers: {
      fr: ['Découpe cisaille', 'Mise en place de la pièce', 'Arrêt de la machine'],
      en: ['Shear cutting', 'Positioning the part', 'Stopping the machine'],
      es: ['Corte con cizalla', 'Colocación de la pieza', 'Parada de la máquina']
    }
  },
  {
    slug: 'decoupe-plasma',
    titles: { fr: 'Découpe plasma', en: 'Plasma cutting', es: 'Corte por plasma' },
    markers: {
      fr: ['Découpe plasma', 'Prérequis', 'Démarrage de la machine'],
      en: ['Plasma cutting', 'Prerequisites', 'Starting the machine'],
      es: ['Corte por plasma', 'Requisitos', 'Arranque de la máquina']
    }
  },
  {
    slug: 'habillages',
    titles: { fr: 'Habillages', en: 'Coverings', es: 'Revestimientos' },
    markers: {
      fr: ['Habillages', 'Choix du gabarit', 'Installation dans le véhicule'],
      en: ['Coverings', 'Template selection', 'Installation in the vehicle'],
      es: ['Revestimientos', 'Elección de la plantilla', 'Instalación en el vehículo']
    }
  },
  {
    slug: 'plieuse-colonne',
    titles: { fr: 'Plieuse colonne', en: 'Column bending machine', es: 'Plegadora de columna' },
    markers: {
      fr: ['Plieuse colonne', 'Réglages de la machine', 'Arrêt de la machine'],
      en: ['Column bending machine', 'Machine settings', 'Stopping the machine'],
      es: ['Plegadora de columna', 'Ajustes de la máquina', 'Parada de la máquina']
    }
  }
];

const printCss = `
@media print {
  @page { size: A4; }
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    animation: none !important;
    transition: none !important;
  }
  html, body {
    background: #fff !important;
    min-height: 0 !important;
  }
  body {
    display: block !important;
    padding: 0 !important;
    color: #17202e !important;
    font-size: 10.5pt !important;
    line-height: 1.45 !important;
  }
  .skip-link, .reading-progress, .topbar, .bottombar, .back-link,
  .guide-pdf-download, .lang-switch, .pliage-actions, .pliage-statut,
  .gabarits-controls, .gabarits-count, .gabarits-empty, .step-chev {
    display: none !important;
  }
  main {
    width: auto !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .banner {
    margin: 0 0 5mm !important;
    padding: 5mm 6mm !important;
    border-radius: 3mm !important;
    break-inside: avoid;
  }
  .banner h1 { font-size: 24pt !important; }
  .banner .banner-meta { margin-top: 3mm !important; }
  .guide-hero {
    margin: 0 0 5mm !important;
    break-inside: avoid;
    content-visibility: visible !important;
  }
  .guide-hero img {
    width: 100% !important;
    max-height: 82mm !important;
    object-fit: contain !important;
  }
  .step {
    margin: 0 0 5mm !important;
    border: 1px solid #c3ccd8 !important;
    border-radius: 3mm !important;
    box-shadow: none !important;
    overflow: visible !important;
    break-inside: auto;
  }
  .step > summary {
    min-height: 0 !important;
    padding: 3mm 4mm !important;
    break-inside: avoid;
    break-after: avoid;
  }
  .step[open] > summary {
    background: var(--poste-color-tint) !important;
    border-bottom: 1px solid #dde3ea !important;
  }
  .step-num {
    width: 9mm !important;
    height: 9mm !important;
    font-size: 12pt !important;
  }
  .step-title { font-size: 14pt !important; }
  .step-body {
    margin-left: 0 !important;
    padding: 4mm !important;
    border-left: 3px solid var(--poste-color-dark) !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .step-body p, .step-body ul, .step-body ol {
    max-width: none !important;
    orphans: 3;
    widows: 3;
  }
  .step-body p { margin-bottom: 3mm !important; }
  .step-body h3, .step-body h3.sub {
    break-inside: avoid;
    break-after: avoid;
    margin-top: 5mm !important;
  }
  figure {
    margin: 4mm 0 !important;
    break-inside: avoid;
    content-visibility: visible !important;
    contain-intrinsic-size: none !important;
  }
  figure img {
    width: 100% !important;
    max-height: 112mm !important;
    object-fit: contain !important;
    box-shadow: none !important;
  }
  figcaption { break-inside: avoid; }
  .alert-warning, .alert-info, .ppe-badge {
    break-inside: avoid;
    margin: 4mm 0 !important;
  }
  .pliage-table-group {
    break-inside: auto;
    overflow: visible !important;
  }
  .pliage-table-group > summary {
    min-height: 0 !important;
    padding: 2.5mm 3mm !important;
    break-inside: avoid;
    break-after: avoid;
  }
  .pliage-input {
    min-width: 0 !important;
    min-height: 0 !important;
    padding: 1mm !important;
    border: 0 !important;
    border-bottom: 1px solid #94a3b8 !important;
    border-radius: 0 !important;
    background: transparent !important;
  }
  .table-wrap {
    overflow: visible !important;
    margin: 3mm 0 !important;
    box-shadow: none !important;
  }
  table.data {
    min-width: 0 !important;
    width: 100% !important;
    font-size: 8.5pt !important;
  }
  table.data thead {
    display: table-header-group !important;
    position: static !important;
    width: auto !important;
    height: auto !important;
    overflow: visible !important;
    clip: auto !important;
  }
  table.data tr {
    display: table-row !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    break-inside: avoid;
  }
  table.data th, table.data td {
    display: table-cell !important;
    padding: 2mm 2.5mm !important;
  }
  table.data td::before { content: none !important; }
  #inventaire-gabarits tbody tr[hidden] { display: table-row !important; }
  .site-footer {
    margin-top: 5mm !important;
    padding: 3mm 0 0 !important;
    background: #fff !important;
  }
}
`;

function normalize(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function extractPdfText(pdfPath) {
  try {
    return normalize(execFileSync('pdftotext', [pdfPath, '-'], {
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe']
    }));
  } catch (error) {
    return null;
  }
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);
const executablePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) throw new Error('Chrome ou Chromium est introuvable.');

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
});

const report = {
  source: process.env.GITHUB_SHA || 'local',
  generatedAt: new Date().toISOString(),
  chrome: executablePath,
  files: []
};

try {
  for (const post of posts) {
    for (const lang of languages) {
      const page = await browser.newPage();
      page.setDefaultTimeout(90000);
      await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });

      const url = `${baseUrl}/postes/${post.slug}.html`;
      const response = await page.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
      if (!response || !response.ok()) {
        throw new Error(`Chargement impossible: ${url} (${response ? response.status() : 'aucune réponse'})`);
      }
      await page.waitForFunction(() => typeof window.setLang === 'function');
      await page.evaluate((selectedLang) => {
        localStorage.setItem('dij-lang', selectedLang);
        window.setLang(selectedLang);
      }, lang);
      await page.evaluate(() => document.fonts ? document.fonts.ready : Promise.resolve());

      const translation = await page.evaluate((selectedLang) => {
        const norm = window.DIJ_NORM || ((value) => value.replace(/\s+/g, ' ').trim());
        const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, null);
        const unchanged = new Set();
        let translatedNodes = 0;
        let node;
        while ((node = walker.nextNode())) {
          if (!node.__dijFr) continue;
          const tag = node.parentElement ? node.parentElement.tagName : '';
          if (tag === 'SCRIPT' || tag === 'STYLE') continue;
          const original = norm(node.__dijFr);
          const current = norm(node.nodeValue);
          if (!original) continue;
          if (current !== original) translatedNodes += 1;
          else if (selectedLang !== 'fr' && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(original)) unchanged.add(original);
        }
        return { translatedNodes, unchanged: Array.from(unchanged) };
      }, lang);

      await page.evaluate(() => {
        document.querySelectorAll('details').forEach((details) => details.setAttribute('open', ''));
        document.querySelectorAll('details').forEach((details) => {
          const clone = details.cloneNode(true);
          clone.setAttribute('open', '');
          details.replaceWith(clone);
        });
        document.querySelectorAll('img').forEach((img) => {
          img.loading = 'eager';
          img.removeAttribute('loading');
        });
        document.querySelectorAll('#inventaire-gabarits tbody tr').forEach((row) => {
          row.hidden = false;
        });
      });

      await page.evaluate(async () => {
        const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        const height = document.documentElement.scrollHeight;
        for (let y = 0; y < height; y += 700) {
          window.scrollTo(0, y);
          await sleep(45);
        }
        window.scrollTo(0, 0);
        await sleep(150);
      });
      await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0), { timeout: 90000 });

      await page.emulateMediaType('print');
      await page.addStyleTag({ content: printCss });
      const documentTitle = `${post.titles[lang]} — DIJ-apprentissage (${lang.toUpperCase()})`;
      await page.evaluate((title) => { document.title = title; }, documentTitle);

      const bodyText = normalize(await page.evaluate(() => document.body.innerText));
      const missingDomMarkers = post.markers[lang].filter((marker) => !bodyText.includes(normalize(marker)));
      if (missingDomMarkers.length) {
        throw new Error(`${post.slug}/${lang}: repères absents du DOM: ${missingDomMarkers.join(', ')}`);
      }

      const filename = `guide-${post.slug}-${lang}.pdf`;
      const outputPath = path.join(outDir, filename);
      await page.pdf({
        path: outputPath,
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div></div>',
        footerTemplate: `<div style="width:100%;padding:0 12mm;font-family:Arial,sans-serif;font-size:8px;color:#64748b;display:flex;justify-content:space-between;"><span>DIJ-apprentissage · ${post.titles[lang]} · ${lang.toUpperCase()}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
        margin: { top: '12mm', right: '12mm', bottom: '16mm', left: '12mm' },
        preferCSSPageSize: false
      });
      await page.close();

      const originalBytes = fs.statSync(outputPath).size;
      const compressedPath = `${outputPath}.compressed.pdf`;
      execFileSync('gs', [
        '-sDEVICE=pdfwrite',
        '-dCompatibilityLevel=1.4',
        '-dPDFSETTINGS=/ebook',
        '-dNOPAUSE',
        '-dQUIET',
        '-dBATCH',
        `-sOutputFile=${compressedPath}`,
        outputPath
      ], { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 32 * 1024 * 1024 });
      if (fs.statSync(compressedPath).size < originalBytes) {
        fs.renameSync(compressedPath, outputPath);
      } else {
        fs.rmSync(compressedPath, { force: true });
      }

      const bytes = fs.readFileSync(outputPath);
      if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error(`${filename}: en-tête PDF invalide.`);
      if (bytes.length < 50000) throw new Error(`${filename}: fichier trop petit (${bytes.length} octets).`);
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const pageCount = pdf.getPageCount();
      if (pageCount < 2) throw new Error(`${filename}: nombre de pages inattendu (${pageCount}).`);

      const pdfText = extractPdfText(outputPath);
      const missingPdfMarkers = pdfText === null ? [] : post.markers[lang].filter((marker) => !pdfText.includes(normalize(marker)));
      if (missingPdfMarkers.length) {
        throw new Error(`${filename}: repères absents du texte PDF: ${missingPdfMarkers.join(', ')}`);
      }

      const entry = {
        file: filename,
        post: post.slug,
        lang,
        title: documentTitle,
        pages: pageCount,
        originalBytes,
        bytes: bytes.length,
        compression: 'Ghostscript /ebook',
        domMarkers: 'ok',
        pdfTextMarkers: pdfText === null ? 'pdftotext indisponible' : 'ok',
        translatedNodes: translation.translatedNodes,
        unchangedTextCount: translation.unchanged.length,
        unchangedTextSamples: translation.unchanged.slice(0, 120)
      };
      report.files.push(entry);
      console.log(JSON.stringify(entry));
    }
  }
} finally {
  await browser.close();
}

const pdfFiles = fs.readdirSync(outDir).filter((name) => name.endsWith('.pdf')).sort();
if (pdfFiles.length !== 12) throw new Error(`12 PDF attendus, ${pdfFiles.length} générés.`);
fs.writeFileSync(path.join(outDir, '.generation-report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log(`Génération terminée: ${pdfFiles.length} PDF dans guides-pdf.`);
