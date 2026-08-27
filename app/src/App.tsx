import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowUpRight, ChevronDown, Play, ShieldCheck } from 'lucide-react'
import { categories, copy, faqs, getLocalized, media, newsItems, products } from './data/content'
import i18n from './lib/i18n'
import type { Locale, ProductCategory } from './types'
import { ButtonLink, Footer, Header, MotionSection, OpeningHero, PageIntro, ProductCard, RevealImage, SectionHeading, StatStrip, TrustIcon } from './components/site'
const AccordionGallery = lazy(() => import('./components/AccordionGallery'))
const CircularGallery = lazy(() => import('./components/CircularGallery'))
import { routeFor } from './lib/routes'
import './App.css'

function validLocale(value: string | undefined): Locale {
  return value === 'zh' ? 'zh' : 'en'
}

function LocalizedLayout() {
  const { lang } = useParams()
  const locale = validLocale(lang)
  const location = useLocation()
  useEffect(() => {
    void i18n.changeLanguage(locale)
    localStorage.setItem('combokids-locale', locale)
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [locale])
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection
    if (connection?.saveData || connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g') return

    const heroImages = [media.hero, media.about, media.facilityHero, media.catalogHero, media.faqHero]
    const currentHero = location.pathname.includes('/about')
      ? media.about
      : location.pathname.includes('/facility')
        ? media.facilityHero
        : location.pathname.includes('/products')
          ? media.catalogHero
          : location.pathname.includes('/faq')
            ? media.faqHero
            : media.hero
    const queue = heroImages.filter((src) => src !== currentHero)
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number
      cancelIdleCallback?: (handle: number) => void
    }
    let next = 0
    let cancelled = false
    let handle = 0
    let handleType: 'idle' | 'timeout' = 'idle'

    const loadNext = () => {
      if (cancelled || next >= queue.length) return
      const image = new Image()
      image.decoding = 'async'
      image.fetchPriority = 'low'
      image.src = queue[next]
      next += 1
      scheduleNext()
    }
    const scheduleNext = () => {
      if (cancelled || next >= queue.length) return
      if (idleWindow.requestIdleCallback) {
        handleType = 'idle'
        handle = idleWindow.requestIdleCallback(loadNext, { timeout: 2200 })
      } else {
        handleType = 'timeout'
        handle = window.setTimeout(loadNext, 1200)
      }
    }

    scheduleNext()
    return () => {
      cancelled = true
      if (handleType === 'idle') idleWindow.cancelIdleCallback?.(handle)
      else window.clearTimeout(handle)
    }
  }, [location.pathname])
  return <><Header locale={locale} /><main id="main-content"><Outlet /></main><Footer locale={locale} /></>
}

function Meta({ locale, title, description }: { locale: Locale; title: string; description: string }) {
  return <Helmet><html lang={locale === 'zh' ? 'zh-CN' : 'en'} /><title>{title} — ComboKids</title><meta name="description" content={description} /><meta property="og:title" content={`${title} — ComboKids`} /><meta property="og:description" content={description} /><meta property="og:type" content="website" /></Helmet>
}

function HomePage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const featured = products.filter((product) => product.featured).slice(0, 6)
  const featuredGalleryImages = [
    '/media/catalog/featured/featured-01-infant-stroller-seat.webp',
    '/media/catalog/featured/featured-02-strap-backrest.webp',
    '/media/catalog/featured/featured-03-mechanical-backrest.webp',
    '/media/catalog/featured/featured-04-portable-bedside-crib.webp',
    '/media/catalog/featured/featured-05-reversible-seat-bassinet.webp',
    '/media/catalog/featured/featured-06-extended-canopy.webp',
  ]
  const featuredGalleryItems = featured.map((product, index) => ({ image: featuredGalleryImages[index] ?? product.image, text: getLocalized(product.name, locale), href: routeFor(locale, `/products/${product.slug}`) }))
  const galleryImages = [
    '/media/catalog/home/range-stroller.webp',
    '/media/catalog/home/range-double-stroller.webp',
    '/media/catalog/home/range-bedside-crib.webp',
    '/media/catalog/home/range-rocker.webp',
  ]
  const galleryItems = categories.map((category, index) => {
    const product = products.find((item) => item.category === category.id)
    return { image: galleryImages[index] ?? product?.image ?? media.catalogHero, label: getLocalized(category.label, locale), alt: `${getLocalized(category.label, locale)} product range`, href: routeFor(locale, `/products?category=${category.id}`) }
  })
  return <>
    <Meta locale={locale} title={locale === 'en' ? 'Designed for life’s first journeys' : '为成长路上的每一步而设计'} description={c.home.intro} />
    <OpeningHero locale={locale} />
    <MotionSection className="intro-section section-pad">
      <div className="container product-range-layout"><div className="product-range-copy"><span className="eyebrow">{c.home.rangeLabel}</span><h2 className="display-title motion-title">{c.home.rangeTitle}</h2><div className="product-range-copy-aside"><p>{c.home.rangeBody}</p><ButtonLink to={routeFor(locale, '/products')} variant="outline">{c.ui.viewAll}</ButtonLink></div></div><div className="product-range-gallery-wrap"><Suspense fallback={<div className="gallery-loading" aria-hidden="true" />}><AccordionGallery items={galleryItems} defaultIndex={0} height={440} expandRatio={0.62} gap={10} radius={0} accentColor="var(--coral)" overlayColor="var(--ink)" textColor="var(--cream)" className="product-range-gallery" /></Suspense></div></div>
    </MotionSection>
    <MotionSection className="product-showcase section-pad section-paper">
      <div className="container"><SectionHeading eyebrow={c.products.eyebrow} title={c.products.featuredTitle} body={c.products.intro} light /><div className="featured-gallery"><Suspense fallback={<div className="gallery-loading" aria-hidden="true" />}><CircularGallery items={featuredGalleryItems} bend={0} borderRadius={0.035} captionAction={<ButtonLink to={routeFor(locale, '/products')} variant="light">{c.ui.viewAll}</ButtonLink>} /></Suspense></div></div>
    </MotionSection>
    <MotionSection className="manufacturing-section section-pad">
      <div className="manufacturing-dots" aria-hidden="true" />
      <div className="container manufacturing-grid"><div className="manufacturing-copy"><SectionHeading eyebrow={c.home.manufacturingLabel} title={c.home.manufacturingTitle} body={c.home.manufacturingBody} /><StatStrip locale={locale} /><ButtonLink to={routeFor(locale, '/facility')} variant="outline">{c.ui.learnMore}</ButtonLink></div><RevealImage src={media.manufacturing} alt={locale === 'en' ? 'ComboKids robotic welding cell' : 'ComboKids 机器人焊接生产线'} className="manufacturing-image" /></div>
    </MotionSection>
    <MotionSection className="trust-section section-pad section-green">
      <div className="trust-orbit" aria-hidden="true" /><div className="trust-dots" aria-hidden="true" />
<div className="container"><SectionHeading eyebrow={c.home.trustLabel} title={c.home.trustTitle} body={c.home.trustBody} light /><div className="trust-grid"><div className="trust-card motion-card"><TrustIcon type="factory" /><h3>{locale === 'en' ? 'End-to-end manufacturing' : '完整的生产流程'}</h3><p>{locale === 'en' ? 'From tube forming and welding to assembly and warehouse management, the key stages stay connected in-house.' : '从管材成型、焊接，到装配与仓储管理，关键环节均在内部衔接。'}</p></div><div className="trust-card motion-card"><TrustIcon type="shield" /><h3>{locale === 'en' ? 'Certification records' : '认证资料与记录'}</h3><p>{locale === 'en' ? 'BSCI, CCC, FDA, and ISO references retained from the original archive, with scope confirmed by model and market.' : '保留 BSCI、CCC、FDA 与 ISO 等原始资料，具体适用范围以型号和市场要求为准。'}</p></div><div className="trust-card motion-card"><TrustIcon type="spark" /><h3>{locale === 'en' ? 'A clear next step' : '清晰的合作路径'}</h3><p>{locale === 'en' ? 'A clear route from the first brief to sampling and production discussions.' : '从需求沟通、打样，到生产讨论，每一步都有明确的推进方式。'}</p></div></div></div>
    </MotionSection>
    <MotionSection className="video-section section-pad">
      <div className="video-dots video-dots-top" aria-hidden="true" /><div className="video-dots video-dots-bottom" aria-hidden="true" /><div className="video-arcs" aria-hidden="true" />
<div className="container video-grid"><div className="video-copy"><span className="eyebrow">{locale === 'en' ? '04 / INSIDE THE PROCESS' : '04 / 走进制造现场'}</span><h2 className="display-title motion-title">{locale === 'en' ? 'See the care behind every product' : '看见每件产品背后的用心'}</h2><span className="video-copy-rule" aria-hidden="true" /><p>{locale === 'en' ? 'A short factory film from the original archive, reframed as an invitation to look closer.' : '将原始工厂视频重新整理，带你近距离了解产品如何被制造出来。'}</p><ButtonLink to={routeFor(locale, '/facility')} variant="outline">{c.ui.learnMore}</ButtonLink></div><div className="video-media-frame"><div className="video-shell"><video controls preload="none" poster={media.factory}><source src={media.factoryVideo} type="video/mp4" /></video><div className="video-badge"><Play size={18} fill="currentColor" /> {locale === 'en' ? 'Factory film' : '工厂视频'}</div></div></div></div>
    </MotionSection>
  </>
}

function AboutPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const cards = [
    { number: '01', title: c.about.businessTitle, body: c.about.businessBody, icon: 'factory' as const },
    { number: '02', title: c.about.technicalTitle, body: c.about.technicalBody, icon: 'shield' as const },
    { number: '03', title: c.about.developmentTitle, body: c.about.developmentBody, icon: 'spark' as const },
    { number: '04', title: c.about.responsibilityTitle, body: c.about.responsibilityBody, icon: 'factory' as const },
  ]
  return <>
    <Meta locale={locale} title={c.about.title} description={c.about.intro} />
    <PageIntro locale={locale} eyebrow={c.about.eyebrow} title={c.about.title} body={c.about.intro} image={media.about} />
    <MotionSection className="section-pad about-profile-section">
      <div className="about-profile-grid container">
        <div className="about-profile-copy">
          <SectionHeading eyebrow={locale === 'en' ? '01 / COMPANY PROFILE' : '01 / 公司概况'} title={c.about.profileTitle} />
          <p className="about-profile-body">{c.about.profileBody}</p>
          <div className="about-facts">
            <div><strong>2008</strong><span>{locale === 'en' ? 'Established' : '成立年份'}</span></div>
            <div><strong>14,000</strong><span>{locale === 'en' ? 'sqm total area' : '总建筑面积（㎡）'}</span></div>
            <div><strong>50+</strong><span>{locale === 'en' ? 'countries & regions' : '出口国家和地区'}</span></div>
          </div>
        </div>
        <div className="about-profile-media">
          <RevealImage src={media.aboutAlt} alt={locale === 'en' ? 'ComboKids product development and materials' : 'ComboKids 产品研发与材料细节'} className="about-profile-image" parallax />
          <span className="about-profile-caption">{locale === 'en' ? 'Product development / Zhongshan, China' : '产品研发 / 中国中山'}</span>
        </div>
      </div>
    </MotionSection>
    <MotionSection className="section-pad about-capabilities section-green">
      <div className="container about-capabilities-layout">
<div className="about-capabilities-copy"><SectionHeading eyebrow={locale === 'en' ? '02 / CAPABILITIES' : '02 / 能力与业务'} title={locale === 'en' ? 'One partner for the details that matter' : '最可靠的核心业务 整套完整交付能力'} body={locale === 'en' ? 'Our product categories, technical resources, and production systems are designed to keep everyday care practical and dependable.' : '从产品类别、技术资源到生产体系，我们把日常照护所需要的实用性与可靠性，落实到每个环节。'} /></div>
        <div className="about-capability-grid">{cards.map((card) => <article className="about-capability-card motion-card" key={card.number}><div className="about-card-top"><TrustIcon type={card.icon} /><span>{card.number}</span></div><h3>{card.title}</h3><p>{card.body}</p><span className="about-card-rule" aria-hidden="true" /></article>)}</div>
      </div>
    </MotionSection>
    <MotionSection className="section-pad about-market-section section-paper">
      <div className="container about-market-grid">
        <div><span className="eyebrow">03 / {locale === 'en' ? 'MARKET & RESPONSIBILITY' : '市场与责任'}</span><h2 className="display-title motion-title">{c.about.timelineTitle}</h2></div>
         <div className="about-market-list"><article className="about-market-card motion-card"><div><h3>{c.about.responsibilityTitle}</h3><p>{c.about.responsibilityBody}</p></div></article><article className="about-market-card motion-card"><div><h3>{c.about.marketTitle}</h3><p>{c.about.marketBody}</p></div></article></div>
      </div>
    </MotionSection>
  </>
}

function FacilityPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const steps = locale === 'en' ? [['01', 'Engineering', 'A clear brief before the first part is made.'], ['02', 'Testing', 'Quality decisions stay visible.'], ['03', 'Assembly', 'People and processes meet in one connected loop.'], ['04', 'Warehouse', 'A steady route from the production line to dispatch.']] : [['01', '工程设计', '在第一件产品开始制作前，先把需求与制造要求说清楚。'], ['02', '测试验证', '让质量标准和验证结果清晰可见。'], ['03', '装配衔接', '让人员、工艺与流程在同一条闭环中协同。'], ['04', '仓储出货', '从生产线到出货，建立稳定、清晰的交付路径。']]
  const processImages = [
    '/media/catalog/facility/process-engineering.webp',
    '/media/catalog/facility/process-testing.webp',
    '/media/catalog/facility/process-assembly.webp',
    '/media/catalog/facility/process-warehouse.webp',
  ]
  const evidenceTitle = locale === 'en' ? 'Certification references' : '认证资料'
  const evidenceBody = locale === 'en' ? 'Selected references from the original archive, presented clearly without overstating what they cover.' : '保留自原始资料的认证记录，并明确其参考范围。'
  return <>
    <Meta locale={locale} title={c.facility.title} description={c.facility.intro} />
    <PageIntro locale={locale} eyebrow={c.facility.eyebrow} title={c.facility.title} body={c.facility.intro} image={media.facilityHero} />
    <MotionSection className="section-pad facility-story"><div className="container"><SectionHeading eyebrow={locale === 'en' ? '01 / PROCESS' : '01 / 生产流程'} title={c.facility.processTitle} /><div className="process-grid">{steps.map(([number, title, body], index) => <article className="process-card motion-card" key={number}><div className="process-card-copy"><span>{number}</span><h3>{title}</h3><p>{body}</p></div><div className="process-card-media"><img src={processImages[index]} alt={`${title} ${locale === 'en' ? 'process' : '流程'} ${locale === 'en' ? 'scene' : '场景'}`} loading="lazy" decoding="async" /></div><ArrowUpRight size={20} /></article>)}</div></div></MotionSection>
    <MotionSection className="section-pad video-section facility-video"><div className="video-dots video-dots-top" aria-hidden="true" /><div className="video-dots video-dots-bottom" aria-hidden="true" /><div className="video-arcs" aria-hidden="true" /><div className="container video-grid"><div className="video-copy"><span className="eyebrow">02 / FACTORY FILM</span><h2 className="display-title motion-title">{c.facility.videoTitle}</h2><span className="video-copy-rule" aria-hidden="true" /><p>{locale === 'en' ? 'Keep the real evidence close. Let the film offer a quiet, direct look at how each product is made.' : '保留真实的制造证据，用一段克制的工厂影像，带你了解产品如何被做出来。'}</p></div><div className="video-media-frame"><div className="video-shell"><video controls preload="none" poster={media.factory}><source src={media.factoryVideo} type="video/mp4" /></video><div className="video-badge"><Play size={18} fill="currentColor" /> {locale === 'en' ? 'Factory film' : '工厂视频'}</div></div></div></div></MotionSection>
    <MotionSection className="section-pad facility-evidence section-paper"><div className="container"><SectionHeading eyebrow={locale === 'en' ? '03 / PRODUCTION EVIDENCE' : '03 / 制造资料'} title={evidenceTitle} body={evidenceBody} /><div className="news-list">{newsItems.map((item) => <article className="news-row motion-card" key={item.slug}><span className="news-date">{item.date}</span><div className="news-thumb">{item.image && <img src={item.image} alt="" loading="lazy" />}</div><div className="news-content"><h3>{getLocalized(item.title, locale)}</h3><p>{getLocalized(item.excerpt, locale)}</p></div><ArrowUpRight size={21} /></article>)}</div></div></MotionSection>
  </>
}

function ProductsPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const query = new URLSearchParams(useLocation().search)
  const initial = query.get('category') as ProductCategory | null
  const [active, setActive] = useState<ProductCategory | 'All'>(initial && categories.some((category) => category.id === initial) ? initial : 'All')
  const catalogLayoutRef = useRef<HTMLDivElement | null>(null)
  const filterScroll = useRef<{ scrollX: number; catalogTop: number } | null>(null)
  const filtered = useMemo(() => active === 'All' ? products : products.filter((product) => product.category === active), [active])
  useLayoutEffect(() => {
    const snapshot = filterScroll.current
    if (!snapshot) return
    filterScroll.current = null

    const root = document.documentElement
    const body = document.body
    const previousRootOverflowAnchor = root.style.getPropertyValue('overflow-anchor')
    const previousBodyOverflowAnchor = body.style.getPropertyValue('overflow-anchor')
    let secondFrame = 0
    let restoreTimer = 0
    root.style.setProperty('overflow-anchor', 'none')
    body.style.setProperty('overflow-anchor', 'none')

    const restore = () => {
      const stickyTop = 96
      const targetTop = Math.max(0, snapshot.catalogTop - stickyTop)
      window.scrollTo({ top: targetTop, left: snapshot.scrollX, behavior: 'auto' })
      root.scrollTop = targetTop
    }

    restore()
    const firstFrame = window.requestAnimationFrame(() => {
      restore()
      secondFrame = window.requestAnimationFrame(restore)
      restoreTimer = window.setTimeout(restore, 80)
    })
    return () => {
      window.cancelAnimationFrame(firstFrame)
      window.cancelAnimationFrame(secondFrame)
      window.clearTimeout(restoreTimer)
      root.style.setProperty('overflow-anchor', previousRootOverflowAnchor)
      body.style.setProperty('overflow-anchor', previousBodyOverflowAnchor)
    }
  }, [active])
  const allLabel = locale === 'en' ? 'All products' : '全部产品'
  const catalogHeading = locale === 'en' ? 'Made for everyday care' : '为宝宝护\n理而设计'
  const filterLabel = (category: typeof categories[number]) => getLocalized(category.label, locale)
  const selectCategory = (next: ProductCategory | 'All') => {
    if (next === active) return
    const layout = catalogLayoutRef.current
    filterScroll.current = {
      scrollX: window.scrollX,
      catalogTop: window.scrollY + (layout?.getBoundingClientRect().top ?? 0),
    }
    setActive(next)
  }
  return <><Meta locale={locale} title={c.products.title} description={c.products.intro} /><PageIntro locale={locale} eyebrow={c.products.eyebrow} title={c.products.title} body={c.products.intro} image={media.catalogHero} /><MotionSection className="section-pad catalog-section"><div ref={catalogLayoutRef} className="container catalog-layout">
    <aside className="catalog-sidebar">
      <SectionHeading eyebrow={locale === 'en' ? '01 / PRODUCT CATALOG' : '01 / 产品目录'} title={catalogHeading} body={locale === 'en' ? 'Explore practical product families built around comfort, safety, and dependable performance—from everyday mobility to restful care.' : '从轻松出行到安稳休憩，我们以安全材质、舒适体验和可靠工艺，打造完整的婴童产品系列。'} />
      <div className="catalog-filters" aria-label={locale === 'en' ? 'Product categories' : '产品分类'}>
        <button type="button" aria-pressed={active === 'All'} className={active === 'All' ? 'is-active' : ''} onClick={() => selectCategory('All')}><span>{allLabel}</span><b>{products.length.toString().padStart(2, '0')}</b></button>
        {categories.map((category) => <button type="button" aria-pressed={active === category.id} key={category.id} className={active === category.id ? 'is-active' : ''} onClick={() => selectCategory(category.id)}><span>{filterLabel(category)}</span><b>{products.filter((product) => product.category === category.id).length.toString().padStart(2, '0')}</b></button>)}
      </div>
      <Link className="catalog-explore" to={routeFor(locale, '/products')}><ArrowUpRight size={25} /><span>{locale === 'en' ? 'Explore all collections' : '浏览全部系列'}</span></Link>
    </aside>
    <div className="catalog-results">
      <div className="catalog-results-bar"><span>{active === 'All' ? allLabel : filterLabel(categories.find((category) => category.id === active) ?? categories[0])}</span></div>
      <div className="product-grid catalog-grid">{filtered.map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</div>
    </div>
  </div></MotionSection></>
}

function ProductDetailPage({ locale }: { locale: Locale }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.slug === slug)
  const c = copy[locale]
  if (!product) return <Navigate to={routeFor(locale, '/products')} replace />
  return <><Meta locale={locale} title={getLocalized(product.name, locale)} description={getLocalized(product.summary, locale)} /><section className="product-detail section-pad"><div className="container"><button className="back-link" onClick={() => navigate(routeFor(locale, '/products'))}>← {c.ui.backToProducts}</button><div className="detail-grid"><RevealImage src={product.image} alt={getLocalized(product.name, locale)} className="detail-image" /><div className="detail-copy"><span className="eyebrow">{product.category} / {product.model}</span><h1 className="display-title motion-title">{getLocalized(product.name, locale)}</h1><p className="detail-summary">{getLocalized(product.summary, locale)}</p><div className="detail-tags">{product.tags.map((tag) => <span key={getLocalized(tag, locale)}>{getLocalized(tag, locale)}</span>)}</div><div className="verified-box"><ShieldCheck size={22} /><div><strong>{locale === 'en' ? 'Verified catalog information' : '已核实的目录信息'}</strong><span>{c.ui.available}</span></div></div></div></div></div></section><MotionSection className="section-pad related-section section-paper"><div className="container"><SectionHeading eyebrow={locale === 'en' ? '02 / RELATED PRODUCTS' : '02 / 相关产品'} title={locale === 'en' ? 'Keep exploring' : '继续浏览'} /><div className="product-grid">{products.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3).map((item) => <ProductCard key={item.slug} product={item} locale={locale} />)}</div></div></MotionSection></>
}

function FaqPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const [open, setOpen] = useState<number | null>(0)
  const sectionTitle = locale === 'en' ? 'Start with\nthe questions\nthat matter' : '常见问题\n解答与\n说明'
  return <><Meta locale={locale} title={c.faq.title} description={c.faq.intro} /><PageIntro locale={locale} eyebrow={c.faq.eyebrow} title={c.faq.title} body={c.faq.intro} image={media.faqHero} /><MotionSection className="section-pad faq-section"><div className="container faq-grid"><SectionHeading eyebrow={locale === 'en' ? '01 / FAQ' : '01 / 问题解答'} title={sectionTitle} body={c.faq.intro} /><div className="faq-list">{faqs.map((item, index) => <div className={`faq-item motion-card ${open === index ? 'is-open' : ''}`} key={index}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>0{index + 1}</span><strong>{getLocalized(item.question, locale)}</strong><ChevronDown size={20} /></button>{open === index && <p>{getLocalized(item.answer, locale)}</p>}</div>)}</div></div></MotionSection></>
}

function NotFoundPage({ locale }: { locale: Locale }) {
  return <section className="not-found section-pad"><div className="container"><span className="eyebrow">404 / NOT FOUND</span><h1 className="display-title">This page could not be found.</h1><ButtonLink to={routeFor(locale)}>{copy[locale].nav.home}</ButtonLink></div></section>
}

function RootRedirect() {
  const stored = localStorage.getItem('combokids-locale')
  return <Navigate to={stored === 'zh' ? '/zh' : '/en'} replace />
}

function App() {
  return <Routes><Route path="/" element={<RootRedirect />} /><Route path=":lang" element={<LocalizedLayout />}><Route index element={<LocalizedHome />} /><Route path="about" element={<LocalizedAbout />} /><Route path="facility" element={<LocalizedFacility />} /><Route path="products" element={<LocalizedProducts />} /><Route path="products/:slug" element={<LocalizedProductDetail />} /><Route path="news" element={<Navigate to="facility" replace />} /><Route path="faq" element={<LocalizedFaq />} /><Route path="*" element={<LocalizedNotFound />} /></Route><Route path="*" element={<RootRedirect />} /></Routes>
}

function useRouteLocale() {
  return validLocale(useParams().lang)
}

function LocalizedHome() { return <HomePage locale={useRouteLocale()} /> }
function LocalizedAbout() { return <AboutPage locale={useRouteLocale()} /> }
function LocalizedFacility() { return <FacilityPage locale={useRouteLocale()} /> }
function LocalizedProducts() { return <ProductsPage locale={useRouteLocale()} /> }
function LocalizedProductDetail() { return <ProductDetailPage locale={useRouteLocale()} /> }
function LocalizedFaq() { return <FaqPage locale={useRouteLocale()} /> }
function LocalizedNotFound() { return <NotFoundPage locale={useRouteLocale()} /> }

export default App
