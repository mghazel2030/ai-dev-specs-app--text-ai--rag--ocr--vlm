
/**
 * @file vision.test.js
 * @overview Step-14 OCR workspace contract tests.
 * @author M. Ghazel
 * @updated 2026-10-15
 *
 * Verifies that OCR remains available while OCR-to-RAG
 * indexing is excluded from the user interface.
 */

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

describe('Step-14 visual OCR workspace', () => {
  it('exposes OCR without OCR-to-RAG indexing', () => {
    const code = readFileSync(
      'src/components/VisionWorkspace.jsx',
      'utf8'
    );

    expect(code).toContain('analyzeVisualFile');
    expect(code).toContain('Extract text (OCR)');
    expect(code).toContain('Refresh images');
    expect(code).not.toContain('indexVisualFile');
    expect(code).not.toContain('Index OCR in RAG');
  });

  it('uses protected backend endpoints', () => {
    const code = readFileSync('src/services/api.js', 'utf8');

    expect(code).toContain('/api/v1/vision/files/');
  });
});
