export const QR_NUMBER_PATTERN = /^[1-9]\d{7}$/

export function publicQrUrl(origin, number) {
  if (!QR_NUMBER_PATTERN.test(number)) throw new Error('Invalid QR number')
  return new URL(`/scan/${number}`, origin).href
}

export function generateQrNumbers(existing = []) {
  const used = new Set(existing)
  const result = []
  while (result.length < 5) {
    const value = new Uint32Array(1)
    crypto.getRandomValues(value)
    // Rejection sampling keeps the distribution uniform.
    if (value[0] >= 4230000000) continue
    const number = String(10000000 + value[0] % 90000000)
    if (!used.has(number)) { used.add(number); result.push(number) }
  }
  return result
}
