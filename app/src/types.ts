export type Locale = 'en' | 'zh'

export type ProductCategory = 'Stroller' | 'Crib' | 'Rocker' | 'High Chair' | 'Accessories'

export type Localized = {
  en: string
  zh: string
}

export type Product = {
  slug: string
  model: string
  name: Localized
  category: ProductCategory
  image: string
  summary: Localized
  tags: Localized[]
  gallery: string[]
  featured?: boolean
}

export type NewsItem = {
  slug: string
  date: string
  title: Localized
  excerpt: Localized
  image?: string
}

export type FaqItem = {
  question: Localized
  answer: Localized
}

export type InquiryFormData = {
  name: string
  company: string
  country: string
  email: string
  product: string
  quantity: string
  message: string
  consent: boolean
}
