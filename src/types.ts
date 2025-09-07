export type TPost = {
  id: string // e.g. "post-1"
  featuredImage: {
    src: string
    alt: string
    width: number
    height: number
  }
  title: string
  handle: string
  excerpt: string
  date: string // ISO date string
  readingTime: number
  bookmarkCount: number
  bookmarked: boolean
  postType: string // e.g. "standard"
  status: string // e.g. "published"

  categories: {
    id: string // e.g. "category-1"
    name: string
    handle: string
  }[]
  videoUrl: string
  langue: 'ar' | 'fr'
}

export type TPostDetail = {
  source: string

  content: string
  tags: {
    id: string // e.g. "category-1"
    name: string
    handle: string
  }[]
} & TPost

export interface CustomLink {
  label: string
  href: string
  targetBlank?: boolean
}

export const categoriesFr = new Map([
  ['telecoms-algerie', { name: 'Télécoms / TIC', code: 82 }],
  ['sante-algerie', { name: 'Santé', code: 76 }],
  ['sport-algerie', { name: 'Sport', code: 80 }],
  ['auto-algerie', { name: 'Automobile / Transport', code: 78 }],
  ['economie-algerie', { name: 'Economie', code: 74 }],
  ['info-algerie', { name: 'Info', code: 72 }],
  ['fibladi_plus', { name: 'Fibladi +', code: 2 }],
  ['dernieres-actualites', { name: 'Dernières News', code: 2 }],
])

export const homeCategoriesFR = new Map([
  ['telecoms-tic', { name: 'Télécoms / TIC', code: 82 }],
  ['sante', { name: 'Santé', code: 76 }],
  ['sport', { name: 'Sport', code: 80 }],
  ['automobile-transport', { name: 'Automobile / Transport', code: 78 }],
  ['economie', { name: 'Economie', code: 74 }],
  ['fibladiplus', { name: 'Fibladi +', code: 2 }],
  ['home', { name: 'Accueil', code: 2 }],
])

export const categoriesAr = new Map([
  ['التكنولوجيا-و-الاتصالات-الجزائر', { name: 'تكنولوجيا و علوم', code: 56 }],
  ['الصحة-الجزائر', { name: 'صحة', code: 58 }],
  ['الرياضة-الجزائر', { name: 'رياضة', code: 64 }],
  ['النقل-السيارات-الجزائر', { name: 'نقل و سيارات', code: 60 }],
  ['الاقتصاد-الجزائر', { name: 'اقتصاد', code: 54 }],
  ['أخبار-الجزائر', { name: 'أخبار', code: 48 }],
  ['في-بلادي', { name: '+ في بلادي', code: 1 }],
  ['آخر-الأخبار', { name: 'آخر أخبار الصحافة', code: 1 }],
  ['trending', { name: 'ترند، الأكثر رواجًا في 24 ساعة الأخيرة', code: 1 }],
])

export const homeCategoriesAr = new Map([
  ['تكنولوجيا-و-علوم', { name: 'تكنولوجيا و علوم', code: 56 }],
  ['صحة', { name: 'صحة', code: 58 }],
  ['رياضة', { name: 'رياضة', code: 64 }],
  ['نقل-و-سيارات', { name: 'نقل و سيارات', code: 60 }],
  ['اقتصاد', { name: 'اقتصاد', code: 54 }],
  ['plus', { name: '+ في بلادي', code: 1 }],
  ['homeAr', { name: 'Accueil', code: 1 }],
])

export const categoriesByCodeFr = new Map([
  [72, { name: 'Info', handel: 'info-algerie' }],
  [74, { name: 'Economie', handel: 'economie-algerie' }],

  [76, { name: 'Santé', handel: 'sante-algerie' }],
  [78, { name: 'Automobile / Transport', handel: 'auto-algerie' }],
  [80, { name: 'Sport', handel: 'sport-algerie' }],
  [82, { name: 'Télécoms / TIC', handel: 'telecoms-algerie' }],

  [48, { name: 'أخبار', handel: 'أخبار-الجزائر' }],
  [54, { name: 'اقتصاد', handel: 'الاقتصاد-الجزائر' }],
  [56, { name: 'تكنولوجيا و علوم', handel: 'التكنولوجيا-و-الاتصالات-الجزائر' }],
  [58, { name: 'صحة', handel: 'الصحة-الجزائر' }],
  [60, { name: 'نقل و سيارات', handel: 'النقل-السيارات-الجزائر' }],
  [64, { name: 'رياضة', handel: 'الرياضة-الجزائر' }],
])

export const trendingFr = new Map([
  [
    'trending',
    { name: 'Trending, les plus populaires des denières 24 heures', code: 2 },
  ],
  [
    'trending-6hours',
    { name: 'Trending, les plus populaires des 6 dernières heures', code: 2 },
  ],
  [
    'trending-lasthours',
    { name: 'Trending, les plus populaires de la dernière heure', code: 2 },
  ],
  [
    'trending-7days',
    { name: 'Trending, les plus populaires des 7 derniers jours', code: 2 },
  ],
  [
    'trending-30days',
    { name: 'Trending, les plus populaires des 30 derniers jours', code: 2 },
  ],
])

export const categories = new Map([
  ...categoriesFr,
  ...homeCategoriesFR,
  ...categoriesAr,
  ...homeCategoriesAr,
  ...trendingFr,
])

export interface PrayerTimings {
  Fajr: string
  Sunrise: string
  Dhuhr: string
  Asr: string
  Maghrib: string
  Isha: string
}

export interface PrayerData {
  timings: PrayerTimings
  date: {
    readable: string
    hijri: {
      date: string
      format: string
      day: string
      weekday: {
        en: string
        ar: string
      }
      month: {
        number: number
        en: string
        ar: string
      }
      year: string
      designation: {
        abbreviated: string
        expanded: string
      }
    }
  }
  meta: {
    latitude: number
    longitude: number
    timezone: string
    method: {
      id: number
      name: string
      params: {
        Fajr: number
        Isha: number
      }
    }
    latitudeAdjustmentMethod: string
    midnightMode: string
    school: string
    offset: {
      [key: string]: number
    }
  }
}

export interface ApiResponse {
  code: number
  status: string
  data: PrayerData
}
