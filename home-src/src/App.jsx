import { useEffect, useMemo, useState } from 'react'
import content from './data/content.json'
import {
  SERVICE_LINKS,
  NEW_SERVICE_LINKS,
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

const LANGS = ['pt', 'en', 'es']
const SERVICE_KEYS = ['reparacao', 'formatacao', 'limpeza', 'redes', 'web', 'automatizacao', 'empresas']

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
  const [cookieChoice, setCookieChoice] = useState(() => {
    try { return localStorage.getItem('ltech-cookie') } catch (e) { return null }
  })
  const [policyOpen, setPolicyOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [formState, setFormState] = useState('idle')

  const t = content.ui[lang]
  const x = EXTRA[lang]
  const services = content.services[lang]
  const detail = services[selected]

  useEffect(() => {
    if (!document.querySelector('script[src*="recaptcha/api.js"]')) {
      const script = document.createElement('script')
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_KEY}`
      script.async = true
      document.head.appendChild(script)
    }
  }, [])

  useEffect(() => {
    try { localStorage.setItem('ltech-lang', lang) } catch (e) { /* noop */ }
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

  function chooseCookie(value) {
    try { localStorage.setItem('ltech-cookie', value) } catch (e) { /* noop */ }
    setCookieChoice(value)
    setPolicyOpen(false)
  }

  const inputCls = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-brand focus:outline-none'

  return (
    <div className="min-h-screen bg-ink font-sans text-gray-100">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <img src="/img/logo_horizontal.webp" alt="LTech Solutions" className="h-9 w-auto" />
          </a>
          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-xs font-bold tracking-wider text-gray-300 transition hover:text-brandlight">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="flex overflow-hidden rounded-full border border-white/15 text-xs font-bold">
              {LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1.5 uppercase ${lang === l ? 'bg-brand text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="hidden rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brandlight sm:block">
              {t.nav.cta}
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
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-ink transition hover:brightness-110">WhatsApp +351 936 177 018</a>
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
              <CoverageMap activeLabel={t.coberturaActive} radiusLabel={t.coberturaRadius} />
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
              <a href={`${WHATSAPP}?text=${encodeURIComponent(plan.name)}`} target="_blank" rel="noreferrer" className="mt-7 block rounded-full bg-brand px-6 py-3 text-center font-bold text-white transition hover:bg-brandlight">
                {plan.cta}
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
              <p><a href={WHATSAPP} target="_blank" rel="noreferrer" className="font-bold text-brandlight hover:underline">WhatsApp +351 936 177 018</a></p>
              <p><a href={`mailto:${EMAIL}`} className="font-bold text-brandlight hover:underline">{EMAIL}</a></p>
              <p>{ZONES[lang].map((z) => z.name).join(' • ')}</p>
              <p>{x.horario}</p>
              <p>{x.pagamento}</p>
              <p className="inline-block rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">{x.diagnosis}</p>
              <div className="flex gap-3 pt-2">
                <a href="https://www.instagram.com/ltech.solutions.pt" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight">Instagram</a>
                <a href="https://www.facebook.com/profile.php?id=61592726469149" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight">Facebook</a>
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
            <p className="mt-4 text-xs text-gray-500">{t.form.consent}</p>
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
            <p className="mt-3 text-sm text-gray-400">LTECH SOLUTIONS - NIF 324102569 - Luis Vásquez</p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.instagram.com/ltech.solutions.pt" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight">Instagram</a>
              <a href="https://www.facebook.com/profile.php?id=61592726469149" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-brandlight">Facebook</a>
            </div>
          </div>
          <nav className="lg:col-span-2">
            <h3 className="font-display font-bold text-white">{x.footerServices}</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {['reparacao', 'redes', 'web', 'automatizacao'].map((key) => (
                <li key={key}><a href={SERVICE_LINKS[lang][key]} className="text-gray-400 transition hover:text-brandlight">{services[key].title}</a></li>
              ))}
              <li><a href="#precos" className="text-gray-400 transition hover:text-brandlight">{services.empresas.title}</a></li>
              {NEW_SERVICE_LINKS[lang].map((service) => (
                <li key={service.href}><a href={service.href} className="text-gray-400 transition hover:text-brandlight">{service.name}</a></li>
              ))}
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
              <li><a href={WHATSAPP} target="_blank" rel="noreferrer" className="transition hover:text-brandlight">+351 936 177 018</a></li>
              <li><a href={`mailto:${EMAIL}`} className="transition hover:text-brandlight">{EMAIL}</a></li>
              <li>{x.horario}</li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} LTech Solutions • NIF 324102569 • Porto / Gaia
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] font-display text-xl font-extrabold text-ink shadow-lg transition hover:scale-105">
        W
      </a>

      {toast.show && (
        <div id="service-toast" className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-brand px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-2xl">
          ✓ {toast.name} selecionado
        </div>
      )}

      {/* Cookies */}
      {!cookieChoice && (
        <div className="fixed bottom-5 left-5 right-5 z-[60] mx-auto max-w-2xl rounded-2xl border border-white/15 bg-panel p-5 shadow-2xl sm:right-auto">
          <p className="text-sm text-gray-300">
            {t.cookie.bannerPrefix}
            <button onClick={() => setPolicyOpen(true)} className="font-bold text-brandlight underline">{t.cookie.bannerLink}</button>
            {t.cookie.bannerSuffix}
          </p>
          <div className="mt-4 flex gap-3">
            <button onClick={() => chooseCookie('accepted')} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brandlight">{t.cookie.accept}</button>
            <button onClick={() => chooseCookie('rejected')} className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition hover:border-brandlight">{t.cookie.reject}</button>
          </div>
        </div>
      )}

      {policyOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-panel p-7">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-extrabold text-white">{t.cookie.ck_title}</h2>
              <button onClick={() => setPolicyOpen(false)} className="text-2xl leading-none text-gray-400 hover:text-white" aria-label={t.cookie.ck_close}>×</button>
            </div>
            <div className="mt-5 space-y-5">
              {content.cookiePolicy[lang].map((item) => (
                <div key={item.h}>
                  <h3 className="font-display font-bold text-white">{item.h}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{item.p}</p>
                </div>
              ))}
            </div>
            <button onClick={() => chooseCookie('accepted')} className="mt-7 rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brandlight">{t.cookie.ck_acceptAll}</button>
          </div>
        </div>
      )}
    </div>
  )
}
