import type { Localized } from './config'
import type { Category } from './i18n'

export type Product = {
  slug: string
  name: string
  brand: string
  category: Category
  subtitle: Localized
  description: Localized
  keywords: Localized
  specifications: ReadonlyArray<{ label: Localized; value: Localized }>
  manufacturerUrl: string
  example: true
}

const local = (fr: string, en: string, ar: string): Localized => ({ fr, en, ar })
const invariant = (value: string) => local(value, value, value)
const display = local('Écran', 'Display', 'الشاشة')
const chip = local('Puce', 'Chip', 'الشريحة')
const camera = local('Appareil principal', 'Main camera', 'الكاميرا الرئيسية')
const port = local('Connecteur', 'Connector', 'الموصل')
const power = local('Puissance maximale', 'Maximum power', 'القدرة القصوى')
const connectivity = local('Connectivité', 'Connectivity', 'الاتصال')
const noise = local('Réduction de bruit', 'Noise cancellation', 'إلغاء الضوضاء')
const active = local('Active', 'Active', 'نشط')

export const products: readonly Product[] = [
  {
    slug: 'iphone-15-pro', name: 'iPhone 15 Pro', brand: 'Apple', category: 'smartphones', example: true,
    subtitle: local('A17 Pro · Finition titane', 'A17 Pro · Titanium finish', 'شريحة A17 Pro وهيكل من التيتانيوم'),
    description: local('Un iPhone de 6,1 pouces doté d’un boîtier en titane, de la puce A17 Pro et d’un appareil photo principal de 48 Mpx.', 'A 6.1-inch iPhone with a titanium enclosure, A17 Pro chip and a 48 MP main camera.', 'هاتف آيفون بشاشة 6.1 بوصة وهيكل من التيتانيوم وشريحة A17 Pro وكاميرا رئيسية بدقة 48 ميغابكسل.'),
    keywords: local('téléphone mobile iphone apple titane', 'phone mobile iphone apple titanium', 'آيفون ايفون ابل أبل هاتف تيتانيوم'),
    specifications: [
      { label: display, value: local('Super Retina XDR · 6,1 pouces', '6.1-inch Super Retina XDR', 'Super Retina XDR، بقياس 6.1 بوصة') },
      { label: chip, value: invariant('A17 Pro') },
      { label: camera, value: local('48 Mpx', '48 MP', '48 ميغابكسل') },
      { label: port, value: invariant('USB-C') },
    ], manufacturerUrl: 'https://support.apple.com/en-us/111829',
  },
  {
    slug: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', brand: 'Samsung', category: 'smartphones', example: true,
    subtitle: local('Écran 6,8″ · S Pen intégré', '6.8″ display · Built-in S Pen', 'شاشة 6.8 بوصة وقلم S Pen مدمج'),
    description: local('Ce Galaxy associe un grand écran AMOLED, un stylet S Pen intégré et un capteur photo principal de 200 Mpx.', 'This Galaxy pairs a large AMOLED display with a built-in S Pen and a 200 MP main camera.', 'يجمع هذا الهاتف من سامسونج بين شاشة AMOLED كبيرة وقلم S Pen مدمج وكاميرا رئيسية بدقة 200 ميغابكسل.'),
    keywords: local('téléphone mobile samsung stylet android', 'phone mobile samsung stylus android', 'سامسونج سامسونغ جالاكسي غالاكسي هاتف أندرويد'),
    specifications: [
      { label: display, value: local('Dynamic AMOLED 2X · 6,8 pouces', '6.8-inch Dynamic AMOLED 2X', 'Dynamic AMOLED 2X، بقياس 6.8 بوصة') },
      { label: chip, value: invariant('Snapdragon 8 Gen 3 for Galaxy') },
      { label: camera, value: local('200 Mpx', '200 MP', '200 ميغابكسل') },
      { label: local('Stylet', 'Stylus', 'القلم'), value: local('S Pen intégré', 'Built-in S Pen', 'S Pen مدمج') },
    ], manufacturerUrl: 'https://www.samsung.com/ca/business/smartphones/galaxy-s/galaxy-s24-ultra-titanium-blue-256gb-sm-s928wlbexac/',
  },
  {
    slug: 'airpods-pro-2', name: 'AirPods Pro 2', brand: 'Apple', category: 'audio', example: true,
    subtitle: local('Réduction de bruit active', 'Active noise cancellation', 'إلغاء نشط للضوضاء'),
    description: local('Des écouteurs intra-auriculaires avec la puce H2, la réduction de bruit active et un boîtier de charge MagSafe USB-C.', 'In-ear wireless earbuds with the H2 chip, active noise cancellation and a USB-C MagSafe charging case.', 'سماعات لاسلكية داخل الأذن مع شريحة H2 وإلغاء نشط للضوضاء وعلبة شحن MagSafe بمنفذ USB-C.'),
    keywords: local('écouteur audio sans fil air pods apple bluetooth', 'wireless headphones earphones air pods apple bluetooth', 'سماعة سماعات ايربودز اير بودز أبل بلوتوث'),
    specifications: [{ label: chip, value: invariant('Apple H2') }, { label: noise, value: active }, { label: connectivity, value: invariant('Bluetooth 5.3') }, { label: port, value: invariant('USB-C') }],
    manufacturerUrl: 'https://support.apple.com/en-us/111834',
  },
  {
    slug: 'apple-watch-series-9', name: 'Apple Watch Series 9', brand: 'Apple', category: 'watches', example: true,
    subtitle: local('Écran Retina toujours activé', 'Always-On Retina display', 'شاشة Retina تعمل دائماً'),
    description: local('Une montre connectée avec la puce S9 et un écran Retina toujours activé. Le modèle existe en boîtiers de 41 et 45 mm.', 'A smartwatch with the S9 chip and an Always-On Retina display. The model comes in 41 mm and 45 mm case sizes.', 'ساعة ذكية بشريحة S9 وشاشة Retina تعمل دائماً. يأتي الطراز بهيكل مقاس 41 أو 45 ملم.'),
    keywords: local('montre connectée sport apple watch', 'watch wearable apple watch', 'ساعة ساعات ابل أبل واتش'),
    specifications: [
      { label: display, value: local('Retina LTPO OLED toujours activé', 'Always-On Retina LTPO OLED', 'Retina LTPO OLED تعمل دائماً') },
      { label: chip, value: invariant('S9 SiP') },
      { label: local('Tailles de boîtier', 'Case sizes', 'مقاسات الهيكل'), value: local('41 ou 45 mm', '41 or 45 mm', '41 أو 45 ملم') },
    ], manufacturerUrl: 'https://support.apple.com/en-us/111833',
  },
  {
    slug: 'pixel-8', name: 'Pixel 8', brand: 'Google', category: 'smartphones', example: true,
    subtitle: local('Écran Actua · Google Tensor G3', 'Actua display · Google Tensor G3', 'شاشة Actua وشريحة Google Tensor G3'),
    description: local('Un smartphone Google doté d’un écran Actua de 6,2 pouces, d’une puce Tensor G3 et d’un appareil photo principal de 50 Mpx.', 'A Google smartphone with a 6.2-inch Actua display, a Tensor G3 chip and a 50 MP main camera.', 'هاتف من غوغل بشاشة Actua بقياس 6.2 بوصة وشريحة Tensor G3 وكاميرا رئيسية بدقة 50 ميغابكسل.'),
    keywords: local('téléphone mobile google pixel android', 'phone mobile google pixel android', 'بيكسل بكسل جوجل غوغل هاتف أندرويد'),
    specifications: [
      { label: display, value: local('Actua · 6,2 pouces', '6.2-inch Actua', 'Actua، بقياس 6.2 بوصة') },
      { label: chip, value: invariant('Google Tensor G3') },
      { label: camera, value: local('50 Mpx', '50 MP', '50 ميغابكسل') },
    ], manufacturerUrl: 'https://support.google.com/pixelphone/answer/7158570?hl=en',
  },
  {
    slug: 'galaxy-buds2-pro', name: 'Galaxy Buds2 Pro', brand: 'Samsung', category: 'audio', example: true,
    subtitle: local('Son sans fil · Bluetooth 5.3', 'Wireless audio · Bluetooth 5.3', 'صوت لاسلكي بتقنية Bluetooth 5.3'),
    description: local('Des écouteurs sans tige avec réduction de bruit active et Bluetooth 5.3, accompagnés d’un boîtier de charge compact.', 'Stemless earbuds with active noise cancellation, Bluetooth 5.3 and a compact charging case.', 'سماعات لاسلكية من سامسونج بتصميم بلا ساق، تدعم إلغاء الضوضاء النشط وتقنية Bluetooth 5.3، مع علبة شحن مدمجة.'),
    keywords: local('écouteur samsung sans fil audio bluetooth buds 2', 'wireless samsung headphones earphones bluetooth buds 2', 'سامسونج سماعة سماعات جالاكسي بودز بلوتوث'),
    specifications: [
      { label: noise, value: active }, { label: connectivity, value: invariant('Bluetooth 5.3') },
      { label: local('Résistance des écouteurs à l’eau', 'Earbud water resistance', 'مقاومة السماعات للماء'), value: invariant('IPX7') },
    ], manufacturerUrl: 'https://www.samsung.com/ca/audio-sound/galaxy-buds/galaxy-buds2-pro-graphite-sm-r510nzaaxac/',
  },
  {
    slug: 'magsafe-charger', name: 'MagSafe Charger', brand: 'Apple', category: 'charging', example: true,
    subtitle: local('Charge magnétique sans fil', 'Magnetic wireless charging', 'شحن مغناطيسي لاسلكي'),
    description: local('Le chargeur magnétique Apple A2140 s’aligne sur les iPhone compatibles. La puissance dépend de l’appareil et de l’adaptateur secteur utilisé.', 'Apple’s A2140 magnetic charger aligns with compatible iPhones. Charging power varies by device and power adapter.', 'يتمركز شاحن Apple المغناطيسي A2140 على هواتف آيفون المتوافقة. تختلف قدرة الشحن حسب الهاتف ومحوّل الطاقة المستخدم.'),
    keywords: local('chargeur apple magsafe magnétique sans fil', 'charger apple wireless magnetic magsafe', 'شاحن شواحن ماج سيف مغناطيسي لاسلكي أبل'),
    specifications: [
      { label: local('Référence', 'Model number', 'رقم الطراز'), value: invariant('A2140') },
      { label: power, value: local('Jusqu’à 15 W selon la configuration', 'Up to 15 W with a compatible setup', 'حتى 15 واط مع التجهيزات المتوافقة') },
      { label: port, value: invariant('USB-C') },
    ], manufacturerUrl: 'https://support.apple.com/en-asia/105047',
  },
  {
    slug: 'anker-nano-30w', name: 'Anker 511 Nano 3', brand: 'Anker', category: 'charging', example: true,
    subtitle: local('Chargeur USB-C · 30 W', 'USB-C charger · 30 W', 'شاحن USB-C بقدرة 30 واط'),
    description: local('Un adaptateur secteur compact doté d’un port USB-C et d’une puissance de sortie maximale de 30 W. Le type de prise varie selon la région.', 'A compact power adapter with one USB-C port and a maximum output of 30 W. Plug type varies by region.', 'محوّل طاقة مدمج بمنفذ USB-C واحد وقدرة تصل إلى 30 واط. يختلف شكل القابس حسب المنطقة.'),
    keywords: local('chargeur adaptateur anker usb c 30w', 'charger adapter anker usb c 30w', 'أنكر انكر شاحن شواحن محول يو اس بي'),
    specifications: [
      { label: local('Référence', 'Model number', 'رقم الطراز'), value: invariant('A2147') },
      { label: power, value: local('30 W', '30 W', '30 واط') },
      { label: port, value: invariant('USB-C') },
    ], manufacturerUrl: 'https://service.anker.com/product-description/a085g000004zRHdAAM/anker-511-charger-nano-3-30w',
  },
]

export const brands = [...new Set(products.map(product => product.brand))].sort()
export const mediaPath = (slug: string, variant = '') => `/media/${slug}${variant}.webp`
