import type { FaqItem, Locale, Localized, NewsItem, Product, ProductCategory } from '../types';

export const media = {
  hero: '/media/catalog/home/hero-family.png',
  catalogHero: '/media/catalog/products/catalog-editorial.png',
  paperTexture: '/media/catalog/backgrounds/paper-texture.png',
  factoryVideo: '/media/catalog/facility/Combo.mp4',
  logo: '/media/catalog/brand/combokids-logo-user.png',
  factory: '/media/catalog/home/sp_advance_im2.jpg',
  manufacturing: '/media/catalog/home/manufacturing-robot-tall.png',
  about: '/media/catalog/about/about_r_img.jpg',
  aboutAlt: '/media/catalog/about/about_l_img.jpg',
  news: '/media/catalog/news/ISO.jpg',
}

export const copy = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      facility: 'Manufacturing',
      products: 'Products',
      news: 'Resources',
      faq: 'FAQ',
      contact: 'Request a quote',
    },
    ui: {
      language: 'Language',
      explore: 'Explore',
      learnMore: 'Learn more',
      viewAll: 'View all products',
      requestQuote: 'Request a quote',
      viewDetails: 'View details',
      backToProducts: 'Back to products',
      allProducts: 'All products',
      available: 'Available on request',
      catalogReference: 'Catalog reference',
      menu: 'Menu',
      close: 'Close',
      send: 'Send inquiry',
      sent: 'Inquiry prepared',
      openMap: 'Open location',
    },
    home: {
      eyebrow: 'COMBOKIDS / CARE IN MOTION',
      title: 'Designed for the first miles of life.',
      intro: 'A considered product partner for baby mobility, rest, and everyday care — from a factory built around detail.',
      scroll: 'Scroll to discover',
      rangeLabel: '01 / Product range',
      rangeTitle: 'Everyday essentials, thoughtfully made.',
      rangeBody: 'From first strolls to quiet nights, our product families are shaped for comfort, safety, and reliable scale.',
      manufacturingLabel: '02 / Manufacturing',
      manufacturingTitle: 'Built with a patient eye for detail.',
      manufacturingBody: '10,000 sqm of land, full processes in-house, and a quality system designed to keep every handoff visible.',
      trustLabel: '03 / Trust signals',
      trustTitle: 'Evidence that travels with the product.',
      trustBody: 'Certifications, testing, and a direct route to the people who make the work happen.',
      quoteTitle: 'Let’s make the next useful thing.',
      quoteBody: 'Tell us what you are building, and we’ll help you find the right starting point.',
    },
    about: {
      eyebrow: 'ABOUT COMBO',
      title: 'A manufacturer with a human rhythm.',
      intro: 'ComboKids brings product development, production, and quality into one calm, accountable workflow.',
      storyTitle: 'Endavour & focus',
      storyBody: 'We work across the details that parents feel and buyers measure: thoughtful forms, dependable materials, and a process that stays close to the product.',
      timelineTitle: 'A steady way forward',
    },
    facility: {
      eyebrow: 'MANUFACTURING / ABILITY',
      title: 'From material to movement.',
      intro: 'A clear production story, from engineering and tooling through testing, assembly, and warehouse management.',
      processTitle: 'One connected quality loop',
      videoTitle: 'Inside the making',
    },
    products: {
      eyebrow: 'PRODUCTS / CATALOG',
      title: 'Useful forms for growing lives.',
      intro: 'Browse the current catalog by product family. Product details show only information verified in the source catalog.',
      featuredTitle: 'Selected product studies',
    },
    news: {
      eyebrow: 'RESOURCES / UPDATES',
      title: 'Signals worth keeping close.',
      intro: 'Company updates, product notes, and certification references from the existing ComboKids archive.',
      certificationTitle: 'Certification archive',
    },
    faq: {
      eyebrow: 'FAQ / START HERE',
      title: 'The practical questions, answered.',
      intro: 'A clearer starting point for samples, MOQ, lead times, colors, quality, and international dispatch.',
    },
    contact: {
      eyebrow: 'CONTACT / REQUEST A QUOTE',
      title: 'A good brief starts with a conversation.',
      intro: 'Share a few useful details. Our team can follow up with the right product family, sample route, and next step.',
      formTitle: 'Tell us what you are looking for',
      name: 'Name',
      company: 'Company',
      country: 'Country / region',
      email: 'Work email',
      product: 'Product interest',
      quantity: 'Estimated quantity',
      message: 'What are you building?',
      consent: 'I agree to be contacted about this inquiry.',
      fallback: 'No submission endpoint is connected yet. Please email combokids@163.com with your brief.',
    },
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      facility: '制造能力',
      products: '产品目录',
      news: '资源中心',
      faq: '常见问题',
      contact: '提交询盘',
    },
    ui: {
      language: '语言',
      explore: '探索',
      learnMore: '了解更多',
      viewAll: '查看全部产品',
      requestQuote: '提交询盘',
      viewDetails: '查看详情',
      backToProducts: '返回产品目录',
      allProducts: '全部产品',
      available: '参数可按需提供',
      catalogReference: '目录参考',
      menu: '菜单',
      close: '关闭',
      send: '发送询盘',
      sent: '询盘已准备',
      openMap: '打开位置',
    },
    home: {
      eyebrow: 'COMBO / CARE IN MOTION',
      title: '陪伴成长的每一段路。',
      intro: '从第一次出发，到每一次探索。以安全、舒适与贴心设计，陪伴孩子自在成长，也让父母从容前行。',
      scroll: '向下探索',
      rangeLabel: '01 / 产品范围',
      rangeTitle: '日常用品，也值得被认真设计。',
      rangeBody: '从第一次出行到安静入睡，我们围绕舒适、安全和可靠规模化来塑造产品家族。',
      manufacturingLabel: '02 / 制造能力',
      manufacturingTitle: '用耐心和细节把产品做出来。',
      manufacturingBody: '约 10,000 平方米场地、完整的内部流程，以及让每一次交接都清晰可见的质量体系。',
      trustLabel: '03 / 信任证据',
      trustTitle: '让认证和测试跟着产品一起走。',
      trustBody: '认证、测试，以及直接联系到制造团队的合作路径。',
      quoteTitle: '一起做出下一个有用的产品。',
      quoteBody: '告诉我们你正在构建什么，我们会帮你找到合适的起点。',
    },
    about: {
      eyebrow: 'ABOUT COMBO',
      title: '有人的节奏，也有制造的纪律。',
      intro: 'ComboKids 将产品开发、生产和质量管理放进一套清晰、负责的流程中。',
      storyTitle: '专注与投入',
      storyBody: '我们同时关注父母感受到的细节和采购方需要衡量的指标：克制的形态、可靠的材料，以及靠近产品本身的流程。',
      timelineTitle: '稳定地向前走',
    },
    facility: {
      eyebrow: 'MANUFACTURING / ABILITY',
      title: '从材料，到每一次移动。',
      intro: '从工程和模具，到测试、装配和仓储管理，讲清楚一条完整的生产路径。',
      processTitle: '一条连贯的质量闭环',
      videoTitle: '走进制造现场',
    },
    products: {
      eyebrow: 'PRODUCTS / CATALOG',
      title: '为成长中的生活提供有用的形态。',
      intro: '按产品家族浏览当前目录。详情页只展示原始目录中已经确认的信息。',
      featuredTitle: '精选产品研究',
    },
    news: {
      eyebrow: 'RESOURCES / UPDATES',
      title: '值得被持续记录的信号。',
      intro: '来自 ComboKids 现有资料的企业动态、产品信息和认证记录。',
      certificationTitle: '认证资料库',
    },
    faq: {
      eyebrow: 'FAQ / START HERE',
      title: '先把实际问题说清楚。',
      intro: '从样品、MOQ、交期、颜色、质量到国际出货，给你一个更清晰的起点。',
    },
    contact: {
      eyebrow: 'CONTACT / REQUEST A QUOTE',
      title: '一份好的需求，从一次对话开始。',
      intro: '分享一些有用的信息，我们会根据产品家族、样品路径和下一步动作进行跟进。',
      formTitle: '告诉我们你正在寻找什么',
      name: '姓名',
      company: '公司',
      country: '国家 / 地区',
      email: '工作邮箱',
      product: '感兴趣的产品',
      quantity: '预计数量',
      message: '你正在构建什么？',
      consent: '我同意就这次询盘被联系。',
      fallback: '当前还未连接提交接口，请将需求发送至 combokids@163.com。',
    },
  },
} as const

export const categories: Array<{ id: ProductCategory; label: Localized; description: Localized }> = [
  { id: 'Stroller', label: { en: 'Strollers', zh: '婴儿车' }, description: { en: 'Movement, made lighter.', zh: '让出行更轻盈。' } },
  { id: 'Crib', label: { en: 'Cribs', zh: '婴儿床' }, description: { en: 'Quiet forms for rest.', zh: '为休息而生的安静形态。' } },
  { id: 'Rocker', label: { en: 'Rockers', zh: '摇椅' }, description: { en: 'A softer pause.', zh: '给日常一个柔软停顿。' } },
  { id: 'High Chair', label: { en: 'High chairs', zh: '餐椅' }, description: { en: 'Built around everyday rituals.', zh: '围绕日常使用来设计。' } },
]

const productNames: Array<[string, string, ProductCategory]> = [
  ['CHS160 Bedside Crib', 'CHS160 床边婴儿床', 'Crib'],
  ['CHS201', 'CHS201', 'Crib'],
  ['CHS211', 'CHS211', 'Crib'],
  ['CHS205', 'CHS205', 'Crib'],
  ['Compact Fold', 'Compact Fold 轻便折叠车', 'Stroller'],
  ['CHS202', 'CHS202', 'Crib'],
  ['CHS301', 'CHS301', 'Stroller'],
  ['CHS406', 'CHS406', 'Stroller'],
  ['CHS601', 'CHS601', 'High Chair'],
  ['CHS602', 'CHS602', 'High Chair'],
  ['CHS603', 'CHS603', 'High Chair'],
  ['CHS718', 'CHS718', 'Accessories'],
  ['CHS803', 'CHS803', 'High Chair'],
  ['Stroller Board', '婴儿车踏板', 'Accessories'],
  ['CHS904 Rocker', 'CHS904 摇椅', 'Rocker'],
  ['Booster Seat', '增高座椅', 'High Chair'],
  ['Convertible Mama Bag', '多功能妈妈包', 'Accessories'],
  ['Sleep Nest', 'Sleep Nest 睡眠巢', 'Crib'],
  ['Buggy for Disabled Kids', '儿童辅助推车', 'Stroller'],
]

const productImages = ['show_img0.jpg', 'show_img1.jpg', 'show_img2.jpg', 'show_img3.jpg', 'show_img4.jpg', 'show_img5.jpg', 'show_img6.jpg', 'show_img7.jpg', 'show_img8.jpg', 'show_img9.jpg', 'show_img10.jpg', 'show_img11.jpg', 'show_img12.jpg', 'show_img17.jpg', 'show_img13.jpg', 'show_img14.jpg', 'show_img15.jpg', 'show_img16.jpg', 'show_img30.jpg']

export const products: Product[] = productNames.map(([enName, zhName, category], index) => {
  const imageName = productImages[index]
  const slug = enName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return {
    slug,
    model: enName.split(' ')[0],
    name: { en: enName, zh: zhName },
    category,
    image: `/media/catalog/products/${imageName}`,
    summary: {
      en: 'A catalog reference for a considered baby-care product family. Detailed specifications are available on request.',
      zh: '来自现有目录的产品参考。详细参数可按需提供。',
    },
    tags: [
      { en: category === 'Accessories' ? 'Accessory' : category, zh: category === 'Accessories' ? '配件' : category === 'Stroller' ? '婴儿车' : category === 'Crib' ? '婴儿床' : category === 'Rocker' ? '摇椅' : '餐椅' },
      { en: 'OEM / ODM', zh: 'OEM / ODM' },
    ],
    gallery: [`/media/catalog/products/${imageName}`],
    featured: index < 8,
  }
})

export const newsItems: NewsItem[] = [
  { slug: 'bedside-crib', date: '2021-06-01', title: { en: 'New bedside crib / co-sleeper', zh: '新款床边婴儿床 / 同床睡眠产品' }, excerpt: { en: 'A product note from the existing ComboKids news archive.', zh: '来自 ComboKids 现有新闻资料的产品记录。' }, image: '/media/catalog/news/ISO.jpg' },
  { slug: 'bsci-accreditation', date: '2020-12-01', title: { en: 'BSCI accreditation', zh: 'BSCI 认证' }, excerpt: { en: 'A recorded trust signal for international supply relationships.', zh: '面向国际供应合作的信任记录。' }, image: '/media/catalog/news/BSCI.jpg' },
  { slug: 'ccc-certification', date: '2018-06-01', title: { en: 'China Compulsory Certification / CCC', zh: '中国强制性产品认证 / CCC' }, excerpt: { en: 'Certification reference retained from the original site.', zh: '保留自原站的认证资料。' }, image: '/media/catalog/news/ccc.jpg' },
  { slug: 'fda-gmp', date: '2016-08-01', title: { en: 'FDA & GMP accreditation', zh: 'FDA 与 GMP 认证' }, excerpt: { en: 'A certification archive item for review during product conversations.', zh: '用于产品沟通时参考的认证资料。' }, image: '/media/catalog/news/FDA.jpg' },
]

export const faqs: FaqItem[] = [
  { question: { en: 'What products does the factory make?', zh: '工厂生产哪些产品？' }, answer: { en: 'The existing catalog covers strollers, cribs, rockers, high chairs, and related baby-care accessories.', zh: '现有目录涵盖婴儿车、婴儿床、摇椅、餐椅及相关婴童照护配件。' } },
  { question: { en: 'Can we order samples?', zh: '可以订购样品吗？' }, answer: { en: 'Yes. Please include the product model and destination market in your inquiry so the team can advise on the sample route.', zh: '可以。请在询盘中注明产品型号和目标市场，团队会提供样品路径。' } },
  { question: { en: 'What is the minimum order quantity?', zh: '最小起订量是多少？' }, answer: { en: 'MOQ varies by product family and customization. It should be confirmed for the selected model.', zh: 'MOQ 会根据产品家族和定制要求变化，需要针对具体型号确认。' } },
  { question: { en: 'Can we select different fabric colors?', zh: '可以选择不同的面料颜色吗？' }, answer: { en: 'Color and material options are discussed during the product brief and sample stage.', zh: '颜色和材料选项会在产品需求沟通和打样阶段确认。' } },
  { question: { en: 'What is the lead time for production?', zh: '生产交期是多少？' }, answer: { en: 'Lead time depends on the model, order quantity, and approval status. Contact the team for a current estimate.', zh: '交期取决于型号、订单数量和确认状态，请联系团队获取当前估算。' } },
  { question: { en: 'Do your products have safety certifications?', zh: '产品有安全认证吗？' }, answer: { en: 'The archive includes BSCI, CCC, FDA, ISO and related certification references. The applicable certification should be verified per model and market.', zh: '资料中包含 BSCI、CCC、FDA、ISO 等认证记录，实际适用认证需按型号和市场确认。' } },
]

export const milestones: Array<{ year: string; title: Localized; body: Localized }> = [
  { year: '2015', title: { en: 'First certification records', zh: '建立早期认证记录' }, body: { en: 'The archive begins with quality and market-access references.', zh: '资料从质量和市场准入相关记录开始。' } },
  { year: '2016', title: { en: 'FDA & GMP', zh: 'FDA 与 GMP' }, body: { en: 'A documented step toward more accountable product conversations.', zh: '面向更负责的产品沟通迈出一步。' } },
  { year: '2020', title: { en: 'BSCI accreditation', zh: 'BSCI 认证' }, body: { en: 'A trust signal retained from the original company archive.', zh: '保留自原始企业资料的信任信号。' } },
]

export function getLocalized(value: Localized, locale: Locale) {
  return value[locale]
}
