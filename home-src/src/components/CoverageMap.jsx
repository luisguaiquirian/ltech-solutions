import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const TEXT = {
  pt: { blocked: 'O mapa OpenStreetMap é conteúdo externo opcional e só carrega com o seu consentimento.', load: 'Carregar mapa' },
  en: { blocked: 'The OpenStreetMap map is optional external content and only loads with your consent.', load: 'Load map' },
  es: { blocked: 'El mapa OpenStreetMap es contenido externo opcional y solo carga con tu consentimiento.', load: 'Cargar mapa' },
}

export default function CoverageMap({ activeLabel, radiusLabel, lang = 'pt' }) {
  const ref = useRef(null)
  const [allowed, setAllowed] = useState(() => !!(window.LTechConsent && window.LTechConsent.hasExternal()))
  const t = TEXT[lang] || TEXT.pt

  useEffect(() => {
    const onChange = (e) => setAllowed(!!(e.detail && e.detail.external))
    window.addEventListener('ltech-consent-change', onChange)
    return () => window.removeEventListener('ltech-consent-change', onChange)
  }, [])

  useEffect(() => {
    if (!allowed || !ref.current) return
    const map = L.map(ref.current, { scrollWheelZoom: false }).setView([41.149, -8.61], 10)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)
    L.circle([41.149, -8.61], { color: '#0C43EF', fillColor: '#0C43EF', fillOpacity: 0.15, radius: 15000 }).addTo(map)
    L.circleMarker([41.149, -8.61], { color: '#ffffff', weight: 2, fillColor: '#0C43EF', fillOpacity: 1, radius: 8 })
      .addTo(map)
      .bindPopup(`LTech Solutions<br>Porto - Gaia<br>${radiusLabel}`)
    return () => map.remove()
  }, [allowed, radiusLabel])

  if (!allowed) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-panel px-6 text-center">
        <p className="max-w-md text-sm text-gray-300">{t.blocked}</p>
        <button type="button" onClick={() => window.LTechConsent && window.LTechConsent.grantExternal()} className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brandlight">{t.load}</button>
      </div>
    )
  }
  return (
    <div className="relative">
      <div ref={ref} className="h-[380px] w-full rounded-2xl border border-white/10 z-0" />
      <span className="absolute left-4 top-4 z-[500] rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
        {activeLabel} • {radiusLabel}
      </span>
    </div>
  )
}
