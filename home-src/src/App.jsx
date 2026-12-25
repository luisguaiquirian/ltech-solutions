import { useEffect, useMemo, useRef, useState } from 'react'
import content from './data/content.json'
import {
  SERVICE_LINKS,
  ZONES,
  ARTICLES,
  EXTRA,
  WHATSAPP,
  EMAIL,
  MANUAL_PDF,
  MANUAL_COVER,
  FORMSPREE,
  RECAPTCHA_KEY,
} from './data/links.js'
import CoverageMap from './components/CoverageMap.jsx'

// Iconos oficiales (paths de marca) en SVG inline
function WhatsAppIcon({ size = 18, color = 'currentColor', style }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.09.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.44h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>)
}
function InstagramIcon({ size = 18, color = 'currentColor', style }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} aria-hidden="true" focusable="false"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" /></svg>)
}
function FacebookIcon({ size = 18, color = 'currentColor', style }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} aria-hidden="true" focusable="false"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>)
}

function TikTokIcon({ size = 18, color = 'currentColor', style }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style} aria-hidden="true" focusable="false"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>)
}


// Navidad 2026: nieve + gorro en el logo hasta el 15 ene 2027 (luego vuelve la web original sola)
const NAVIDAD_HASTA = Date.UTC(2027, 0, 15, 0, 0, 0) // 15 ene 2027 00:00 Lisboa (invierno = UTC)
const esNavidad = () => Date.now() < NAVIDAD_HASTA
const NIEVE_LABEL = {
  pt: { on: 'Desativar neve', off: 'Ativar neve' },
  en: { on: 'Turn off snow', off: 'Turn on snow' },
  es: { on: 'Desactivar nieve', off: 'Activar nieve' },
}
function GorroNavidad() {
  return (
    <svg className="ltech-gorro" viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <path d="M10 38 C14 18 28 6 44 4 C52 3 58 8 57 14 C56 20 50 22 46 20 C40 17 34 22 32 30 L30 38 Z" fill="#d92323" />
      <rect x="6" y="36" width="34" height="9" rx="4.5" fill="#ffffff" />
      <circle cx="57" cy="15" r="7" fill="#ffffff" />
    </svg>
  )
}
function NieveCanvas({ activa }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!activa) return undefined
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let raf = 0
    let copos = []
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const n = Math.min(140, Math.floor(window.innerWidth / 10))
      copos = Array.from({ length: n }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.4,
        v: 0.4 + Math.random() * 1.1,
        d: Math.random() * Math.PI * 2,
      }))
    }
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      for (const c of copos) {
        c.y += c.v
        c.d += 0.01
        c.x += Math.sin(c.d) * 0.6
        if (c.y > canvas.height + 4) { c.y = -4; c.x = Math.random() * canvas.width }
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    resize()
    tick()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [activa])
  if (!activa) return null
  return <canvas ref={ref} className="ltech-nieve" aria-hidden="true" />
}

const LANGS = ['pt', 'en', 'es']
const SERVICE_KEYS = [
  'reparacao', 'formatacao', 'limpeza', 'redes', 'web', 'automatizacao', 'empresas',
  'ssdram', 'virus', 'dados', 'migracao', 'emailnuvem', 'impressoras', 'remoto',
  'cameras', 'pos', 'workspace', 'presenca', 'automacoesneg',
]

function initialLang() {
  try {
    const saved = localStorage.getItem('ltech-lang')
    if (LANGS.includes(saved)) return saved
  } catch (e) { /* sin storage */ }
  return 'pt'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [selected, setSelected] = useState('limpeza')
  const [formService, setFormService] = useState('')
  const [toast, setToast] = useState({ show: false, name: '' })
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [formState, setFormState] = useState('idle')
  const [nieve, setNieve] = useState(() => {
    if (!esNavidad()) return false
    try {
      const saved = localStorage.getItem('ltech-nieve')
      if (saved === 'off') return false
      if (saved === 'on') return true
    } catch (e) { /* sin storage */ }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const toggleNieve = () => {
    setNieve((v) => {
      try { localStorage.setItem('ltech-nieve', v ? 'off' : 'on') } catch (e) { /* noop */ }
      return !v
    })
  }

  const t = content.ui[lang]
  const x = EXTRA[lang]
  const services = content.services[lang]
  const detail = services[selected]

  // reCAPTCHA só é carregado ao enviar o formulário (ver handleSubmit):
  // nenhum recurso de terceiros é pedido ao abrir a página.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content.meta[lang].title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', content.meta[lang].desc)
  }, [lang])

  const navItems = useMemo(() => [
    { label: t.nav.servicos, href: '#servicos' },
    { label: x.zonas, href: '#zonas' },
    { label: t.nav.precos, href: '#precos' },
    { label: t.nav.cobertura, href: '#cobertura' },
    { label: t.nav.recursos, href: '#recursos' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.contacto, href: '#contacto' },
  ], [t, x])


  // Flujo exacto de la home actual:
  // tarjeta o selector de detalle -> selecciona y baja al detalle;
  // boton "Quero este servico" -> preselecciona en el formulario,
  // aviso de confirmacion y scroll suave al formulario con resaltado.
  function selectService(key) {
    setSelected(key)
    setTimeout(() => {
      document.getElementById('servico-detalhe')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  function wantService() {
    setFormService(selected)
    setToast({ show: true, name: detail.title })
    setTimeout(() => setToast({ show: false, name: '' }), 3000)
    setTimeout(() => {
      const el = document.getElementById('formulario')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        el.classList.add('ring-2', 'ring-[#0C43EF]')
        setTimeout(() => el.classList.remove('ring-2', 'ring-[#0C43EF]'), 2000)
      }
    }, 100)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormState('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      if (!window.grecaptcha) {
        await new Promise((resolve) => {
          const script = document.createElement('script')
          script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_KEY}`
          script.async = true
          script.onload = resolve
          script.onerror = resolve
          document.head.appendChild(script)
        })
      }
      if (window.grecaptcha) {
        const token = await new Promise((resolve) => {
          window.grecaptcha.ready(() =>
            window.grecaptcha.execute(RECAPTCHA_KEY, { action: 'contact' }).then(resolve).catch(() => resolve('')),
          )
        })
        if (token) data.set('g-recaptcha-response', token)
        const hidden = document.getElementById('recaptcha-token')
        if (hidden) hidden.value = token
      }
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('formspree')
      setFormState('success')
      form.reset()
      setFormService('')
      setTimeout(() => setFormState('idle'), 8000)
    } catch (err) {
      setFormState('error')
    }
  }

  const inputCls = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-brand focus:outline-none'

  return (
    <div className="min-h-screen bg-ink font-sans text-gray-100">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="relative flex items-center gap-3">
            <img src="/img/logo_horizontal.webp" alt="LTech Solutions" className="h-9 w-auto" />
            {esNavidad() && <GorroNavidad />}
          </a>
          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-xs font-bold tracking-wider text-gray-300 transition hover:text-brandlight">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {esNavidad() && (
              <button
                type="button"
                onClick={toggleNieve}
                aria-pressed={nieve}
                aria-label={nieve ? NIEVE_LABEL[lang].on : NIEVE_LABEL[lang].off}
                title={nieve ? NIEVE_LABEL[lang].on : NIEVE_LABEL[lang].off}
                className={`inline-flex items-center justify-center rounded-full border px-2.5 py-1.5 text-xs font-bold transition ${nieve ? 'border-white/40 bg-white/15 text-white' : 'border-white/15 text-gray-400 hover:text-white'}`}
              >
                <span aria-hidden="true">❄</span>
              </button>
            )}
            <div className="flex overflow-hidden rounded-full border border-white/15 text-xs font-bold">
              {LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => { setLang(l); try { localStorage.setItem('ltech-lang', l) } catch (e) { /* noop */ } }}
                  className={`px-2.5 py-1.5 uppercase ${lang === l ? 'bg-brand text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hidden items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brandlight sm:inline-flex">
              <WhatsAppIcon size={16} />{t.nav.cta}
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl text-white lg:hidden" aria-label="Menu">☰</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-ink px-6 py-4 lg:hidden">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-sm font-bold tracking-wider text-gray-200">
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {esNavidad() && <NieveCanvas activa={nieve} />}

      {/* Hero */}
      <section id="top" className="relative flex items-center overflow-hidden pt-16">
        <video autoPlay muted loop playsInline preload="auto" poster="/img/hero-poster.webp" className="absolute inset-0 h-full w-full object-cover opacity-50">
          <source src="/img/video/LTech-Solutions-Hero-Realista.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:py-16">
          <span className="inline-block rounded-full border border-brand/60 bg-brand/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brandlight">
            {t.hero.badge}
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            {t.hero.title1} <span className="text-brandlight">{t.hero.title2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">{t.hero.subtitle}</p>
          <p className="mt-4 inline-block rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">{x.diagnosis}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contacto" className="rounded-full bg-brand px-7 py-3.5 font-bold text-white transition hover:bg-brandlight">{t.hero.cta1}</a>
            <a href="#servicos" className="rounded-full border border-white/25 px-7 py-3.5 font-bold text-white transition hover:border-brandlight">{t.hero.cta2}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-ink transition hover:brightness-110"><WhatsAppIcon size={20} color="#fff" />WhatsApp +351 936 177 018</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-4 py-1.5 font-semibold">{t.hero.pill1}</span>
            <span className="rounded-full bg-white/10 px-4 py-1.5 font-semibold">{t.hero.pill2}</span>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-gray-400">{t.hero.atendimento}</p>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.servicesTitle}</h2>
        <p className="mt-3 max-w-3xl text-gray-400">{t.servicesSub}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICE_KEYS.map((key) => {
            const s = services[key]
            return (
              <article key={key} className={`overflow-hidden rounded-2xl border bg-panel transition ${selected === key ? 'border-brand shadow-[0_0_0_1px_#0C43EF]' : 'border-white/10 hover:border-brand/60'}`}>
                <button onClick={() => selectService(key)} className="block w-full text-left">
                  <span className="relative block">
                    <img src={s.img} alt={s.alt} className="h-36 w-full object-cover" loading="lazy" />
                    <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-white">{s.badge}</span>
                  </span>
                  <span className="block p-5">
                    <span className="font-display text-lg font-bold text-white">{s.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-gray-400">{s.desc}</span>
                    <span className="mt-4 block font-display text-xl font-extrabold text-brandlight">{s.price}</span>
                    {key === 'web' && <span className="mt-1 block text-sm font-semibold text-gray-300">{x.lojas}</span>}
                  </span>
                </button>
                <div className="px-5 pb-5">
                  <a href={SERVICE_LINKS[lang][key]} className="text-sm font-bold text-brandlight hover:underline">{x.seePage} →</a>
                </div>
              </article>
            )
          })}
        </div>

        {/* Detalhe do serviço selecionado */}
        <div id="servico-detalhe" className="mt-8 grid scroll-mt-24 gap-8 rounded-2xl border border-white/10 bg-panel p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{t.selectLabel}</label>
            <select id="detail-selector" value={selected} onChange={(e) => selectService(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-white focus:border-brand focus:outline-none">
              {SERVICE_KEYS.map((key) => (
                <option key={key} value={key}>{services[key].title}</option>
              ))}
            </select>
            <h3 className="mt-6 font-display text-2xl font-extrabold text-white">{detail.title}</h3>
            <p className="mt-3 leading-relaxed text-gray-400">{detail.desc}</p>
            <ul className="mt-5 space-y-2">
              {detail.list.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-gray-300"><span className="text-brandlight">✓</span>{item}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="font-display text-2xl font-extrabold text-brandlight">{detail.price}</span>
              <button id="btn-quero-detalhe" type="button" onClick={wantService} className="rounded-full bg-white px-7 py-3.5 text-sm font-bold tracking-wide text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] transition hover:bg-white/90">{lang === 'pt' ? 'Quero este serviço' : lang === 'en' ? 'I want this service' : 'Quiero este servicio'}</button>
              <a href={SERVICE_LINKS[lang][selected]} className="font-bold text-brandlight hover:underline">{x.seePage} →</a>
            </div>
          </div>
          <img src={detail.img} alt={detail.alt} className="h-full max-h-[420px] w-full rounded-2xl object-cover" loading="lazy" />
        </div>
      </section>

      {/* Cobertura + Zonas */}
      <section id="cobertura" className="border-y border-white/10 bg-panel2">
        <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.coberturaTitle}</h2>
          <p className="mt-3 max-w-3xl text-gray-400">{t.coberturaDesc}</p>
          <div className="mt-10 grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <CoverageMap activeLabel={t.coberturaActive} radiusLabel={t.coberturaRadius} lang={lang} />
            </div>
            <div id="zonas" className="scroll-mt-24 lg:col-span-2">
              <h3 className="font-display text-xl font-bold text-white">{x.zonasTitle}</h3>
              <div className="mt-4 grid gap-3">
                {ZONES[lang].map((zone) => (
                  <a key={zone.href} href={zone.href} className="flex items-center justify-between rounded-xl border border-white/10 bg-panel px-5 py-4 font-semibold text-white transition hover:border-brand">
                    {zone.name}
                    <span className="text-brandlight">→</span>
                  </a>
                ))}
              </div>
              <p className="mt-4 text-sm text-gray-400">{x.horario} • {x.pagamento}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Preços / Planos */}
      <section id="precos" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.pricingTitle}</h2>
        <p className="mt-3 max-w-3xl text-gray-400">{t.pricingSub}</p>
        <p className="mt-4 inline-block rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">{x.diagnosis}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {content.plans[lang].map((plan) => (
            <article key={plan.name} className={`relative rounded-2xl border bg-panel p-7 ${plan.badge ? 'border-brand shadow-[0_0_40px_rgba(12,67,239,0.25)]' : 'border-white/10'}`}>
              {plan.badge && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-[10px] font-extrabold tracking-widest text-white">{plan.badge}</span>
              )}
              <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-3 font-display text-4xl font-extrabold text-brandlight">{plan.price}</p>
              <ul className="mt-6 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-gray-300"><span className="text-brandlight">✓</span>{f}</li>
                ))}
              </ul>
              <a href={`${WHATSAPP}?text=${encodeURIComponent(plan.name)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="mt-7 flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-center font-bold text-white transition hover:bg-brandlight">
                <WhatsAppIcon size={18} />{plan.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="border-y border-white/10 bg-panel2">
        <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
          <span className="inline-block rounded-full border border-brand/60 bg-brand/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brandlight">{t.recursos.badge}</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">{t.recursos.title}</h2>
          <p className="mt-3 max-w-3xl text-gray-400">{t.recursos.sub}</p>

          <div className="mt-10 grid gap-8 rounded-2xl border border-white/10 bg-panel p-6 sm:p-8 lg:grid-cols-3">
            <img src={MANUAL_COVER} alt={t.recursos.featuredTitle} className="max-h-[420px] w-full rounded-2xl object-cover" loading="lazy" />
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-extrabold tracking-widest text-white">{t.recursos.featuredBadge}</span>
                <span className="rounded-full bg-[#25D366] px-3 py-1 text-[10px] font-extrabold tracking-widest text-ink">{t.recursos.freePill}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{t.recursos.featuredTitle}</h3>
              <p className="mt-2 text-sm font-semibold text-brandlight">{t.recursos.author}</p>
              <p className="mt-1 text-sm text-gray-500">{t.recursos.specs}</p>
              <p className="mt-4 leading-relaxed text-gray-400">{t.recursos.desc}</p>
              <ul className="mt-5 space-y-2">
                {t.recursos.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-gray-300"><span className="text-brandlight">✓</span>{p}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-4">
                <a href={MANUAL_PDF} download className="rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brandlight">{t.recursos.btnDownload}</a>
                <a href={MANUAL_PDF} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-bold text-white transition hover:border-brandlight">{t.recursos.btnPreview}</a>
              </div>
            </div>
          </div>

          <h3 className="mt-12 font-display text-xl font-bold text-white">{x.articlesTitle}</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ARTICLES[lang].map((article) => (
              <a key={article.href} href={article.href} className="rounded-2xl border border-white/10 bg-panel p-6 transition hover:border-brand">
                <span className="font-display font-bold leading-snug text-white">{article.title}</span>
                <span className="mt-4 block font-bold text-brandlight">→</span>
              </a>
            ))}
          </div>

          <h3 className="mt-12 font-display text-xl font-bold text-white">{t.recursos.upcomingTitle}</h3>
          <p className="mt-2 text-gray-400">{t.recursos.upcomingSub}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {t.recursos.items.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-panel p-6">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-widest text-brandlight">{item.tag}</span>
                <h4 className="mt-4 font-display font-bold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.desc}</p>
                <span className="mt-4 inline-block rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-gray-300">{item.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.faqTitle}</h2>
        <div className="mt-10 space-y-3">
          {content.faq[lang].map((item, i) => (
            <div key={item.q} className="rounded-2xl border border-white/10 bg-panel">
              <button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display font-bold text-white">
                {item.q}
                <span className="text-brandlight">{faqOpen === i ? '−' : '+'}</span>
              </button>
              {faqOpen === i && <p className="px-6 pb-6 leading-relaxed text-gray-400">{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <div id="contacto" className="h-0" aria-hidden="true" />
      <section id="formulario" className="scroll-mt-20 border-t border-white/10 bg-panel2 transition">
        <div className="mx-auto grid max-w-7xl scroll-mt-20 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{t.contactoTitle}</h2>
            <div className="mt-8 space-y-4 text-gray-300">
              <p><a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex items-center gap-2 font-bold text-brandlight hover:underline"><WhatsAppIcon size={20} color="#25D366" />WhatsApp +351 936 177 018</a></p>
              <p><a href={`mailto:${EMAIL}`} className="font-bold text-brandlight hover:underline">{EMAIL}</a></p>
              <p>{ZONES[lang].map((z) => z.name).join(' • ')}</p>
              <p>{x.horario}</p>
              <p>{x.pagamento}</p>
              <p className="inline-block rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">{x.diagnosis}</p>
              <div className="flex gap-3 pt-2">
                <a href="https://www.instagram.com/ltech.solutions.pt" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><InstagramIcon size={18} />Instagram</a>
                <a href="https://www.facebook.com/profile.php?id=61592726469149" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><FacebookIcon size={18} />Facebook</a>
                <a href="https://www.tiktok.com/@ltech.solutions" target="_blank" rel="noreferrer" aria-label="TikTok" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><TikTokIcon size={18} />TikTok</a>
              </div>
            </div>
          </div>
          <form id="contact-form" onSubmit={handleSubmit} aria-label={t.form.label} className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
            <input type="hidden" name="_subject" value="Novo contacto LTech Solutions - Website" />
            <input type="hidden" name="_replyto" value="contacto@ltech-solutions.pt" />
            <input type="hidden" name="_language" value={lang} />
            <input type="hidden" name="g-recaptcha-response" id="recaptcha-token" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-gray-300">{t.form.nome}</span>
                <input name="nome" required placeholder={t.form.nomePh} className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-gray-300">{t.form.telefone}</span>
                <input name="telefone" type="tel" required placeholder={t.form.telefonePh} className={inputCls} />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold text-gray-300">{t.form.email}</span>
              <input name="email" type="email" required placeholder={t.form.emailPh} className={inputCls} />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold text-gray-300">{t.form.tipo}</span>
              <select id="service-select" name="service" value={formService} onChange={(e) => setFormService(e.target.value)} required className={`${inputCls} bg-panel`}>
                <option value="">{t.form.tipo}…</option>
                {SERVICE_KEYS.map((key) => (
                  <option key={key} value={key}>{services[key].title}</option>
                ))}
                <option value="outro">{t.form.outro}</option>
              </select>
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold text-gray-300">{t.form.msg}</span>
              <textarea name="mensagem" rows="4" required placeholder={t.form.msgPh} className={inputCls} />
            </label>
            <button type="submit" disabled={formState === 'sending'} className="mt-6 w-full rounded-full bg-brand px-6 py-3.5 font-bold text-white transition hover:bg-brandlight disabled:opacity-60">
              {t.form.btn}
            </button>
            {formState === 'success' && <p className="mt-4 text-sm font-semibold text-[#25D366]">{t.form.success}</p>}
            {formState === 'error' && <p className="mt-4 text-sm font-semibold text-red-400">{t.form.error}</p>}
            <p className="mt-4 text-xs text-gray-500">{t.form.consent} <a href={lang === 'en' ? '/en/privacy-policy/' : lang === 'es' ? '/es/politica-privacidad/' : '/politica-privacidade/'} className="underline">{lang === 'en' ? 'Privacy policy' : lang === 'es' ? 'Política de privacidad' : 'Política de privacidade'}</a></p>
            <p className="mt-1 text-xs text-gray-500">{t.form.formspree_note}</p>
            <p className="mt-1 text-xs text-gray-500">
              {t.form.recaptcha_note}{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline">Privacy</a>{' • '}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline">Terms</a>
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <img src="/img/logo_horizontal_con_slogan.webp" alt="LTech Solutions" className="h-12 w-auto" />
            <p className="mt-4 font-tech text-sm tracking-widest text-brandlight">TECNOLOGIA EM BOAS MÃOS</p>
            <p className="mt-3 text-sm text-gray-400">LTECH SOLUTIONS - NIF 324102569 - Luis Ramón Guaiquirian Vasquez</p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.instagram.com/ltech.solutions.pt" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><InstagramIcon size={18} />Instagram</a>
              <a href="https://www.facebook.com/profile.php?id=61592726469149" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><FacebookIcon size={18} />Facebook</a>
                <a href="https://www.tiktok.com/@ltech.solutions" target="_blank" rel="noreferrer" aria-label="TikTok" className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight"><TikTokIcon size={18} />TikTok</a>
            </div>
          </div>
          <nav className="lg:col-span-2">
            <h3 className="font-display font-bold text-white">{x.footerServices}</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {['reparacao', 'redes', 'web', 'automatizacao'].map((key) => (
                <li key={key}><a href={SERVICE_LINKS[lang][key]} className="text-gray-400 transition hover:text-brandlight">{services[key].title}</a></li>
              ))}
              <li><a href="#precos" className="text-gray-400 transition hover:text-brandlight">{services.empresas.title}</a></li>
            </ul>
          </nav>
          <nav>
            <h3 className="font-display font-bold text-white">{x.footerZones}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ZONES[lang].map((zone) => (
                <li key={zone.href}><a href={zone.href} className="text-gray-400 transition hover:text-brandlight">{zone.name}</a></li>
              ))}
            </ul>
          </nav>
          <nav>
            <h3 className="font-display font-bold text-white">{x.footerResources}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ARTICLES[lang].map((article) => (
                <li key={article.href}><a href={article.href} className="text-gray-400 transition hover:text-brandlight">{article.title}</a></li>
              ))}
            </ul>
            <h3 className="mt-8 font-display font-bold text-white">{x.footerContact}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-400">
              <li><a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex items-center gap-2 transition hover:text-brandlight"><WhatsAppIcon size={16} color="#25D366" />+351 936 177 018</a></li>
              <li><a href={`mailto:${EMAIL}`} className="transition hover:text-brandlight">{EMAIL}</a></li>
              <li>{x.horario}</li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
          <a href={lang === 'en' ? '/en/cookie-policy/' : lang === 'es' ? '/es/politica-cookies/' : '/politica-cookies/'} className="underline hover:text-brandlight">{t.cookie.bannerLink}</a>
          {' · '}
          <a href={lang === 'en' ? '/en/privacy-policy/' : lang === 'es' ? '/es/politica-privacidad/' : '/politica-privacidade/'} className="underline hover:text-brandlight">{lang === 'en' ? 'Privacy policy' : lang === 'es' ? 'Política de privacidad' : 'Política de privacidade'}</a>
          {' · '}
          <button type="button" data-cookie-settings className="underline hover:text-brandlight">{lang === 'en' ? 'Cookie settings' : lang === 'es' ? 'Configuración de cookies' : 'Definições de cookies'}</button>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} LTech Solutions • NIF 324102569 • Porto / Gaia
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition hover:scale-105">
        <WhatsAppIcon size={30} color="#fff" />
      </a>

      {toast.show && (
        <div id="service-toast" className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-brand px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-2xl">
          ✓ {toast.name} selecionado
        </div>
      )}

      {/* Banner/preferências de cookies: assets/cookie-consent.js */}
    </div>
  )
}
