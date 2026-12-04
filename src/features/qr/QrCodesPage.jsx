import { useState } from 'react'
import QRCode from 'qrcode'
import { Download, Printer, QrCode } from 'lucide-react'
import { generateQrNumbers, publicQrUrl } from '../../lib/qrCodes'

export default function QrCodesPage() {
  const [codes, setCodes] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function generate() {
    setBusy(true)
    setError('')
    try {
      const numbers = generateQrNumbers(codes.map(code => code.number))
      const batch = await Promise.all(numbers.map(async number => {
        const url = publicQrUrl(window.location.origin, number)
        const image = await QRCode.toDataURL(url, { width: 600, margin: 4, errorCorrectionLevel: 'M' })
        return { number, url, image }
      }))
      setCodes(previous => [...batch, ...previous])
    } catch {
      setError('Unable to generate QR codes. Please try again.')
    } finally { setBusy(false) }
  }

  return <section dir="ltr" className="qr-generator">
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div><h1 className="text-2xl font-bold">QR codes</h1><p className="mt-2 text-sm text-brand-slate">Generate five codes at a time. Each opens a public page showing its eight-digit number.</p></div>
      <div className="flex flex-wrap gap-3"><button type="button" className="primary-button min-h-11 disabled:opacity-60" disabled={busy} onClick={generate}><QrCode size={18} aria-hidden="true" />{busy ? 'Generating…' : 'Generate 5 QR codes'}</button>{codes.length > 0 && <button type="button" className="secondary-button inline-flex min-h-11 items-center gap-2" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />Print codes</button>}</div>
    </div>
    <p className="mb-6 rounded-xl border bg-white p-4 text-sm text-brand-slate">Links use this website’s address. Generate your final codes on your production Vercel website. Download or print them before leaving this page.</p>
    {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}
    <p role="status" className="sr-only">{codes.length ? `${codes.length} QR codes ready.` : ''}</p>
    {!codes.length ? <div className="rounded-2xl border border-dashed bg-white px-6 py-16 text-center"><QrCode size={40} className="mx-auto mb-4 text-brand-orange" aria-hidden="true" /><h2 className="text-lg font-bold">Create your first batch</h2><p className="mt-2 text-sm text-brand-slate">Five QR codes, each with its own eight-digit number.</p></div> : <div className="qr-print-host grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{codes.map(code => <article key={code.number} className="qr-card min-w-0 rounded-xl border bg-white p-5 text-center">
      <img src={code.image} width="240" height="240" alt={`QR code for ${code.number}`} className="mx-auto h-auto w-full max-w-60" />
      <h2 className="mt-2 font-mono text-2xl font-bold tracking-widest">{code.number}</h2>
      <a href={code.url} target="_blank" rel="noreferrer" className="mt-3 block break-all text-xs text-brand-slate underline underline-offset-4">{code.url}</a>
      <a href={code.image} download={`qr-${code.number}.png`} className="qr-download secondary-button mt-5 inline-flex min-h-11 items-center gap-2"><Download size={16} aria-hidden="true" />Download PNG</a>
    </article>)}</div>}
  </section>
}
