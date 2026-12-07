import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-parquet-magic-insp', async () => {
  assert.equal(mod.isValidParquetBuffer(Buffer.from('PAR1xxxxPAR1')), true);
});
