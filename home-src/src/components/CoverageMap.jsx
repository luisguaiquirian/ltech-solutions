import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function CoverageMap({ activeLabel, radiusLabel }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const map = L.map(ref.current, { scrollWheelZoom: false }).setView([41.149, -8.61], 10)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)
    L.circle([41.149, -8.61], {
      color: '#0C43EF',
      fillColor: '#0C43EF',
      fillOpacity: 0.15,
      radius: 15000,
    }).addTo(map)
    L.circleMarker([41.149, -8.61], {
      color: '#ffffff',
      weight: 2,
      fillColor: '#0C43EF',
      fillOpacity: 1,
      radius: 8,
    })
      .addTo(map)
      .bindPopup(`LTech Solutions<br>Porto - Gaia<br>${radiusLabel}`)
    return () => map.remove()
  }, [radiusLabel])

  return (
    <div className="relative">
      <div ref={ref} className="h-[380px] w-full rounded-2xl border border-white/10 z-0" />
      <span className="absolute left-4 top-4 z-[500] rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
        {activeLabel} • {radiusLabel}
      </span>
    </div>
  )
}
