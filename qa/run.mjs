import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const QA_DIR = import.meta.dirname;
const BASELINE_DIR = path.join(QA_DIR, "baseline");
const CURRENT_DIR = path.join(QA_DIR, "current");
const DIFF_DIR = path.join(QA_DIR, "diff");

const IS_BASELINE = process.argv.includes("--baseline");
const TARGET_URL = process.env.QA_URL || "http://127.0.0.1:3099";

const PROFILES = [
  { name: "desktop-1440x900", width: 1440, height: 900, isMobile: false, hasTouch: false, isDesktopProtected: true },
  { name: "desktop-1920x1080", width: 1920, height: 1080, isMobile: false, hasTouch: false, isDesktopProtected: true },
  { name: "phone-390x844", width: 390, height: 844, isMobile: true, hasTouch: true, isDesktopProtected: false },
  { name: "phone-360x780", width: 360, height: 780, isMobile: true, hasTouch: true, isDesktopProtected: false },
  { name: "phone-375x667", width: 375, height: 667, isMobile: true, hasTouch: true, isDesktopProtected: false },
];

const SECTIONS = [
  { name: "hero", selector: "#hero" },
  { name: "who-i-am", selector: "#who-i-am" },
  { name: "trademind", selector: "#trademind" },
  { name: "graphrag", selector: "#graphrag" },
  { name: "mcp", selector: "#mcp" },
  { name: "skills", selector: "#skills" },
  { name: "experience", selector: "#experience" },
  { name: "final-loop", selector: "#reformation" },
  { name: "contact", selector: "#contact" },
];

const AUDIT_WIDTHS = [320, 360, 375, 390, 414, 430, 768];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server did not respond at ${url} within ${timeoutMs}ms`);
}

function startLocalServer(port = 3099) {
  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: ROOT,
    stdio: "pipe",
  });
  return child;
}

async function captureProfile(browser, profile, outRoot) {
  const outDir = path.join(outRoot, profile.name);
  ensureDir(outDir);

  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    isMobile: profile.isMobile,
    hasTouch: profile.hasTouch,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  // Freeze time-dependent UTC clock and mask canvases so animation never causes diff noise
  await page.addInitScript(() => {
    const fixed = new Date("2026-12-01T12:00:00.000Z").valueOf();
    const OrigDate = Date;
    class MockDate extends OrigDate {
      constructor(...args) {
        super(args.length ? args[0] : fixed);
      }
      static now() {
        return fixed;
      }
    }
    window.Date = MockDate;
  });

  await page.goto(TARGET_URL, { waitUntil: "networkidle" });

  // Skip intro if skip button is visible
  const skipBtn = page.locator('[data-cursor="SKIP"]');
  if (await skipBtn.isVisible().catch(() => false)) {
    await skipBtn.click();
  }
  await page.waitForTimeout(800);

  // Mask canvases + disable ping/pulse animations for deterministic diffs
  await page.addStyleTag({
    content: `
      canvas { opacity: 0 !important; }
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
      }
    `,
  });
  await page.waitForTimeout(200);

  for (const sec of SECTIONS) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: y, behavior: "instant" });
      }
    }, sec.selector);
    await page.waitForTimeout(450);
    await page.screenshot({
      path: path.join(outDir, `${sec.name}.png`),
      animations: "disabled",
    });
  }

  await context.close();
}

async function runDomAudit(browser) {
  const results = {};
  for (const w of AUDIT_WIDTHS) {
    const context = await browser.newContext({
      viewport: { width: w, height: 800 },
      isMobile: w < 768,
      hasTouch: w < 768,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(TARGET_URL, { waitUntil: "networkidle" });
    const skipBtn = page.locator('[data-cursor="SKIP"]');
    if (await skipBtn.isVisible().catch(() => false)) {
      await skipBtn.click();
    }
    await page.waitForTimeout(500);

    results[w] = await page.evaluate(() => {
      const vw = window.innerWidth;
      const docOverflow = document.documentElement.scrollWidth - vw;
      const offending = [];
      for (const el of document.querySelectorAll("section, header, nav, div, h1, h2, p, button, a, svg, pre, code")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (r.right > vw + 1 || r.left < -1)) {
          const id = el.id ? `#${el.id}` : "";
          const cls = typeof el.className === "string" ? el.className.split(" ").slice(0, 2).join(".") : "";
          offending.push({
            tag: `${el.tagName.toLowerCase()}${id}${cls ? "." + cls : ""}`,
            left: Math.round(r.left),
            right: Math.round(r.right),
            width: Math.round(r.width),
          });
        }
      }

      const smallTargets = [];
      for (const el of document.querySelectorAll("a, button")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44)) {
          smallTargets.push({
            text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30),
            w: Math.round(r.width),
            h: Math.round(r.height),
          });
        }
      }

      const smallFonts = { under16Body: 0, under11Mono: 0 };
      for (const el of document.querySelectorAll("p, li")) {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs > 0 && fs < 16) smallFonts.under16Body++;
      }
      for (const el of document.querySelectorAll("span, div, button, a")) {
        const st = getComputedStyle(el);
        const fs = parseFloat(st.fontSize);
        if (st.fontFamily.toLowerCase().includes("mono") && fs > 0 && fs < 11) {
          smallFonts.under11Mono++;
        }
      }

      return {
        docOverflow,
        offendingCount: offending.length,
        offending: offending.slice(0, 12),
        smallTargetsCount: smallTargets.length,
        smallTargets: smallTargets.slice(0, 15),
        smallFonts,
      };
    });

    await context.close();
  }
  return results;
}

function diffDesktopShots() {
  ensureDir(DIFF_DIR);
  const failures = [];
  for (const profile of PROFILES.filter((p) => p.isDesktopProtected)) {
    for (const sec of SECTIONS) {
      const basePath = path.join(BASELINE_DIR, profile.name, `${sec.name}.png`);
      const currPath = path.join(CURRENT_DIR, profile.name, `${sec.name}.png`);
      if (!fs.existsSync(basePath)) {
        failures.push(`Missing baseline: ${basePath}`);
        continue;
      }
      const img1 = PNG.sync.read(fs.readFileSync(basePath));
      const img2 = PNG.sync.read(fs.readFileSync(currPath));
      if (img1.width !== img2.width || img1.height !== img2.height) {
        failures.push(`Dimension mismatch for ${profile.name}/${sec.name}`);
        continue;
      }
      const diff = new PNG({ width: img1.width, height: img1.height });
      const mismatched = pixelmatch(img1.data, img2.data, diff.data, img1.width, img1.height, { threshold: 0.1 });
      const pct = (mismatched / (img1.width * img1.height)) * 100;
      if (pct > 0.1) {
        const outDiff = path.join(DIFF_DIR, `${profile.name}-${sec.name}.png`);
        fs.writeFileSync(outDiff, PNG.sync.write(diff));
        failures.push(`${profile.name}/${sec.name}: ${pct.toFixed(3)}% pixels differ (> 0.1%)`);
      } else {
        console.log(`PASS ${profile.name}/${sec.name}: ${pct.toFixed(4)}% diff`);
      }
    }
  }
  return failures;
}

async function buildContactSheet(browser, outRoot, outFile) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
  const cards = [];
  for (const prof of ["desktop-1440x900", "phone-390x844"]) {
    for (const sec of ["hero", "who-i-am", "trademind", "skills", "experience", "contact"]) {
      const p = path.join(outRoot, prof, `${sec}.png`);
      if (fs.existsSync(p)) {
        const b64 = fs.readFileSync(p).toString("base64");
        cards.push(`<div class="card"><div>${prof} / ${sec}</div><img src="data:image/png;base64,${b64}"/></div>`);
      }
    }
  }
  await page.setContent(`
    <html><body style="margin:0;padding:16px;background:#111;color:#fff;font-family:monospace;font-size:12px;">
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px;">
        ${cards.join("")}
      </div>
      <style>.card img{width:100%;height:auto;border:1px solid #333;display:block;margin-top:4px;}</style>
    </body></html>
  `);
  await page.screenshot({ path: outFile, fullPage: true });
  await page.close();
}

async function main() {
  let server = null;
  if (!process.env.QA_URL) {
    server = startLocalServer(3099);
    await waitForServer(TARGET_URL);
  }

  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
  });

  try {
    const targetRoot = IS_BASELINE ? BASELINE_DIR : CURRENT_DIR;
    for (const profile of PROFILES) {
      console.log(`Capturing ${profile.name}...`);
      await captureProfile(browser, profile, targetRoot);
    }

    if (IS_BASELINE) {
      console.log("Running DOM audit across mobile/tablet widths...");
      const audit = await runDomAudit(browser);
      fs.writeFileSync(path.join(QA_DIR, "audit-metrics.json"), JSON.stringify(audit, null, 2));
      await buildContactSheet(browser, BASELINE_DIR, path.join(QA_DIR, "baseline-contact-sheet.png"));
      console.log("Baseline capture and DOM audit complete.");
    } else {
      const failures = diffDesktopShots();
      if (failures.length > 0) {
        console.error("DESKTOP REGRESSION FAILURES:\n" + failures.join("\n"));
        process.exitCode = 1;
      } else {
        console.log("ALL DESKTOP SHOTS PASSED (<= 0.1% diff).");
      }
    }
  } finally {
    await browser.close();
    if (server) server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
