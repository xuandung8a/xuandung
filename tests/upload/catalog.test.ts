import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BG_OPTIONS, DOC_TYPES } from '../../src/features/upload/docTypes.ts';

test('mọi loại ảnh dùng nền có sẵn', () => {
  for (const d of DOC_TYPES) assert.ok(BG_OPTIONS[d.bg], d.id);
});
