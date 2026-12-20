import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const base = resolve(".insights-preview");
const profile = resolve(base, `profile-${Date.now()}`);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await mkdir(profile, { recursive: true });
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new", "--remote-debugging-port=0", "--remote-debugging-address=127.0.0.1",
  `--user-data-dir=${profile}`, "--disable-background-networking", "--disable-sync", "--disable-extensions",
  "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank",
], { windowsHide: true, stdio: "ignore" });

let socket;
let send;
try {
  let port;
  for (let i = 0; i < 50; i++) {
    try {
      port = (await readFile(resolve(profile, "DevToolsActivePort"), "utf8")).split(/\r?\n/)[0];
      if (port) break;
    } catch {
      if (chrome.exitCode !== null) throw Error(`Browser exited ${chrome.exitCode}`);
      await sleep(250);
    }
  }
  if (!port) throw Error("Browser debugging endpoint did not start");
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(targets.find((target) => target.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  const pending = new Map();
  const browserErrors = [];
  let lastId = 0;
  socket.addEventListener("message", ({ data }) => {
    const result = JSON.parse(data);
    if (result.method === "Runtime.exceptionThrown") browserErrors.push(result.params.exceptionDetails.exception?.description ?? JSON.stringify(result.params.exceptionDetails));
    if (result.method === "Runtime.consoleAPICalled" && result.params.type === "error") browserErrors.push(result.params.args.map((arg) => arg.value ?? arg.description).join(" "));
    if (!result.id) return;
    const task = pending.get(result.id);
    if (!task) return;
    pending.delete(result.id);
    if (result.error) task.reject(Error(result.error.message));
    else task.resolve(result.result);
  });
  send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++lastId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }
  const check = (condition, message) => { if (!condition) throw Error(message); };
  async function viewport(width, height, mobile = false) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  }
  async function waitFor(expression) {
    for (let i = 0; i < 80; i++) {
      if (await evaluate(expression)) return;
      await sleep(250);
    }
    console.log(await evaluate(`({url:location.href,state:document.readyState,title:document.title,section:!!document.querySelector('#tax-insights')})`));
    throw Error(`Timed out: ${expression}`);
  }
  async function screenshot(filename) {
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    await writeFile(resolve(base, filename), Buffer.from(data, "base64"));
  }
  await send("Runtime.enable");
  await send("Page.enable");
  await viewport(1440, 900);
  await send("Page.navigate", { url: process.argv[2] ?? "http://127.0.0.1:3100/#tax-insights" });
  await waitFor(`!!document.querySelector('#tax-insights')`);
  await evaluate(`document.querySelector('#tax-insights').scrollIntoView({block:'start'})`);
  await waitFor(`Array.from(document.querySelectorAll('#tax-insights img')).every(img=>img.complete&&img.naturalWidth>0)`);
  await sleep(1600);
  console.log(await evaluate(`({url:location.href,ready:document.readyState,section:!!document.querySelector('#tax-insights'),articleCount:document.querySelectorAll('#tax-insights [data-insight-article]').length,viewAll:!!document.querySelector('[data-insights-view-all]'),body:document.body.innerText.slice(0,700)})`));
  console.log(JSON.stringify(browserErrors, null, 2));
  await screenshot("desktop.png");
  const desktop = await evaluate(`(() => {
    const section = document.querySelector('#tax-insights'), items = Array.from(section.querySelectorAll('[data-insight-article]'));
    return {previous: section.previousElementSibling?.id, titles: items.map(a=>a.querySelector('h3')?.textContent.trim()), links:items.map(a=>a.querySelector('a')?.getAttribute('href')), columns: new Set(items.map(a=>a.offsetTop)).size, widths:items.map(a=>a.getBoundingClientRect().width), sectionHeight:section.getBoundingClientRect().height, imageClip:items.map(a=>getComputedStyle(a.querySelector('[data-insight-image]')).clipPath), viewAll:section.querySelector('[data-insights-view-all]')?.getAttribute('href'), scrollWidth:document.documentElement.scrollWidth};
  })()`);
  console.log(desktop);
  await screenshot("desktop.png");
  check(desktop.previous === 'testimonials' && desktop.titles.length === 3 && desktop.columns === 1 && desktop.scrollWidth === 1440, "Desktop grid/order is incorrect");
  check(desktop.links.every(link=>link.startsWith('/tax-insights/')) && desktop.viewAll === '/tax-insights', "Insight navigation URLs are incorrect");
  check(desktop.imageClip.every(clip=>clip==='none' || clip==='inset(0px)'), "Image curtain did not complete");
  const position = await evaluate(`(() => { const r=document.querySelector('[data-insight-image]').getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  await send("Input.dispatchMouseEvent", {type:"mouseMoved",...position});
  await sleep(650);
  const hover = await evaluate(`(() => {const first=document.querySelector('[data-insight-article]');return {titleColor:getComputedStyle(first.querySelector('h3')).color, scale:getComputedStyle(first.querySelector('img')).scale, underline:getComputedStyle(first.querySelector('a'),'::after').scale};})()`);
  check(hover.titleColor === 'rgb(0, 172, 205)' && hover.scale.startsWith('1.05'), "Article hover did not animate image and title");
  await send("Input.dispatchMouseEvent", {type:"mouseMoved",x:2,y:2});

  const sizes = [];
  for (const width of [768, 375, 320]) {
    await viewport(width, 880, width < 640);
    await evaluate(`document.querySelector('#tax-insights').scrollIntoView({block:'start'})`);
    await sleep(1250);
    const layout = await evaluate(`(() => {const section=document.querySelector('#tax-insights'), articles=Array.from(section.querySelectorAll('[data-insight-article]'));return {width:innerWidth, columns:new Set(articles.map(a=>Math.round(a.getBoundingClientRect().left))).size, sectionRight:section.getBoundingClientRect().right, scrollWidth:document.documentElement.scrollWidth, articleRight:Math.max(...articles.map(a=>a.getBoundingClientRect().right))};})()`);
    check(layout.columns === (width===768 ? 2 : 1) && layout.scrollWidth === width && layout.articleRight <= width, `Responsive layout failed at ${width}px`);
    sizes.push(layout);
    if (width === 375) await screenshot("mobile.png");
  }
  await send("Emulation.setEmulatedMedia", {features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await sleep(300);
  const visible = await evaluate(`Array.from(document.querySelectorAll('[data-insight-article]')).every(a=>getComputedStyle(a).opacity==='1'&&getComputedStyle(a.querySelector('[data-insight-image]')).clipPath==='none')`);
  check(visible, "Reduced motion leaves a hidden article or image");
  await viewport(1440, 900);
  await evaluate(`document.querySelector('[data-insights-view-all]').click()`);
  await waitFor(`location.pathname==='/tax-insights' && document.querySelector('h1')?.textContent.includes('Knowledge for better decisions.')`);
  const listing = await evaluate(`(() => {const heading=Array.from(document.querySelectorAll('h1')).find(h=>h.textContent.includes('Knowledge for better decisions.')); const page=heading.closest('main'); return {articles:heading.closest('section').querySelectorAll('[data-insight-article]').length, back:page.querySelector('a[href="/#tax-insights"]')?.textContent.trim(), h1:heading.textContent.trim()};})()`);
  console.log({listing, hover, sizes, reducedMotion:visible, browserErrors});
  check(listing.articles===3 && listing.back==='Back to Home', "Listing page navigation is incorrect");
  check(browserErrors.length===0, `Browser errors: ${browserErrors.join(', ')}`);
  console.log(JSON.stringify({desktop,hover,sizes,reducedMotion:visible,listing,browserErrors},null,2));
} finally {
  if (send) {
    try { await Promise.race([send("Browser.close"), sleep(1000)]); } catch {}
  }
  socket?.close();
  if (chrome.exitCode === null) chrome.kill();
}
