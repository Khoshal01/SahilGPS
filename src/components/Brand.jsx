export default function Brand({ light = false }) {
  return (
    <div className="w-full max-w-sm">
      <img src={`${import.meta.env.BASE_URL}afghan-panah-logo.png`} alt="Afghan Panah GPS" width="2172" height="724" className={`block h-auto w-full object-contain ${light ? 'brightness-0 invert' : ''}`} />
    </div>
  )
}
