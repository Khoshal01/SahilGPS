export const selectedPaymentRows = (rows, selectedIds) => {
  const selected = new Set(selectedIds)
  return rows.filter(row => selected.has(row.contract.id) && Number(row.remaining) > 0)
}

export const selectedPaymentRemaining = (rows, selectedIds) => selectedPaymentRows(rows, selectedIds)
  .reduce((total, row) => Math.round((total + Number(row.remaining || 0)) * 100) / 100, 0)

export function allocateSelectedPayment(rows, selectedIds, amount) {
  let left = Math.round(Number(amount) * 100)
  if (!Number.isFinite(left) || left <= 0) return []
  const allocations = []
  for (const row of selectedPaymentRows(rows, selectedIds)) {
    const value = Math.min(left, Math.round(Number(row.remaining) * 100))
    if (value > 0) allocations.push({ row, amount: value / 100 })
    left -= value
    if (left <= 0) break
  }
  return left > 0 ? [] : allocations
}
