import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CATALOG_BOOKS,
  filterAccessibleBooks,
  getNextTabIndex,
  MAX_QUERY_LENGTH,
  validateA11yQuery,
} from '../src/a11yLogic.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

describe('Keyboard Navigation & Input Edge Cases (Empty, Very Large, Wrong-Type)', () => {
  it('computes roving tabindex for ArrowRight, ArrowLeft, Home, End', () => {
    assert.equal(getNextTabIndex(0, 'ArrowRight', 3), 1);
    assert.equal(getNextTabIndex(0, 'ArrowLeft', 3), 2);
    assert.equal(getNextTabIndex(2, 'Home', 3), 0);
    assert.equal(getNextTabIndex(0, 'End', 3), 2);
  });

  it('rejects empty/invalid tab counts and oversized or wrong-type search queries', () => {
    assert.throws(() => getNextTabIndex(0, 'ArrowRight', 0), RangeError);
    assert.equal(validateA11yQuery(''), '');
    assert.throws(() => validateA11yQuery('x'.repeat(MAX_QUERY_LENGTH + 1)), RangeError);
    assert.throws(() => validateA11yQuery(null), TypeError);
    assert.throws(() => validateA11yQuery(42), TypeError);
    assert.throws(() => filterAccessibleBooks('bad', {}), TypeError);
  });

  it('filters catalog by status and query', () => {
    const res = filterAccessibleBooks(CATALOG_BOOKS, { status: 'available', query: 'inclusive' });
    assert.equal(res.length, 1);
    assert.equal(res[0].id, 'a1');
  });
});

describe('HTML & CSS Accessibility Contract', () => {
  const html = readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const css = readFileSync(path.join(rootDir, 'styles.css'), 'utf8');

  it('includes skip-link, ARIA roles, live regions, and focus-visible styling', () => {
    assert.match(html, /class="skip-link"/);
    assert.match(html, /role="tablist"/);
    assert.match(html, /aria-live="polite"/);
    assert.match(css, /:focus-visible/);
  });
});
