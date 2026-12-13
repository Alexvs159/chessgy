// Hint explanations. The default explanation is assembled locally from facts
// the app has already computed (engine verdicts, SEE hanging pieces, null-move
// threats) — exact, instant and offline. Optionally, a chat-completions API
// (OpenAI-compatible, e.g. Groq) can be configured in the interface to rewrite
// the same facts into fluent prose; its key never leaves the browser except
// for the configured endpoint.

import type { Lang } from './i18n.ts';
import { t } from './i18n.ts';

export type HintFacts = {
  lang: Lang;
  /** Position before the move, exact FEN. */
  fen: string;
  side: 'White' | 'Black';
  /** The engine's best move, SAN (with # or + suffixes when they apply). */
  san: string;
  /** Type of the moved piece and of the piece captured by it, if any. */
  piece: string;
  /** Origin square of the move. */
  from: string;
  captured?: string;
  mate?: boolean;
  check?: boolean;
  /** Own previously-hanging pieces the move makes safe again. */
  defended?: { piece: string; sq: string }[];
  /** Enemy pieces that became winnable and that the move itself attacks. */
  attacked?: { piece: string; sq: string }[];
  /** What the opponent would punish if we passed: before and after the move. */
  threatBefore?: string;
  threatAfter?: string;
};

/** Localized, deterministic explanation from the computed facts. */
export function buildExplanation(f: HintFacts): string {
  const parts: string[] = [t('exp.intro', { san: f.san })];
  if (f.mate) parts.push(t('exp.mate'));
  else if (f.check) parts.push(t('exp.check'));
  if (f.captured) parts.push(t('exp.captures', { piece: t(`piece.acc.${f.captured}`) }));
  for (const d of f.defended?.slice(0, 2) ?? [])
    parts.push(t('exp.defends', { piece: t(`piece.${d.piece}`), sq: d.sq }));
  for (const a of f.attacked?.slice(0, 2) ?? [])
    parts.push(t('exp.attacks', { piece: t(`piece.acc.${a.piece}`), sq: a.sq }));
  if (f.threatBefore && !f.threatAfter) parts.push(t('exp.stops', { threat: f.threatBefore }));
  else if (f.threatAfter) parts.push(t('exp.remains', { threat: f.threatAfter }));
  return parts.join(' ');
}

/** One-sentence overview of the facts, for an API model to elaborate on. */
const SYSTEM_PROMPT =
  'You are a chess coach. Explain the best move from the given facts only; never invent ' +
  'pieces, squares or threats. Plain text.';

function factsPrompt(f: HintFacts): string {
  const langName = f.lang === 'ru' ? 'Russian' : 'English';
  const list = (xs: { piece: string; sq: string }[] | undefined) =>
    xs?.length ? xs.map((x) => `${x.piece}${x.sq}`).join(', ') : 'none';
  return [
    `Explain to a learning chess player why ${f.san} is the best move in the position. Write 1–2 short sentences (up to 35 words) in ${langName}, friendly and concrete, using ONLY the facts below. Plain text, no lists or headings.`,
    `FEN: ${f.fen}`,
    `Side to move: ${f.side}`,
    `Best move: ${f.san} (${f.piece} from ${f.from})`,
    `Move gives: ${f.mate ? 'checkmate' : f.check ? 'check' : 'no check'}`,
    `Captures: ${f.captured ?? 'nothing'}`,
    `Own hanging pieces the move makes safe: ${list(f.defended)}`,
    `Enemy pieces the move attacks (winnable): ${list(f.attacked)}`,
    `Opponent's threat if we passed: ${f.threatBefore ?? 'none'}`,
    `Opponent's threat after the move: ${f.threatAfter ?? 'none'}`,
  ].join('\n');
}

export type ApiConfig = { endpoint: string; key: string; model: string };
export type ApiResult = { ok: true; text: string } | { ok: false; error: string };

/** Ask the configured OpenAI-compatible chat API for a nicer explanation. */
export async function apiExplanation(
  f: HintFacts, cfg: ApiConfig, signal?: AbortSignal,
): Promise<ApiResult> {
  try {
    const res = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
      signal,
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.4,
        max_tokens: 400, // reasoning models spend part of the budget thinking
        // A single user message: some OpenAI-compatible servers (llama.cpp,
        // LM Studio, guard models) reject system roles or multi-role requests.
        messages: [
          {
            role: 'user',
            content: `${SYSTEM_PROMPT}\n\n${factsPrompt(f)}`,
          },
        ],
      }),
    });
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        detail = (await res.json())?.error?.message ?? detail;
      } catch { /* keep the status code */ }
      return { ok: false, error: detail };
    }
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content?.trim() ?? '';
    // Classification/embedding endpoints reply with a bare number instead of
    // prose: treat that as a failure and keep the local explanation.
    if (!text) return { ok: false, error: 'empty response' };
    if (!/[a-zа-яё]/i.test(text)) {
      return { ok: false, error: `model “${cfg.model}” replied “${text.slice(0, 60)}”, not a chat reply` };
    }
    return { ok: true, text };
  } catch (err) {
    if (signal?.aborted) return { ok: false, error: 'aborted' };
    console.error('AI API failed', err);
    return { ok: false, error: String(err instanceof Error ? err.message : err) };
  }
}
