import ContractSummary from './ContractSummary'
import DashboardFinanceCards from './DashboardFinanceCards'
import { useEffect, useState } from 'react'
import { Building2, Cpu, GitBranch, PackageCheck, Radio, Store, UsersRound, Wallet } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function DashboardOverview({ t, onOpenContracts }) {
  const [counts, setCounts] = useState({ customers: 0, companies: 0, vendors: 0, purchases: 0, amount: 0, branches: 0, devices: 0, sims: 0 })
  const [recentPurchases, setRecentPurchases] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCounts = async () => {
      if (!supabase) { setLoading(false); return }
      const [customers, companies, vendors, purchases, amount, recent, branches, devices, sims] = await Promise.all([
        supabase.from('customers').select('*', { count: 'exact', head: true }),
        supabase.from('transportation_companies').select('*', { count: 'exact', head: true }),
        supabase.from('vendors').select('*', { count: 'exact', head: true }),
        supabase.from('vendor_purchases').select('*', { count: 'exact', head: true }),
        supabase.from('vendor_purchases').select('total_price'),
        supabase.from('vendor_purchases').select('product_name, quantity, total_price, purchased_at, vendors(vendor_name)').order('purchased_at', { ascending: false }).limit(5),
        supabase.from('branches').select('*', { count: 'exact', head: true }),
        supabase.from('branch_device_assignments').select('quantity'),
        supabase.from('branch_sim_assignments').select('quantity'),
      ])
      setCounts({ customers: customers.count || 0, companies: companies.count || 0, vendors: vendors.count || 0, purchases: purchases.count || 0, amount: (amount.data || []).reduce((sum, item) => sum + Number(item.total_price || 0), 0), branches: branches.count || 0, devices: (devices.data || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0), sims: (sims.data || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0) })
      if (!recent.error) setRecentPurchases(recent.data || [])
      setLoading(false)
    }
    loadCounts()
  }, [])

  const cards = [
    { label: t.totalCustomers, value: counts.customers, icon: UsersRound, tone: 'orange' },
    { label: t.totalCompanies || 'Transportation companies', value: counts.companies, icon: Building2, tone: 'navy' },
    { label: t.totalVendors, value: counts.vendors, icon: Store, tone: 'orange' },
    { label: t.recentPurchases, value: counts.purchases, icon: PackageCheck, tone: 'navy' },
    { label: t.purchaseAmount, value: counts.amount.toLocaleString(undefined, { maximumFractionDigits: 2 }), icon: Wallet, tone: 'orange' },
    { label: t.totalBranches || 'Total branches', value: counts.branches, icon: GitBranch, tone: 'navy' },
    { label: t.assignedDevices || 'Assigned devices', value: counts.devices, icon: Cpu, tone: 'orange' },
    { label: t.assignedSims || 'Assigned SIM cards', value: counts.sims, icon: Radio, tone: 'navy' },
  ]

  return <section><div className="mb-8"><p className="text-sm font-semibold text-brand-orange">{t.overview}</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-brand-navy">{t.dashboard}</h1><p className="mt-2 text-brand-slate">{t.businessOverview || 'A clear view of your business at a glance.'}</p></div><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">{cards.map(({ label, value, icon: Icon, tone }) => <article key={label} className="rounded-xl bg-white p-4 shadow-card"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-brand-slate">{label}</p><p className="mt-2 text-3xl font-bold tracking-tight text-brand-navy">{loading ? '—' : value}</p></div><div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone === 'orange' ? 'bg-orange-50 text-brand-orange' : 'bg-slate-100 text-brand-navy'}`}><Icon size={20} /></div></div></article>)}</div><DashboardFinanceCards t={t} /><ContractSummary t={t} onOpenContracts={onOpenContracts} /><section className="mt-7 overflow-hidden rounded-2xl bg-white shadow-card"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-bold text-brand-navy">{t.recentPurchases}</h2><p className="mt-1 text-sm text-brand-slate">{t.latestPurchaseText || 'Your five latest vendor purchases'}</p></div><PackageCheck className="text-brand-orange" size={22} /></div>{recentPurchases.length ? <div className="divide-y divide-slate-100">{recentPurchases.map((purchase, index) => <div className="flex items-center justify-between gap-4 p-5" key={`${purchase.product_name}-${purchase.purchased_at}-${index}`}><div className="flex min-w-0 items-center gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-brand-orange"><PackageCheck size={18} /></div><div><p className="font-semibold text-brand-navy">{purchase.product_name}</p><p className="mt-0.5 text-sm text-brand-slate">{purchase.vendors?.vendor_name || '—'} · {purchase.quantity} {t.quantity.toLowerCase()}</p></div></div><div className="text-right"><p className="font-bold text-brand-navy">{Number(purchase.total_price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p><p className="mt-0.5 text-xs text-brand-slate">{new Date(purchase.purchased_at).toLocaleDateString()}</p></div></div>)}</div> : <div className="p-12 text-center text-sm text-brand-slate">{t.noRecentPurchases || 'No purchases have been recorded yet.'}</div>}</section></section>
}
