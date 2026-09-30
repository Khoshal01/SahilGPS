import { financeContractLabel, matchesContractSearch } from './financeSearch'
import AccountSelect from '../../components/AccountSelect'
import {accountText,accountError} from '../../lib/accountText'
import { financeUi } from '../../lib/financeUi'
import { useRef, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function CompanyFinanceList({ groups, records, reload, language = 'en', query = '' }) {
  const [accountId,setAccountId]=useState('');
  const money = value => Number(value || 0).toLocaleString() + ' ' + financeUi(language)('AFN')
  const f = financeUi(language)
  const [selected, setSelected] = useState(null), [amount, setAmount] = useState(''), [date, setDate] = useState(new Date().toISOString().slice(0, 10)), [error, setError] = useState(''), [busy, setBusy] = useState(false)
  const [contractId, setContractId] = useState('')
  const selectedContract = selected?.contracts.find(row => row.contract.id === contractId)
  const lock = useRef(false), request = useRef(null)
  const save = async event => {
    event.preventDefault()
    if (lock.current) return
    if(!accountId)return setError(accountText(language).ACCOUNT_REQUIRED)
    if (!selectedContract) return setError(f('Select a contract first.'))
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0 || Number(amount) > selectedContract.remaining) return setError(f('Enter an amount within the remaining balance.'))
    lock.current = true; setBusy(true); setError('')
    try {
      if (!request.current) request.current = crypto.randomUUID()
      const { error } = await supabase.rpc('record_company_payment', { company_id: selected.id, selected_contract_id: contractId, payment_amount: Number(amount), payment_date: date, request_id: request.current, payment_account: accountId })
      if (error) throw error
      setSelected(null); request.current = null; await reload()
    } catch (error) { setError(accountError(error.message,language)) }
    finally { lock.current = false; setBusy(false) }
  }
  const visibleGroups = groups.map(group => ({ ...group, contracts: group.contracts.filter(row => matchesContractSearch(query, row.contract, group.name)) })).filter(group => group.contracts.length)
  return <section className="mt-6 overflow-hidden rounded-2xl bg-white shadow-card">
    <div className="border-b p-5"><h2 className="font-bold text-brand-navy">{f("Transportation company payments")}</h2><p className="mt-1 text-sm text-brand-slate">{f("Select the contract before recording a company payment.")}</p></div>
    {!visibleGroups.length && <p className="p-8 text-center text-brand-slate">{f("No contracts assigned for company payment yet.")}</p>}
    {visibleGroups.map(group => <details key={group.id} className="border-b p-5"><summary className="cursor-pointer font-semibold text-brand-navy">{group.name} <span className="ms-3">{f("Remaining")}: {money(group.remaining)}</span></summary>
      <div className="my-4 flex flex-wrap gap-5 text-sm"><span>{f("Original")}: {money(group.gross)}</span><span>{f("Discount")}: {money(group.discount)}</span><span>{f("Net total")}: {money(group.total)}</span><span>{f("Received")}: {money(group.received)}</span></div>
      <div className="overflow-x-auto"><table className="w-full text-start text-sm"><thead><tr>{['Contract', 'Discount', 'Net amount', 'Received', 'Remaining', 'Status'].map(label => <th className="p-2" key={label}>{f(label)}</th>)}</tr></thead><tbody>{group.contracts.map(row => <tr key={row.contract.id} className="border-t"><td className="p-2">{financeContractLabel(row.contract)}</td><td>{money(row.contract.discount_amount)}</td><td>{money(row.total)}</td><td>{money(row.received)}</td><td>{money(row.remaining)}</td><td>{f(row.status)}</td></tr>)}</tbody></table></div>
      <h3 className="mb-2 mt-5 font-semibold">{f("Payment history")}</h3>
      {records.filter(r => r.record_type === 'collection' && (r.transportation_company_id === group.id || group.contracts.some(row => row.contract.id === r.contract_id)) && matchesContractSearch(query, r.contracts || group.contracts.find(row => row.contract.id === r.contract_id)?.contract, group.name)).map(r => <p key={r.id} className="border-t py-2 text-sm">{r.record_date} · {financeContractLabel(r.contracts || group.contracts.find(row => row.contract.id === r.contract_id)?.contract)} · {money(r.amount)}</p>)}
      {group.remaining > 0 && <button className="primary-button mt-4" onClick={() => { setSelected(groups.find(item => item.id === group.id)); setContractId(''); setAmount(''); setDate(new Date().toISOString().slice(0,10)); setError(''); request.current = null }}>{f("Record payment")}</button>}
    </details>)}
    {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4"><form onSubmit={save} className="max-h-[90vh] overflow-y-auto w-full max-w-md space-y-4 rounded-2xl bg-white p-6"><h2 className="text-xl font-bold">{selected.name}</h2><AccountSelect language={language} value={accountId} onChange={id=>{setAccountId(id);request.current=null}} disabled={busy}/><label className="block text-sm font-semibold">{f("Contract")}<select required disabled={busy} className="input mt-1" value={contractId} onChange={e => { setContractId(e.target.value); setAmount(''); setError(''); request.current = null }}><option value="">{f("Select contract")}</option>{selected.contracts.map(row => <option key={row.contract.id} value={row.contract.id}>{financeContractLabel(row.contract)} · {f("Remaining")}: {money(row.remaining)}</option>)}</select></label>{selectedContract && <p>{f("Remaining")}: {money(selectedContract.remaining)}</p>}<label className="block text-sm font-semibold">{f("Amount received (AFN)")}<input required disabled={busy || !selectedContract || selectedContract.remaining <= 0} type="number" min="0.01" max={selectedContract?.remaining} step="0.01" className="input mt-1" value={amount} onChange={e => { setAmount(e.target.value); request.current = null }} /></label><label className="block text-sm font-semibold">{f("Payment date")}<input required disabled={busy} type="date" className="input mt-1" value={date} onChange={e => { setDate(e.target.value); request.current = null }} /></label>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}<div className="flex gap-3"><button disabled={busy || !selectedContract || selectedContract.remaining <= 0} className="primary-button">{f(busy ? 'Saving…' : 'Save payment')}</button><button type="button" disabled={busy} className="secondary-button" onClick={() => setSelected(null)}>{f("Cancel")}</button></div></form></div>}
  </section>
}
