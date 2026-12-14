import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUTPUT_DIR = path.resolve(process.cwd(), 'docs/screenshots');
const PREVIEW_PORT = 4173;
const CDP_PORT = 9229;
const PREVIEW_URL = `http://localhost:${PREVIEW_PORT}/`;

function findBrowserBinary() {
  if (process.env.BROWSER_PATH && fs.existsSync(process.env.BROWSER_PATH)) {
    return process.env.BROWSER_PATH;
  }

  const candidates = process.platform === 'win32'
    ? [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
      ]
    : process.platform === 'darwin'
      ? [
          '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
          '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
          '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        ]
      : [
          '/usr/bin/google-chrome',
          '/usr/bin/chromium',
          '/usr/bin/chromium-browser',
          '/usr/bin/brave-browser',
        ];

  return candidates.find((p) => fs.existsSync(p)) || null;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.text || 'Evaluation failed');
    }
    return result.result?.value;
  }

  async clickButtonByText(text) {
    const clicked = await this.evaluate(`(() => {
      const target = ${JSON.stringify(text)};
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn = buttons.find((b) => (b.textContent || '').includes(target));
      if (!btn) return false;
      btn.click();
      return true;
    })()`);
    if (!clicked) {
      throw new Error(`Could not find button matching "${text}"`);
    }
  }

  async screenshot(filename) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const outPath = path.join(OUTPUT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
    console.log(`Captured ${outPath}`);
  }

  close() {
    this.ws.close();
  }
}

async function main() {
  const browserPath = findBrowserBinary();
  if (!browserPath) {
    throw new Error('No Chromium-based browser found. Set BROWSER_PATH env var.');
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const tempProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'keycraft-cdp-'));

  const viteBin = path.resolve(process.cwd(), 'node_modules/vite/bin/vite.js');
  const previewProc = spawn(process.execPath, [viteBin, 'preview', '--port', String(PREVIEW_PORT), '--strictPort'], {
    stdio: 'ignore',
  });

  let browserProc = null;
  let client = null;

  try {
    await waitForHttp(PREVIEW_URL);

    browserProc = spawn(browserPath, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${tempProfile}`,
      '--window-size=1440,900',
      'about:blank',
    ], { stdio: 'ignore' });

    await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/version`);
    const pagesRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const pages = await pagesRes.json();
    const pageTarget = pages.find((p) => p.type === 'page') || pages[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('No CDP page target available');
    }

    client = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await client.connect();

    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await client.send('Page.navigate', { url: PREVIEW_URL });
    await sleep(600); // Capture LoadingScreen with Appa & Aang logo
    await client.screenshot('00-loading-screen.png');
    await sleep(2600); // Wait for LoadingScreen exit animation to finish completely
    await client.screenshot('01-homepage.png');

    await client.clickButtonByText('Launch Kids Mode');
    await sleep(450);
    await client.clickButtonByText('Start Playing as Guest');
    await sleep(750);
    await client.screenshot('02-kids-mode.png');

    await client.clickButtonByText('Home');
    await sleep(500);
    await client.clickButtonByText('Launch Intermediate Mode');
    await sleep(450);
    await client.clickButtonByText('Play as Guest');
    await sleep(750);
    await client.screenshot('03-intermediate-mode.png');

    await client.clickButtonByText('Home');
    await sleep(500);
    await client.clickButtonByText('Launch Pro Mode');
    await sleep(450);
    await client.clickButtonByText('Enter Pro as Guest');
    await sleep(750);
    await client.screenshot('04-pro-code-mode.png');

    await client.clickButtonByText('Dashboard');
    await sleep(600);
    await client.screenshot('05-dashboard.png');
  } finally {
    if (client) client.close();
    if (browserProc) browserProc.kill();
    previewProc.kill();
    await sleep(400);
    fs.rmSync(tempProfile, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
