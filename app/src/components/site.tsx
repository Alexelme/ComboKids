import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Box, ChevronLeft, ChevronRight, Factory, Globe2, Mail, MapPin, Menu, Phone, Ruler, Send, ShieldCheck, Sparkles, Workflow, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { categories, copy, getLocalized, media } from '../data/content'
import { routeFor } from '../lib/routes'
import type { InquiryFormData, Locale, Product, ProductCategory } from '../types'

gsap.registerPlugin(ScrollTrigger)

function localCopy(locale: Locale) {
  return copy[locale]
}

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const c = localCopy(locale)
  const links = [
    ['about', c.nav.about],
    ['facility', c.nav.facility],
    ['products', c.nav.products],
    ['faq', c.nav.faq],
  ] as const

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const switchLocale = () => {
    const suffix = location.pathname.replace(/^\/(en|zh)/, '') || '/'
    const next = locale === 'en' ? 'zh' : 'en'
    localStorage.setItem('combokids-locale', next)
    navigate(routeFor(next, suffix))
    setOpen(false)
  }

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`}>
      <div className="header-inner container">
        <Link className="brand" to={routeFor(locale)} onClick={() => setOpen(false)} aria-label="ComboKids home">
          <img className="brand-logo" src={media.logo} alt="ComboKids" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} end to={routeFor(locale)}>{c.nav.home}</NavLink>
          {links.map(([path, label]) => <NavLink key={path} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`} to={routeFor(locale, `/${path}`)}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <button className="language-toggle" type="button" onClick={switchLocale} aria-label={locale === 'en' ? 'Switch to Chinese' : 'Switch to English'}>
            <Globe2 size={15} /> {locale === 'en' ? 'EN' : '中'}
          </button>
          <button className="menu-toggle" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? c.ui.close : c.ui.menu} aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className="mobile-nav-panel">
        <div className="mobile-nav-eyebrow">COMBO / 2026</div>
        <NavLink end to={routeFor(locale)} onClick={() => setOpen(false)}>{c.nav.home}<ArrowUpRight size={20} /></NavLink>
        {links.map(([path, label]) => <NavLink key={path} to={routeFor(locale, `/${path}`)} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={20} /></NavLink>)}
      </div>
    </header>
  )
}

export function Footer({ locale }: { locale: Locale }) {
  const c = localCopy(locale)
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <div className="footer-giant"><span>COMBOKIDS</span><span><em>CARE IN MOTION</em></span></div>
          <p className="footer-intro">{c.home.quoteBody}</p>
        </div>
      </div>
      <div className="container footer-grid">
        <div className="footer-column footer-contact"><span className="footer-label">CONTACT</span><a href="mailto:combokids@163.com"><Mail size={15} /> combokids@163.com</a><a href="tel:+8676022220052"><Phone size={15} /> +86 0760 22220052</a></div>
        <div className="footer-column"><span className="footer-label">EXPLORE</span><Link to={routeFor(locale, '/products')}>{c.nav.products}</Link><Link to={routeFor(locale, '/facility')}>{c.nav.facility}</Link><Link to={routeFor(locale, '/about')}>{c.nav.about}</Link></div>
        <div className="footer-column"><span className="footer-label">VISIT</span><span>#6, Tong Xing East Road</span><span>Dong Sheng Town, Zhong Shan City</span><span>Guang Dong, China 528414</span></div>
        <div className="footer-column"><span className="footer-label">FOLLOW</span><span>WeChat · Skype · WhatsApp</span><span className="footer-note">COMBOKIDS / Copyright © 2026</span></div>
      </div>
    </footer>
  )
}

export function MotionSection({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  const section = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const title = section.current.querySelectorAll('.motion-title')
    const cards = section.current.querySelectorAll('.motion-card')
    title.forEach((element) => gsap.fromTo(element, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, ease: 'expo.out', scrollTrigger: { trigger: element, start: 'top 82%', once: true } }))
    if (cards.length) gsap.fromTo(cards, { y: 48, opacity: 0, rotate: 1.5 }, { y: 0, opacity: 1, rotate: 0, duration: 1, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: cards[0], start: 'top 84%', once: true } })
  }, { scope: section })
  return <section ref={section} id={id} className={`motion-section ${className}`}>{children}</section>
}

export function SectionHeading({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'is-light' : ''}`}><div className="section-heading-line"><span className="eyebrow">{eyebrow}</span><span className="heading-index">/ / /</span></div><h2 className="display-title motion-title">{title}</h2>{body && <p className="section-body">{body}</p>}</div>
}

export function ButtonLink({ to, children, variant = 'dark' }: { to: string; children: ReactNode; variant?: 'dark' | 'light' | 'outline' }) {
  return <Link className={`button button-${variant}`} to={to}>{children}<ArrowUpRight size={17} /></Link>
}

export function RevealImage({ src, alt, className = '', parallax = false }: { src: string; alt: string; className?: string; parallax?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    if (!wrap.current || !parallax || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const img = wrap.current.querySelector('img')
    if (img) gsap.to(img, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
  }, { scope: wrap })
  return <div ref={wrap} className={`image-frame reveal-image ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" /></div>
}

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const c = localCopy(locale)
  return <Link className="product-card motion-card" to={routeFor(locale, `/products/${product.slug}`)}>
    <div className="product-card-image"><img src={product.image} alt={getLocalized(product.name, locale)} loading="lazy" decoding="async" /><span className="product-card-index">{product.model}</span><span className="product-card-arrow"><ArrowUpRight size={19} /></span></div>
    <div className="product-card-meta"><div><span className="product-category">{product.category === 'Accessories' ? c.ui.catalogReference : product.category}</span><h3>{getLocalized(product.name, locale)}</h3></div><span className="product-card-link">{c.ui.viewDetails}</span></div>
  </Link>
}

export function PageIntro({ locale, eyebrow, title, body, image = media.catalogHero }: { locale: Locale; eyebrow: string; title: string; body: string; image?: string }) {
  const isAbout = image === media.about
  const isFacility = image === media.facilityHero
  const isProducts = image === media.catalogHero
  const isFaq = image === media.faqHero
  const introClass = `page-intro ${isAbout ? 'page-intro-about' : ''} ${isFacility ? 'page-intro-facility' : ''} ${isProducts ? 'page-intro-products' : ''} ${isFaq ? 'page-intro-faq' : ''}`
  const imageStyle = { backgroundImage: `linear-gradient(90deg, rgba(29,37,33,.76) 0%, rgba(29,37,33,.22) 58%, rgba(29,37,33,.1) 100%), url(${image})` }
  const titleLines: [string, string] = isAbout
    ? (locale === 'en' ? ['Manufacturer with', 'a human rhythm'] : ['以人为本的原则', '严谨可靠的制造'])
    : isFacility
      ? (locale === 'en' ? ['From material to', 'movement'] : ['从原材料开始', '把每一步做好'])
      : isProducts
        ? (locale === 'en' ? ['Thoughtful products', 'for growing lives'] : ['为宝宝成长设计', '守护成长中的每一天'])
        : isFaq
          ? (locale === 'en' ? ['Start with the', 'questions that matter'] : ['常见问题', '解答与说明'])
          : [title, '']
  return <section className={introClass} style={isProducts ? undefined : imageStyle}>
    {isProducts && <><div className="page-intro-products-backdrop" style={imageStyle} aria-hidden="true" /><div className="page-intro-products-media" style={imageStyle} aria-hidden="true" /></>}
    <div className="container page-intro-inner"><span className="eyebrow is-light">{eyebrow}</span><h1 className="page-title motion-title">{titleLines.map((line, index) => <span className="page-title-line" key={`${line}-${index}`}>{line}</span>)}</h1><p className="page-intro-copy">{body}</p><span className="page-scroll">{locale === 'en' ? 'SCROLL / DISCOVER' : '向下 / 了解更多'} <ArrowDown size={17} /></span></div>
  </section>
}

export function OpeningHero({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null)
  const [heroImageLoaded, setHeroImageLoaded] = useState(false)
  const c = localCopy(locale)
  useGSAP(() => {
    if (!root.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem('combokids-opening-seen') === '1'
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    if (!reduced && !seen) {
      tl.fromTo('.hero-media', { scale: 1.04 }, { scale: 1, duration: 1.45 }, 0.1)
      .fromTo('.hero-kicker', { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1 }, 0.7)
        .fromTo('.hero-actions, .hero-scroll', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 1.5)
      sessionStorage.setItem('combokids-opening-seen', '1')
    } else {
      tl.fromTo('.hero-media', { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.65 })
        .fromTo('.hero-kicker', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=.35')
        .fromTo('.hero-actions, .hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=.2')
    }
  }, { scope: root, dependencies: [locale] })
  return <section ref={root} className={`hero-section ${heroImageLoaded ? 'is-image-ready' : ''}`}>
    <div className={`hero-media ${heroImageLoaded ? 'is-loaded' : ''}`}><img src={media.hero} alt={locale === 'en' ? 'Warm editorial baby-care product scene' : '温暖的婴童产品生活场景'} fetchPriority="high" decoding="async" onLoad={() => setHeroImageLoaded(true)} /></div>
    <div className="hero-overlay" />
    <div className="container hero-inner">
      <div className="hero-copy"><span className="hero-kicker eyebrow is-light">{c.home.eyebrow}</span><h1 className={`hero-title hero-title-${locale}`}><span className="hero-line"><span className="hero-line-inner">{locale === 'en' ? 'Designed for' : '陪伴成长的'}</span></span><span className="hero-line hero-line-accent"><span className="hero-line-inner">{locale === 'en' ? 'life’s first journeys' : '每一段路'}</span></span></h1><p className="hero-intro">{c.home.intro}</p><div className="hero-actions"><ButtonLink to={routeFor(locale, '/products')} variant="light">{c.ui.explore}</ButtonLink></div></div>
      <div className="hero-bottom"><span>COMBO / ZHONGSHAN / CHINA</span><span className="hero-scroll"><ArrowDown size={16} /> {c.home.scroll}</span></div>
    </div>
  </section>
}

export function StatStrip({ locale }: { locale: Locale }) {
  const stats: [string, string, ReactNode][] = locale === 'en' ? [['10,000', 'sqm of production space', <Ruler key="land" size={25} strokeWidth={1.6} />], ['01', 'connected process', <Workflow key="workflow" size={25} strokeWidth={1.6} />], ['04', 'core product families', <Box key="families" size={25} strokeWidth={1.6} />]] : [['10,000', '平方米生产空间', <Ruler key="land" size={25} strokeWidth={1.6} />], ['01', '条完整流程', <Workflow key="workflow" size={25} strokeWidth={1.6} />], ['04', '个核心产品系列', <Box key="families" size={25} strokeWidth={1.6} />]]
  return <div className="stat-strip">{stats.map(([value, label, icon]) => <div className="stat-item motion-card" key={value}><span className="stat-icon" aria-hidden="true">{icon}</span><strong>{value}</strong><span className="stat-label">{label}</span></div>)}</div>
}

export function QuoteCta({ locale }: { locale: Locale }) {
  const c = localCopy(locale)
  return <MotionSection className="quote-section"><div className="container quote-inner"><div><span className="eyebrow">04 / NEXT STEP</span><h2 className="display-title motion-title">{c.home.quoteTitle}</h2><p>{c.home.quoteBody}</p></div><ButtonLink to={routeFor(locale, '/contact')}>{c.ui.requestQuote}</ButtonLink></div></MotionSection>
}

export function InquiryForm({ locale }: { locale: Locale }) {
  const c = localCopy(locale)
  const [form, setForm] = useState<InquiryFormData>({ name: '', company: '', country: '', email: '', product: '', quantity: '', message: '', consent: false })
  const [submitted, setSubmitted] = useState(false)
  const update = (key: keyof InquiryFormData, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.consent) return
    setSubmitted(true)
  }
  return <form className="inquiry-form" onSubmit={submit}>{submitted && <div className="form-notice"><Send size={18} /> {c.ui.sent}. {c.contact.fallback}</div>}<div className="form-grid"><label><span>{c.contact.name}</span><input required value={form.name} onChange={(event) => update('name', event.target.value)} /></label><label><span>{c.contact.company}</span><input required value={form.company} onChange={(event) => update('company', event.target.value)} /></label><label><span>{c.contact.country}</span><input required value={form.country} onChange={(event) => update('country', event.target.value)} /></label><label><span>{c.contact.email}</span><input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></label><label><span>{c.contact.product}</span><select value={form.product} onChange={(event) => update('product', event.target.value)}><option value="">—</option>{categories.map((category) => <option key={category.id} value={category.id}>{getLocalized(category.label, locale)}</option>)}</select></label><label><span>{c.contact.quantity}</span><input value={form.quantity} onChange={(event) => update('quantity', event.target.value)} /></label><label className="form-full"><span>{c.contact.message}</span><textarea required rows={5} value={form.message} onChange={(event) => update('message', event.target.value)} /></label></div><label className="consent"><input type="checkbox" checked={form.consent} onChange={(event) => update('consent', event.target.checked)} /><span>{c.contact.consent}</span></label><button className="button button-dark" type="submit">{c.ui.send}<Send size={17} /></button></form>
}

export function ProductCategoryChips({ active, onChange, locale }: { active: ProductCategory | 'All'; onChange: (value: ProductCategory | 'All') => void; locale: Locale }) {
  const c = localCopy(locale)
  return <div className="category-chips"><button className={active === 'All' ? 'is-active' : ''} onClick={() => onChange('All')}>{c.ui.allProducts}</button>{categories.map((category) => <button key={category.id} className={active === category.id ? 'is-active' : ''} onClick={() => onChange(category.id)}>{getLocalized(category.label, locale)}</button>)}</div>
}

export function MiniContact({ locale }: { locale: Locale }) {
  const c = localCopy(locale)
  return <div className="mini-contact"><span className="eyebrow">COMBO / CONTACT</span><a href="mailto:combokids@163.com"><Mail size={15} /> combokids@163.com</a><a href="tel:+8676022220052"><Phone size={15} /> +86 0760 22220052</a><span><MapPin size={15} /> {locale === 'en' ? 'Zhongshan, Guangdong, China' : '中国广东省中山市'}</span><Link to={routeFor(locale, '/contact')}>{c.ui.requestQuote}<ArrowUpRight size={16} /></Link></div>
}

export function TrustIcon({ type }: { type: 'factory' | 'shield' | 'spark' }) {
  return <span className="trust-icon-wrap">{type === 'factory' ? <Factory size={27} /> : type === 'shield' ? <ShieldCheck size={27} /> : <Sparkles size={27} />}</span>
}

export function ProductArrow({ direction }: { direction: 'left' | 'right' }) {
  return direction === 'left' ? <ChevronLeft size={17} /> : <ChevronRight size={17} />
}
