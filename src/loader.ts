// Startup loading screen: downloads the big assets once, with a progress bar,
// before the game starts. The overlay itself is inline in index.html so it
// shows before this bundle has even arrived.
import { t } from './i18n.ts';

const el = document.getElementById('loader');
const fill = el?.querySelector<HTMLElement>('.loader-fill');
const label = el?.querySelector<HTMLElement>('.loader-label');

function show(fraction: number, text: string) {
  const pct = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
  if (fill) fill.style.width = `${pct}%`;
  if (label) label.textContent = `${text} ${pct}%`;
  el?.setAttribute('aria-valuenow', String(pct));
}

/** Download `url` fully, reporting bytes received so far. */
async function download(url: string, onBytes: (n: number) => void): Promise<Blob> {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`${url}: HTTP ${res.status}`);
  const reader = res.body.getReader();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    onBytes(received);
  }
  return new Blob(chunks, { type: res.headers.get('content-type') ?? '' });
}

// Shares of the bar: the wasm dominates, then engine start-up, then pieces.
const W_WASM = 0.8, W_PIECES = 0.05, W_ENGINES = 0.15;

let wasmBytes = 0, piecesDone = 0, piecesTotal = 1, enginesDone = 0, enginesTotal = 1;
function update(text: string) {
  show(
    W_WASM * Math.min(1, wasmBytes / __WASM_SIZE__) +
      W_PIECES * (piecesDone / piecesTotal) +
      W_ENGINES * (enginesDone / enginesTotal),
    text,
  );
}

/**
 * Fetch the engine's wasm and the piece images. Resolves with a blob URL of
 * the wasm, so every engine worker reuses this single download.
 */
export async function preload(wasmUrl: string, images: string[]): Promise<string> {
  piecesTotal = images.length || 1;
  update(t('loader.engine'));
  try {
    const [wasm] = await Promise.all([
      download(wasmUrl, (n) => { wasmBytes = n; update(t('loader.engine')); }),
      ...images.map((src) =>
        download(src, () => {}).then(() => { piecesDone++; update(t('loader.engine')); })),
    ]);
    return URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' }));
  } catch (err) {
    fail(err);
    throw err;
  }
}

/** Advance the bar as each engine reports ready, then fade the overlay out. */
export async function waitForEngines(ready: Promise<void>[]) {
  enginesTotal = ready.length || 1;
  update(t('loader.starting'));
  await Promise.all(ready.map((p) => p.then(() => { enginesDone++; update(t('loader.starting')); })));
  el?.classList.add('done');
  setTimeout(() => el?.remove(), 400);
}

function fail(err: unknown) {
  el?.classList.add('error');
  if (label) label.textContent = t('loader.failed');
  console.error(err);
}
