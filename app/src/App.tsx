import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router'
import { ArrowUpRight, ChevronDown, Play, ShieldCheck } from 'lucide-react'
import { categories, copy, faqs, getLocalized, media, milestones, newsItems, products } from './data/content'
import i18n from './lib/i18n'
import type { Locale, ProductCategory } from './types'
import { ButtonLink, Footer, Header, MotionSection, OpeningHero, PageIntro, ProductCard, ProductCategoryChips, RevealImage, SectionHeading, StatStrip, TrustIcon } from './components/site'
import AccordionGallery from './components/AccordionGallery'
import CircularGallery from './components/CircularGallery'
import { routeFor } from './lib/routes'
import './App.css'

function validLocale(value: string | undefined): Locale {
  return value === 'zh' ? 'zh' : 'en'
}

function LocalizedLayout() {
  const { lang } = useParams()
  const locale = validLocale(lang)
  useEffect(() => {
    void i18n.changeLanguage(locale)
    localStorage.setItem('combokids-locale', locale)
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [locale])
  return <><Header locale={locale} /><main id="main-content"><Outlet /></main><Footer locale={locale} /></>
}

function Meta({ locale, title, description }: { locale: Locale; title: string; description: string }) {
  return <Helmet><html lang={locale === 'zh' ? 'zh-CN' : 'en'} /><title>{title} — ComboKids</title><meta name="description" content={description} /><meta property="og:title" content={`${title} — ComboKids`} /><meta property="og:description" content={description} /><meta property="og:type" content="website" /></Helmet>
}

function HomePage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const featured = products.filter((product) => product.featured).slice(0, 6)
  const featuredGalleryImages = [
    '/media/catalog/featured/featured-01-infant-stroller-seat.png',
    '/media/catalog/featured/featured-02-strap-backrest.png',
    '/media/catalog/featured/featured-03-mechanical-backrest.png',
    '/media/catalog/featured/featured-04-portable-bedside-crib.png',
    '/media/catalog/featured/featured-05-reversible-seat-bassinet.png',
    '/media/catalog/featured/featured-06-extended-canopy.png',
  ]
  const featuredGalleryItems = featured.map((product, index) => ({ image: featuredGalleryImages[index] ?? product.image, text: getLocalized(product.name, locale), href: routeFor(locale, `/products/${product.slug}`) }))
  const galleryImages: Record<string, string> = {
    Stroller: '/media/catalog/home/gallery-stroller.png',
    Crib: '/media/catalog/home/gallery-crib.png',
    Rocker: '/media/catalog/home/gallery-rocker.png',
    'High Chair': '/media/catalog/home/gallery-high-chair.png',
  }
  const galleryItems = categories.map((category) => {
    const product = products.find((item) => item.category === category.id)
    return { image: galleryImages[category.id] ?? product?.image ?? media.catalogHero, label: getLocalized(category.label, locale), alt: `${getLocalized(category.label, locale)} product range`, href: routeFor(locale, `/products?category=${category.id}`) }
  })
  return <>
    <Meta locale={locale} title={locale === 'en' ? 'Designed for the first miles of life' : '为人生最初的每一段路而设计'} description={c.home.intro} />
    <OpeningHero locale={locale} />
    <MotionSection className="intro-section section-pad">
      <div className="container product-range-layout"><div className="product-range-copy"><span className="eyebrow">{c.home.rangeLabel}</span><h2 className="display-title motion-title">{c.home.rangeTitle}</h2><div className="product-range-copy-aside"><p>{c.home.rangeBody}</p><ButtonLink to={routeFor(locale, '/products')} variant="outline">{c.ui.viewAll}</ButtonLink></div></div><div className="product-range-gallery-wrap"><AccordionGallery items={galleryItems} defaultIndex={0} height={440} expandRatio={0.62} gap={10} radius={0} accentColor="var(--coral)" overlayColor="var(--ink)" textColor="var(--cream)" className="product-range-gallery" /></div></div>
    </MotionSection>
    <MotionSection className="product-showcase section-pad section-paper">
      <div className="container"><SectionHeading eyebrow={c.products.eyebrow} title={c.products.featuredTitle} body={c.products.intro} light /><div className="featured-gallery"><CircularGallery items={featuredGalleryItems} bend={0} borderRadius={0.035} captionAction={<ButtonLink to={routeFor(locale, '/products')} variant="light">{c.ui.viewAll}</ButtonLink>} /></div></div>
    </MotionSection>
    <MotionSection className="manufacturing-section section-pad">
      <div className="manufacturing-dots" aria-hidden="true" />
      <div className="container manufacturing-grid"><div className="manufacturing-copy"><SectionHeading eyebrow={c.home.manufacturingLabel} title={c.home.manufacturingTitle} body={c.home.manufacturingBody} /><StatStrip locale={locale} /><ButtonLink to={routeFor(locale, '/facility')} variant="outline">{c.ui.learnMore}</ButtonLink></div><RevealImage src={media.manufacturing} alt={locale === 'en' ? 'ComboKids robotic welding cell' : 'ComboKids 机器人焊接生产现场'} className="manufacturing-image" /></div>
    </MotionSection>
    <MotionSection className="trust-section section-pad section-green">
      <div className="trust-orbit" aria-hidden="true" /><div className="trust-dots" aria-hidden="true" />
      <div className="container"><SectionHeading eyebrow={c.home.trustLabel} title={c.home.trustTitle} body={c.home.trustBody} light /><div className="trust-grid"><div className="trust-card motion-card"><TrustIcon type="factory" /><h3>{locale === 'en' ? 'Full-process manufacturing' : '完整的内部制造流程'}</h3><p>{locale === 'en' ? 'From tube formation and welding to assembly and warehouse management.' : '从管材成型、焊接，到装配和仓储管理。'}</p></div><div className="trust-card motion-card"><TrustIcon type="shield" /><h3>{locale === 'en' ? 'Certification references' : '认证资料记录'}</h3><p>{locale === 'en' ? 'BSCI, CCC, FDA and ISO references retained from the source archive.' : '保留来自原始资料的 BSCI、CCC、FDA 和 ISO 记录。'}</p></div><div className="trust-card motion-card"><TrustIcon type="spark" /><h3>{locale === 'en' ? 'A direct next step' : '直接进入下一步'}</h3><p>{locale === 'en' ? 'A clear route from first brief to sample and production conversation.' : '从需求沟通，到打样和生产讨论，有清晰的合作路径。'}</p></div></div></div>
    </MotionSection>
    <MotionSection className="video-section section-pad">
      <div className="container video-grid"><div className="video-copy"><span className="eyebrow">{locale === 'en' ? '04 / INSIDE THE MAKING' : '04 / 走进制造现场'}</span><h2 className="display-title motion-title">{locale === 'en' ? 'See the care behind the object.' : '看见产品背后的认真。'}</h2><p>{locale === 'en' ? 'A short factory film from the original archive, reframed as an invitation to look closer.' : '来自原始资料的工厂视频，作为一次更靠近产品的邀请。'}</p><ButtonLink to={routeFor(locale, '/facility')} variant="outline">{c.ui.learnMore}</ButtonLink></div><div className="video-shell"><video controls preload="metadata" poster={media.factory}><source src={media.factoryVideo} type="video/mp4" /></video><div className="video-badge"><Play size={18} fill="currentColor" /> {locale === 'en' ? 'Factory film' : '工厂视频'}</div></div></div>
    </MotionSection>
  </>
}

function AboutPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  return <><Meta locale={locale} title={c.about.title} description={c.about.intro} /><PageIntro locale={locale} eyebrow={c.about.eyebrow} title={c.about.title} body={c.about.intro} image={media.about} /><MotionSection className="section-pad about-story"><div className="container split-story"><RevealImage src={media.aboutAlt} alt={locale === 'en' ? 'ComboKids company image' : 'ComboKids 公司图片'} parallax /><div className="story-copy"><span className="eyebrow">01 / {c.about.storyTitle}</span><h2 className="display-title motion-title">{locale === 'en' ? 'Close to the material. Closer to the reason.' : '靠近材料，也更靠近产品被需要的原因。'}</h2><p>{c.about.storyBody}</p><StatStrip locale={locale} /></div></div></MotionSection><MotionSection className="section-pad timeline-section section-paper"><div className="container"><SectionHeading eyebrow="02 / MILESTONES" title={c.about.timelineTitle} /><div className="timeline">{milestones.map((milestone) => <div className="timeline-item motion-card" key={milestone.year}><span className="timeline-year">{milestone.year}</span><div><h3>{getLocalized(milestone.title, locale)}</h3><p>{getLocalized(milestone.body, locale)}</p></div></div>)}</div></div></MotionSection></>
}

function FacilityPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const steps = locale === 'en' ? [['01', 'Engineering', 'A clear brief before the first cut.'], ['02', 'Testing', 'Quality decisions stay visible.'], ['03', 'Assembly', 'Hands and processes meet in one loop.'], ['04', 'Warehouse', 'A calmer route from line to dispatch.']] : [['01', '工程', '在第一次切割前先把需求说清楚。'], ['02', '测试', '质量决策保持清晰可见。'], ['03', '装配', '让人的手和流程在同一个闭环中相遇。'], ['04', '仓储', '从生产线到出货，有更从容的路径。']]
  return <><Meta locale={locale} title={c.facility.title} description={c.facility.intro} /><PageIntro locale={locale} eyebrow={c.facility.eyebrow} title={c.facility.title} body={c.facility.intro} image={media.factory} /><MotionSection className="section-pad facility-story"><div className="container"><SectionHeading eyebrow="01 / PROCESS" title={c.facility.processTitle} /><div className="process-grid">{steps.map(([number, title, body]) => <div className="process-card motion-card" key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p><ArrowUpRight size={20} /></div>)}</div></div></MotionSection><MotionSection className="section-pad facility-video section-green"><div className="container video-grid"><div className="video-copy"><span className="eyebrow is-light">02 / FACTORY FILM</span><h2 className="display-title motion-title is-light">{c.facility.videoTitle}</h2><p className="is-light-text">{locale === 'en' ? 'Keep the real evidence close. Use the film as a quiet proof point, not a performance.' : '让真实证据保持在身边。把视频作为安静的证明，而不是表演。'}</p></div><div className="video-shell"><video controls preload="metadata" poster={media.factory}><source src={media.factoryVideo} type="video/mp4" /></video></div></div></MotionSection></>
}

function ProductsPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const query = new URLSearchParams(useLocation().search)
  const initial = query.get('category') as ProductCategory | null
  const [active, setActive] = useState<ProductCategory | 'All'>(initial && categories.some((category) => category.id === initial) ? initial : 'All')
  const filtered = useMemo(() => active === 'All' ? products : products.filter((product) => product.category === active), [active])
  return <><Meta locale={locale} title={c.products.title} description={c.products.intro} /><PageIntro locale={locale} eyebrow={c.products.eyebrow} title={c.products.title} body={c.products.intro} image={media.catalogHero} /><MotionSection className="section-pad catalog-section"><div className="container"><div className="catalog-toolbar"><SectionHeading eyebrow="01 / CURRENT CATALOG" title={c.products.featuredTitle} /><ProductCategoryChips active={active} onChange={setActive} locale={locale} /></div><div className="product-grid catalog-grid">{filtered.map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</div></div></MotionSection></>
}

function ProductDetailPage({ locale }: { locale: Locale }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.slug === slug)
  const c = copy[locale]
  if (!product) return <Navigate to={routeFor(locale, '/products')} replace />
  return <><Meta locale={locale} title={getLocalized(product.name, locale)} description={getLocalized(product.summary, locale)} /><section className="product-detail section-pad"><div className="container"><button className="back-link" onClick={() => navigate(routeFor(locale, '/products'))}>← {c.ui.backToProducts}</button><div className="detail-grid"><RevealImage src={product.image} alt={getLocalized(product.name, locale)} className="detail-image" /><div className="detail-copy"><span className="eyebrow">{product.category} / {product.model}</span><h1 className="display-title motion-title">{getLocalized(product.name, locale)}</h1><p className="detail-summary">{getLocalized(product.summary, locale)}</p><div className="detail-tags">{product.tags.map((tag) => <span key={getLocalized(tag, locale)}>{getLocalized(tag, locale)}</span>)}</div><div className="verified-box"><ShieldCheck size={22} /><div><strong>{locale === 'en' ? 'Verified catalog data' : '已验证目录信息'}</strong><span>{c.ui.available}</span></div></div></div></div></div></section><MotionSection className="section-pad related-section section-paper"><div className="container"><SectionHeading eyebrow="02 / RELATED" title={locale === 'en' ? 'Keep exploring.' : '继续探索。'} /><div className="product-grid">{products.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3).map((item) => <ProductCard key={item.slug} product={item} locale={locale} />)}</div></div></MotionSection></>
}

function NewsPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  return <><Meta locale={locale} title={c.news.title} description={c.news.intro} /><PageIntro locale={locale} eyebrow={c.news.eyebrow} title={c.news.title} body={c.news.intro} image={media.news} /><MotionSection className="section-pad news-section"><div className="container"><SectionHeading eyebrow="01 / UPDATES" title={locale === 'en' ? 'A small archive, kept useful.' : '一份保持有用的小型资料库。'} /><div className="news-list">{newsItems.map((item) => <article className="news-row motion-card" key={item.slug}><span className="news-date">{item.date}</span><div className="news-thumb">{item.image && <img src={item.image} alt="" loading="lazy" />}</div><div className="news-content"><h3>{getLocalized(item.title, locale)}</h3><p>{getLocalized(item.excerpt, locale)}</p></div><ArrowUpRight size={21} /></article>)}</div></div></MotionSection><MotionSection className="section-pad cert-section section-paper"><div className="container"><SectionHeading eyebrow="02 / CERTIFICATIONS" title={c.news.certificationTitle} body={locale === 'en' ? 'References from the original site, kept visible without overstating their scope.' : '保留自原站的认证记录，同时不夸大其适用范围。'} /><div className="cert-grid">{['BSCI', 'CCC', 'FDA', 'ISO'].map((name) => <div className="cert-card motion-card" key={name}><img src={`/media/catalog/news/${name === 'CCC' ? 'ccc' : name}.jpg`} alt={`${name} certification reference`} /><span>{name}</span><ShieldCheck size={18} /></div>)}</div></div></MotionSection></>
}

function FaqPage({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const [open, setOpen] = useState<number | null>(0)
  return <><Meta locale={locale} title={c.faq.title} description={c.faq.intro} /><PageIntro locale={locale} eyebrow={c.faq.eyebrow} title={c.faq.title} body={c.faq.intro} image={media.paperTexture} /><MotionSection className="section-pad faq-section"><div className="container faq-grid"><SectionHeading eyebrow="01 / ANSWERS" title={locale === 'en' ? 'Start with the useful questions.' : '从真正有用的问题开始。'} /><div className="faq-list">{faqs.map((item, index) => <div className={`faq-item motion-card ${open === index ? 'is-open' : ''}`} key={index}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>0{index + 1}</span><strong>{getLocalized(item.question, locale)}</strong><ChevronDown size={20} /></button>{open === index && <p>{getLocalized(item.answer, locale)}</p>}</div>)}</div></div></MotionSection></>
}

function NotFoundPage({ locale }: { locale: Locale }) {
  return <section className="not-found section-pad"><div className="container"><span className="eyebrow">404 / NOT FOUND</span><h1 className="display-title">Lost in the details.</h1><ButtonLink to={routeFor(locale)}>{copy[locale].nav.home}</ButtonLink></div></section>
}

function RootRedirect() {
  const stored = localStorage.getItem('combokids-locale')
  return <Navigate to={stored === 'zh' ? '/zh' : '/en'} replace />
}

function App() {
  return <Routes><Route path="/" element={<RootRedirect />} /><Route path=":lang" element={<LocalizedLayout />}><Route index element={<LocalizedHome />} /><Route path="about" element={<LocalizedAbout />} /><Route path="facility" element={<LocalizedFacility />} /><Route path="products" element={<LocalizedProducts />} /><Route path="products/:slug" element={<LocalizedProductDetail />} /><Route path="news" element={<LocalizedNews />} /><Route path="faq" element={<LocalizedFaq />} /><Route path="*" element={<LocalizedNotFound />} /></Route><Route path="*" element={<RootRedirect />} /></Routes>
}

function useRouteLocale() {
  return validLocale(useParams().lang)
}

function LocalizedHome() { return <HomePage locale={useRouteLocale()} /> }
function LocalizedAbout() { return <AboutPage locale={useRouteLocale()} /> }
function LocalizedFacility() { return <FacilityPage locale={useRouteLocale()} /> }
function LocalizedProducts() { return <ProductsPage locale={useRouteLocale()} /> }
function LocalizedProductDetail() { return <ProductDetailPage locale={useRouteLocale()} /> }
function LocalizedNews() { return <NewsPage locale={useRouteLocale()} /> }
function LocalizedFaq() { return <FaqPage locale={useRouteLocale()} /> }
function LocalizedNotFound() { return <NotFoundPage locale={useRouteLocale()} /> }

export default App
