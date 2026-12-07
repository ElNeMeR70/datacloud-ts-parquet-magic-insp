export function isValidParquetBuffer(buf) {
  const b = Buffer.from(buf);
  return b.length >= 8 && b.subarray(0, 4).toString('ascii') === 'PAR1' && b.subarray(b.length - 4).toString('ascii') === 'PAR1';
}
