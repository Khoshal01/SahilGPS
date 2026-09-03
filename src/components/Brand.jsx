import { Navigation } from 'lucide-react'

export default function Brand({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-orange shadow-lg shadow-orange-500/20">
        <Navigation size={21} className="fill-white text-white" />
      </div>
      <div>
        <p className={`text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>RouteCore</p>
        <p className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? 'text-slate-400' : 'text-brand-slate'}`}>GPS Management</p>
      </div>
    </div>
  )
}
