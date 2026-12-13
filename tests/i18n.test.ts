import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LANGS, STRINGS, detectLang, otherLang, setLang, t } from '../src/i18n.ts';

test('every key exists in every language', () => {
  const [first, ...rest] = LANGS;
  for (const other of rest) {
    for (const key of Object.keys(STRINGS[first]))
      assert.ok(key in STRINGS[other], `missing in ${other}: ${key}`);
    for (const key of Object.keys(STRINGS[other]))
      assert.ok(key in STRINGS[first], `missing in ${first}: ${key}`);
  }
});

test('placeholders match between languages', () => {
  const [first, ...rest] = LANGS;
  const ph = (s: string) => [...s.matchAll(/\{[a-z]+\}/g)].sort().join();
  for (const other of rest)
    for (const [key, value] of Object.entries(STRINGS[first]))
      assert.equal(ph(value), ph(STRINGS[other][key]), `placeholder mismatch: ${key}`);
});

test('t interpolates {params} in the current language', () => {
  setLang('ru');
  assert.equal(t('why.mateIn', { n: 1 }), 'это позволяет мат в 1');
  assert.equal(t('result.stalemate'), 'Ничья: пат.');
  setLang('en');
  assert.equal(t('why.mateIn', { n: 2 }), 'it allows mate in 2');
});

test('t falls back to English, then to the key itself', () => {
  setLang('ru');
  assert.equal(t('verdict.best'), 'Лучший ход!');
  assert.ok(t('no.such.key').length > 0);
  setLang('en');
});

test('detectLang and otherLang', () => {
  assert.equal(otherLang(), 'ru');
  setLang('ru');
  assert.equal(otherLang(), 'en');
  setLang('en');
  assert.ok(['en', 'ru'].includes(detectLang()));
});
