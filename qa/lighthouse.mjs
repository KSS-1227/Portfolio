import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import lighthouse from "lighthouse";

const ROOT = path.resolve(import.meta.dirname, "..");
const QA_DIR = import.meta.dirname;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = "http://127.0.0.1:3099";

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server did not respond at ${url}`);
}

function median(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

async function main() {
  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", "3099", "-H", "127.0.0.1"], {
    cwd: ROOT,
    stdio: "pipe",
  });

  // Launch headless Chrome with debugging port for Lighthouse
  const chrome = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--remote-debugging-port=9229",
      "--no-sandbox",
      "--disable-gpu",
      `--user-data-dir=${path.join(QA_DIR, ".lh-profile")}`,
    ],
    { stdio: "ignore" }
  );

  try {
    await waitForServer(URL);
    await new Promise((r) => setTimeout(r, 1500));

    const runs = [];
    for (let i = 1; i <= 3; i++) {
      console.log(`Running Mobile Lighthouse pass ${i}/3...`);
      const result = await lighthouse(URL, {
        port: 9229,
        output: "json",
        logLevel: "error",
        onlyCategories: ["performance"],
        formFactor: "mobile",
        screenEmulation: {
          mobile: true,
          width: 390,
          height: 844,
          deviceScaleFactor: 3,
          disabled: false,
        },
      });
      const lhr = result.lhr;
      runs.push({
        run: i,
        performance: Math.round((lhr.categories.performance.score || 0) * 100),
        lcpMs: Math.round(lhr.audits["largest-contentful-paint"].numericValue || 0),
        cls: Number((lhr.audits["cumulative-layout-shift"].numericValue || 0).toFixed(4)),
        tbtMs: Math.round(lhr.audits["total-blocking-time"].numericValue || 0),
      });
    }

    const summary = {
      runs,
      median: {
        performance: median(runs.map((r) => r.performance)),
        lcpMs: median(runs.map((r) => r.lcpMs)),
        cls: median(runs.map((r) => r.cls)),
        tbtMs: median(runs.map((r) => r.tbtMs)),
      },
    };

    fs.writeFileSync(path.join(QA_DIR, "lighthouse-mobile.json"), JSON.stringify(summary, null, 2));
    console.log("Mobile Lighthouse summary:", JSON.stringify(summary, null, 2));
  } finally {
    const closed = new Promise(resolve => chrome.once("exit", resolve));
    chrome.kill();
    await Promise.race([closed, new Promise(resolve => setTimeout(resolve, 2000))]);
    server.kill();
    fs.rmSync(path.join(QA_DIR, ".lh-profile"), { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
