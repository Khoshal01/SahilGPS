import test from 'node:test'
import assert from 'node:assert/strict'
import { generateQrNumbers, publicQrUrl, QR_NUMBER_PATTERN } from './qrCodes.js'

test('generates batches of five distinct eight-digit numbers, excluding previous batches', () => {
  const previous = []
  for (let i = 0; i < 100; i++) {
    const batch = generateQrNumbers(previous)
    assert.equal(batch.length, 5)
    for (const number of batch) {
      assert.match(number, QR_NUMBER_PATTERN)
      assert.ok(!previous.includes(number))
      previous.push(number)
    }
  }
  assert.equal(new Set(previous).size, 500)
})

test('builds public scan URLs on the current deployment and rejects invalid numbers', () => {
  assert.equal(publicQrUrl('https://example.vercel.app', '12345678'), 'https://example.vercel.app/scan/12345678')
  for (const number of ['123', '01234567', '123456789', '<script>']) {
    assert.throws(() => publicQrUrl('https://example.vercel.app', number))
  }
})
