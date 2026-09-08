import { useState } from 'react'
import { financeUi } from '../../lib/financeUi'
export default function AssignedBalanceList({ groups, onPayment, language = 'en' }) {
  const f = financeUi(language), [query, setQuery] = useState('')
  const money = value => Number(value || 0).toLocaleString() + ' ' + f('AFN')
  const rows = groups.flatMap(group => group.contracts.map(row => ({ ...row, group })))
    .filter(row => `${row.contract.contract_number} ${row.group.ownerName || ''}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => String(b.contract.created_at || '').localeCompare(String(a.contract.created_at || '')) || String(b.contract.contract_number).localeCompare(String(a.contract.contract_number), undefined, { numeric: true }))
  return <div>
    <div className="p-4"><input type="search" className="input w-full px-3" placeholder={f('Search contract or name')} aria-label={f('Search contract or name')} value={query} onChange={e => setQuery(e.target.value)}/></div>
    {!rows.length && <p className="p-8 text-center text-brand-slate">{f('No contracts found.')}</p>}
    {rows.map(row => <div key={row.contract.id} className="flex flex-wrap items-center justify-between gap-4 border-t p-5">
      <div><p className="font-bold text-brand-navy">{row.contract.contract_number} <span className="font-normal">· {row.group.ownerName || '—'}</span></p><p className="mt-1 text-sm text-brand-slate">{f('Net amount')}: {money(row.total)} · {f('Received')}: {money(row.received)}</p></div>
      <div className="flex items-center gap-4"><span className="font-semibold text-brand-navy">{f('Remaining')}: {money(row.remaining)}</span>{row.remaining > 0 ? <button className="primary-button" onClick={() => onPayment({ ...row.group, contracts: [row], total: row.total, received: row.received, remaining: row.remaining })}>{f('Record payment')}</button> : <span className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">{f('Paid')}</span>}</div>
    </div>)}
  </div>
}
