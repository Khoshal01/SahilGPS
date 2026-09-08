const fs=require('fs');const file='src/features/finance/financeLedger.js';let s=fs.readFileSync(file,'utf8');const a=s.indexOf('  for (const record of records.filter'),b=s.indexOf('  return [...groups.values()]',a);
s=s.slice(0,a)+`  const credits = []
  for (const record of records.filter(x => x.record_type === 'collection')) {
    const contract = contracts.find(x => x.id === record.contract_id)
    if (contract?.payment_responsibility === 'company' || contract?.finance_active === false || record.recipient_type === 'company') continue
    const key = contract ? (contract.branch_id ? \`branch:\${contract.branch_id}\` : \`technician:\${contract.technician_id}\`) : record.branch_id ? \`branch:\${record.branch_id}\` : \`technician:\${record.technician_id}\`
    const group = groups.get(key)
    if (!group) continue
    const amount = cents(record.amount)
    group.received += amount
    const row = group.contracts.find(x => x.contract.id === record.contract_id)
    if (row) {
      const applied = Math.min(amount, row.total - row.received)
      row.received += applied
      if (amount > applied) credits.push({ group, record, amount: amount - applied })
    } else credits.push({ group, record, amount })
  }
  // Only distribute a group receipt to contracts that existed when it was received.
  // Remaining credit must never silently pay a later contract.
  for (const credit of credits) {
    const paidAt = credit.record.created_at || (credit.record.record_date ? credit.record.record_date + 'T23:59:59.999Z' : null)
    const eligible = credit.group.contracts.filter(row => !row.contract.created_at || (paidAt && Date.parse(row.contract.created_at) <= Date.parse(paidAt)))
      .sort((a, b) => String(a.contract.created_at || '').localeCompare(String(b.contract.created_at || '')) || a.contract.id.localeCompare(b.contract.id))
    for (const row of eligible) {
      const applied = Math.min(row.total - row.received, credit.amount)
      row.received += applied
      credit.amount -= applied
      if (credit.amount <= 0) break
    }
  }
  for (const group of groups.values()) {
    group.remaining = 0
    for (const row of group.contracts) {
      row.remaining = (row.total - row.received) / 100
      group.remaining += row.remaining
      row.total /= 100
      row.received /= 100
    }
    group.remaining = Math.round(group.remaining * 100) / 100
    group.total /= 100
    group.received /= 100
  }
`+s.slice(b);fs.writeFileSync(file,s);
