import Brand from '../../components/Brand'
import { QR_NUMBER_PATTERN } from '../../lib/qrCodes'

export default function PublicScanPage() {
  const match = window.location.pathname.match(/^\/scan\/([1-9]\d{7})\/?$/)
  const number = match?.[1]
  const valid = QR_NUMBER_PATTERN.test(number || '')
  return <main className="grid min-h-screen place-items-center bg-brand-surface px-5 py-12" dir="ltr">
    <section className="w-full max-w-md rounded-2xl border bg-white p-6 text-center shadow-sm sm:p-10">
      <div className="mx-auto mb-10 max-w-64"><Brand /></div>
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-slate">QR code</p>
      <h1 className="mt-3 text-2xl font-bold">{valid ? 'Your QR number' : 'Invalid QR link'}</h1>
      {valid ? <><p className="my-8 font-mono text-4xl font-bold tracking-widest text-brand-navy sm:text-5xl">{number}</p><p className="text-sm text-brand-slate">Keep this number for reference.</p></> : <p className="mt-5 text-brand-slate">This link must contain a valid eight-digit number. Please scan the QR code again.</p>}
    </section>
  </main>
}
