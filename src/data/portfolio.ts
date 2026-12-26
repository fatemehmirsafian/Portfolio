export type Language = "fa" | "en";

export type ProjectCategory = "architecture" | "villa" | "facade" | "interior";

export type LocalizedText = {
  fa: string;
  en: string;
};

export type ExpertiseItem = {
  id: ProjectCategory;
  index: string;
  icon: "compass" | "building" | "sofa" | "home";
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
};

export type ProjectItem = {
  id: string;
  index: string;
  title: LocalizedText;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  location: LocalizedText;
  year: string;
  area: LocalizedText;
  status: LocalizedText;
  image: string;
  /** Controls natural masonry frame ratio to match each render without harsh cropping */
  aspect: "landscape" | "portrait" | "standard";
  summary: LocalizedText;
  materials: LocalizedText[];
  deliverables: LocalizedText[];
  featured?: boolean;
};

export const SITE_CONFIG = {
  /**
   * Form submission endpoint (optional):
   * - Formspree: paste your form URL e.g. "https://formspree.io/f/xxxxxxxx"
   * - Web3Forms: leave formspreeEndpoint empty and paste your key below
   */
  formspreeEndpoint: "",
  web3formsAccessKey: "",
};

export const PROFILE = {
  name: {
    fa: "فاطمه میرصفیان",
    en: "Fatemeh Mirsafian",
  },
  monogram: "FM",
  studioTag: {
    fa: "استودیو معماری و طراحی فضایی",
    en: "Architectural & Spatial Design Studio",
  },
  roleHeadline: {
    fa: "خلق فضاهایی ماندگار در تلاقی نور، مصالح و آرامش",
    en: "Crafting timeless spaces where light, matter, and stillness converge",
  },
  /** Sample hero intro — edit anytime */
  heroLead: {
    fa: "طراحی معماری معاصر، نماهای شاخص شهری، فضاهای داخلی مینیمال و ویلاهای خصوصی با رویکردی دقیق، زمینه‌گرا و متمرکز بر کیفیت تجربه زیسته.",
    en: "Contemporary architecture, sculptural urban facades, refined minimalist interiors, and bespoke private villas shaped with precision and quiet luxury.",
  },
  specializations: [
    { fa: "معماری", en: "Architecture" },
    { fa: "طراحی نما", en: "Facade Design" },
    { fa: "طراحی داخلی", en: "Interior Design" },
    { fa: "طراحی ویلا", en: "Villa Design" },
  ] as LocalizedText[],
  /** Sample biography — edit anytime */
  bioTitle: {
    fa: "معماری به‌مثابه هنرِ سکوت، تناسب و جزئیات دقیق",
    en: "Architecture as the quiet discipline of proportion, shadow, and craft",
  },
  bioParagraphs: [
    {
      fa: "فاطمه میرصفیان معمار و طراح فضایی با تمرکز بر طراحی معماری مسکونی، طراحی نما، معماری داخلی و ویلاهای مدرن است. در هر پروژه، فرم و عملکرد با احترام به بستر، اقلیم، نور طبیعی و بافت مصالح اصیل مانند سنگ، چوب، بتن اکسپوز و فلزات برنزی در هم می‌آمیزند.",
      en: "Fatemeh Mirsafian is an architect and spatial designer focused on contemporary residential architecture, sculptural facades, minimalist interiors, and private villas. Each project balances clarity of form with context, daylight, and honest tactile materials such as basalt, travertine, timber, and bronze.",
    },
    {
      fa: "از نخستین کانسپت و نقشه‌های فاز یک و دو تا نظارت بر جزئیات اجرایی، هدف ما خلق فضاهایی است که گذر زمان بر اصالت و زیبایی آن‌ها نیفزاید که هیچ، بلکه کیفیت زندگی ساکنان را هر روز ارتقا دهد. (این متن نمونه است و می‌توانید به‌سادگی در فایل src/data/portfolio.ts آن را ویرایش کنید.)",
      en: "From initial concept studies and schematic drafting through detailed technical documentation and site refinement, every decision aims to elevate everyday living with enduring calm. (Sample copy — easily editable in src/data/portfolio.ts.)",
    },
  ] as LocalizedText[],
  quote: {
    fa: "«جزئیات، جزئیات نیستند؛ آن‌ها خودِ معماری را می‌سازند.»",
    en: "“Elegance is born when every structural line serves light, silence, and human ritual.”",
  },
  /** Sample metrics — edit anytime */
  stats: [
    { value: "8+", label: { fa: "سال تجربه طراحی و اجرا", en: "Years of Experience" } },
    { value: "35+", label: { fa: "پروژه مسکونی و ویلایی", en: "Projects Designed" } },
    { value: "4", label: { fa: "حوزه تخصصی معماری", en: "Core Disciplines" } },
    { value: "100%", label: { fa: "طراحی اختصاصی و سفارشی", en: "Bespoke Approach" } },
  ],
  heroImage: "/images/villa-lavasan.jpg",
  heroCoordinates: "35.8185° N, 51.6305° E",
  contact: {
    email: "fatememirsafian@outlook.com",
    phoneDisplay: "+98 903 821 2766",
    phoneHref: "tel:+989038212766",
    whatsappHref: "https://wa.me/989038212766",
    linkedinHref: "https://www.linkedin.com/in/fatemeh-mirsafian-807435219",
    /** Add your Instagram URL and handle when ready */
    instagramHref: "",
    instagramHandle: "@fatemehmirsafian.arch",
    /** Editable city & country */
    city: {
      fa: "تهران، ایران",
      en: "Tehran, Iran",
    },
  },
};

export const EXPERTISE: ExpertiseItem[] = [
  {
    id: "architecture",
    index: "01",
    icon: "compass",
    title: { fa: "معماری", en: "Architecture" },
    subtitle: { fa: "طراحی کانسپت تا فاز دو", en: "Concept to Construction Docs" },
    description: {
      fa: "طراحی جامع ساختمان‌های مسکونی، بوتیک و فرهنگی با درک عمیق از اقلیم، سازه، سیرکولاسیون فضایی و هماهنگی کامل با بستر شهری.",
      en: "Holistic residential, boutique, and cultural architecture driven by site topography, daylight geometry, structural honesty, and spatial flow.",
    },
    deliverables: [
      { fa: "مطالعات کانسپت و سایت", en: "Site & Concept Studies" },
      { fa: "نقشه‌های فاز یک و دو", en: "Architectural Documentation" },
      { fa: "مدل‌سازی سه‌بعدی و رندر", en: "3D Visualization & BIM" },
    ],
  },
  {
    id: "facade",
    index: "02",
    icon: "building",
    title: { fa: "طراحی نما", en: "Facade Design" },
    subtitle: { fa: "پوسته معاصر و هویت بصری", en: "Architectural Envelopes" },
    description: {
      fa: "خلق نماهای مدرن و ماندگار با ترکیب هوشمندانه سنگ، آجر دست‌ساز، چوب ترمو، شیشه و لوورهای برنزی همراه با طراحی نورپردازی شبانه.",
      en: "Expressive urban facades pairing natural stone, handmade brick, timber, glazing, and anodized bronze louvers with curated twilight lighting.",
    },
    deliverables: [
      { fa: "ریتم، تناسبات و مصالح", en: "Material & Rhythm Studies" },
      { fa: "جزئیات اجرایی نما", en: "Envelope Detailing" },
      { fa: "سناریوی نورپردازی شب", en: "Night Lighting Concepts" },
    ],
  },
  {
    id: "interior",
    index: "03",
    icon: "sofa",
    title: { fa: "طراحی داخلی", en: "Interior Design" },
    subtitle: { fa: "آرامش مینیمال و لوکس", en: "Minimalist Luxury Interiors" },
    description: {
      fa: "طراحی دقیق فضاهای داخلی مسکونی و پنت‌هاوس با تمرکز بر نور مخفی، کابینت‌کاری سفارشی، بافت‌های طبیعی و انتخاب مبلمان هماهنگ.",
      en: "Tailored interiors and penthouses emphasizing concealed linear lighting, bespoke millwork, tactile surfaces, and curated furniture compositions.",
    },
    deliverables: [
      { fa: "پالت رنگ و مصالح داخلی", en: "FF&E & Material Boards" },
      { fa: "طراحی نور و سقف کاذب", en: "Lighting & Ceiling Plans" },
      { fa: "جزئیات نجاری و دکوراسیون", en: "Bespoke Millwork Details" },
    ],
  },
  {
    id: "villa",
    index: "04",
    icon: "home",
    title: { fa: "طراحی ویلا", en: "Villa Design" },
    subtitle: { fa: "پیوند معماری و طبیعت", en: "Landscape-Integrated Living" },
    description: {
      fa: "طراحی ویلاهای کوهستانی و ساحلی با کنسول‌های شاخص، پنجره‌های تمام‌قد، استخرهای بی‌نهایت و طراحی محوطه یکپارچه برای تجربه‌ای آرام و منحصربه‌فرد.",
      en: "Mountain and coastal residences crafted with cantilevered planes, expansive glazing, infinity pools, and serene courtyard landscapes.",
    },
    deliverables: [
      { fa: "جانمایی ویلا و محوطه‌سازی", en: "Masterplan & Landscape" },
      { fa: "طراحی استخر و تراس‌ها", en: "Pool & Terrace Architecture" },
      { fa: "یکپارچگی داخلی و خارجی", en: "Indoor–Outdoor Integration" },
    ],
  },
];

/**
 * Sample portfolio projects.
 * To replace with your real projects:
 * 1. Drop your image files into `public/images/`
 * 2. Update the fields and `image` path below (e.g., "/images/my-villa.jpg")
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "villa-lavasan",
    index: "01",
    title: { fa: "ویلای کوهستانی لواسان", en: "Lavasan Ridge Villa" },
    category: "villa",
    categoryLabel: { fa: "طراحی ویلا", en: "Villa Design" },
    location: { fa: "لواسان، تهران", en: "Lavasan, Tehran" },
    year: "2025",
    area: { fa: "۶۴۰ مترمربع", en: "640 m²" },
    status: { fa: "پروژه نمونه • طراحی نهایی", en: "Sample • Completed Design" },
    image: "/images/villa-lavasan.jpg",
    aspect: "landscape",
    featured: true,
    summary: {
      fa: "ویلایی با کنسول‌های افقی بتن اکسپوز ذغالی و سنگ بازالت تیره که با سقف چوب سدر گرم و استخر بی‌نهایت، منظره کوهستان‌های لواسان را در انعکاس شبانه خود جای می‌دهد.",
      en: "A cantilevered modern mountain residence rendered in dark basalt, board-formed charcoal concrete, and warm oiled cedar soffits, anchored by a frameless infinity pool mirroring the twilight ridge.",
    },
    materials: [
      { fa: "سنگ بازالت تیره", en: "Dark Basalt" },
      { fa: "بتن اکسپوز ذغالی", en: "Charcoal Concrete" },
      { fa: "چوب سدر طبیعی", en: "Oiled Cedar" },
      { fa: "شیشه تمام‌قد کم‌آهن", en: "Low-Iron Glazing" },
    ],
    deliverables: [
      { fa: "معماری و سازه کانسپچوال", en: "Full Villa Architecture" },
      { fa: "محوطه‌سازی و استخر", en: "Landscape & Pool Design" },
      { fa: "طراحی نورپردازی نما", en: "Twilight Lighting Plan" },
    ],
  },
  {
    id: "facade-zafaranieh",
    index: "02",
    title: { fa: "نمای اُبسیدین زعفرانیه", en: "Zafaranieh Obsidian Facade" },
    category: "facade",
    categoryLabel: { fa: "طراحی نما", en: "Facade Design" },
    location: { fa: "زعفرانیه، تهران", en: "Zafaranieh, Tehran" },
    year: "2025",
    area: { fa: "۱,۸۵۰ مترمربع", en: "1,850 m²" },
    status: { fa: "پروژه نمونه • اجرایی", en: "Sample • Under Construction" },
    image: "/images/facade-zafaranieh.jpg",
    aspect: "portrait",
    featured: true,
    summary: {
      fa: "پوسته مسکونی معاصر با ستون‌های سنگی تراورتن تیره، لوورهای عمودی برنز آنودایزشده و تراس‌های سبز عمیق که حریم خصوصی و بازی نور در طول شبانه‌روز را متعادل می‌سازد.",
      en: "A vertical residential facade composed of honed dark travertine piers, slender anodized bronze fins, and recessed planted loggias balancing privacy, thermal comfort, and dramatic night illumination.",
    },
    materials: [
      { fa: "تراورتن هوند تیره", en: "Honed Dark Travertine" },
      { fa: "لوور برنز آنودایز", en: "Anodized Bronze Fins" },
      { fa: "فلاورباکس سبز", en: "Integrated Planters" },
      { fa: "کرتین‌وال گرم", en: "Bronze Curtain Wall" },
    ],
    deliverables: [
      { fa: "طراحی پوسته و تراس‌ها", en: "Facade Envelope Design" },
      { fa: "نقشه‌های دیتیل اجرایی", en: "Shop & Detail Drawings" },
      { fa: "طراحی نورپردازی معماری", en: "Architectural Lighting" },
    ],
  },
  {
    id: "interior-elahieh",
    index: "03",
    title: { fa: "دکوراسیون پنت‌هاوس الهیه", en: "Elahieh Penthouse Salon" },
    category: "interior",
    categoryLabel: { fa: "طراحی داخلی", en: "Interior Design" },
    location: { fa: "الهیه، تهران", en: "Elahieh, Tehran" },
    year: "2024",
    area: { fa: "۴۲۰ مترمربع", en: "420 m²" },
    status: { fa: "پروژه نمونه • اجرا شده", en: "Sample • Built" },
    image: "/images/interior-elahieh.jpg",
    aspect: "landscape",
    featured: true,
    summary: {
      fa: "نشیمن دوبلکس مینیمال با دیوار شومینه یکپارچه از سنگ تراورتن سیلور، پانل‌های چوب بلوط دودی، نرده برنزی معلق و نورپردازی خطی گرم در تقابل با چشم‌انداز شفق تهران.",
      en: "A serene double-height penthouse living salon defined by a monolithic silver travertine fireplace, fluted smoked oak millwork, a champagne-bronze floating stair, and soft recessed cove light.",
    },
    materials: [
      { fa: "تراورتن سیلور بوک‌مچ", en: "Silver Travertine" },
      { fa: "چوب بلوط دودی", en: "Smoked Oak" },
      { fa: "برنز برس‌خورده", en: "Brushed Bronze" },
      { fa: "سنگ اُبسیدین مات", en: "Honed Obsidian Marble" },
    ],
    deliverables: [
      { fa: "طراحی داخلی کامل", en: "Interior Architecture" },
      { fa: "جزئیات پله و شومینه", en: "Stair & Hearth Detailing" },
      { fa: "انتخاب مبلمان و نور", en: "FF&E & Lighting Curation" },
    ],
  },
  {
    id: "facade-niavaran",
    index: "04",
    title: { fa: "نمای آجری نیاوران", en: "Niavaran Monolith Facade" },
    category: "facade",
    categoryLabel: { fa: "طراحی نما", en: "Facade Design" },
    location: { fa: "نیاوران، تهران", en: "Niavaran, Tehran" },
    year: "2023",
    area: { fa: "۱,۲۴۰ مترمربع", en: "1,240 m²" },
    status: { fa: "پروژه نمونه • اجرا شده", en: "Sample • Built" },
    image: "/images/facade-niavaran.jpg",
    aspect: "portrait",
    summary: {
      fa: "ترکیب مدرن آجر مشبک دست‌ساز ذغالی با احجام سنگ اسلیت تیره و سقف‌های چوبی داخل ایوان‌ها، با نورپردازی خطی ملایم که بافت آجر را در ساعات گرگ‌ومیش برجسته می‌کند.",
      en: "A contemporary boutique facade layering handmade dark charcoal brick screens with honed black slate volumes, timber-lined loggias, and warm vertical bronze grazing lights.",
    },
    materials: [
      { fa: "آجر دست‌ساز ذغالی", en: "Charcoal Brick Screen" },
      { fa: "سنگ اسلیت مشکی", en: "Honed Black Slate" },
      { fa: "سقف ترمووود", en: "Thermo-Wood Soffits" },
    ],
    deliverables: [
      { fa: "طراحی پوسته و شبکه‌ها", en: "Brick Screen Geometry" },
      { fa: "جزئیات اتصال و نور", en: "Fixing & Lighting Specs" },
    ],
  },
  {
    id: "villa-caspian",
    index: "05",
    title: { fa: "ویلای افق خزر", en: "Caspian Horizon Villa" },
    category: "villa",
    categoryLabel: { fa: "طراحی ویلا", en: "Villa Design" },
    location: { fa: "سیسنگان، مازندران", en: "Sisangan, Mazandaran" },
    year: "2024",
    area: { fa: "۵۱۰ مترمربع", en: "510 m²" },
    status: { fa: "پروژه نمونه • فاز دو", en: "Sample • Detailed Design" },
    image: "/images/villa-caspian.jpg",
    aspect: "standard",
    summary: {
      fa: "ویلای ساحلی مدرن در میان درختان سرو با تراس‌های عمیق سایه‌انداز، چوب تیک مقاوم در برابر رطوبت و استخر کشیده آینه‌ای که آسمان غروب خزر را منعکس می‌کند.",
      en: "A tranquil coastal retreat framed by tall cypress trees, featuring deep cantilevered shading terraces, warm teakwood cladding, and a serene lap pool mirroring golden dusk.",
    },
    materials: [
      { fa: "بتن اکسپوز اقلیمی", en: "Architectural Concrete" },
      { fa: "چوب تیک طبیعی", en: "Natural Teakwood" },
      { fa: "سنگ اسلیت خاکستری", en: "Dark Coastal Slate" },
    ],
    deliverables: [
      { fa: "طراحی معماری ویلا", en: "Villa Architecture" },
      { fa: "طراحی محوطه ساحلی", en: "Courtyard & Landscape" },
    ],
  },
  {
    id: "interior-fereshteh",
    index: "06",
    title: { fa: "آشپزخانه و ناهارخوری فرشته", en: "Fereshteh Dining Suite" },
    category: "interior",
    categoryLabel: { fa: "طراحی داخلی", en: "Interior Design" },
    location: { fa: "فرشته، تهران", en: "Fereshteh, Tehran" },
    year: "2024",
    area: { fa: "۱۱۵ مترمربع", en: "115 m²" },
    status: { fa: "پروژه نمونه • اجرا شده", en: "Sample • Built" },
    image: "/images/interior-fereshteh.jpg",
    aspect: "portrait",
    summary: {
      fa: "فضای ناهارخوری و آشپزخانه اوپن با جزیره یکپارچه سنگ مرمر سیاه شیاردار، چراغ آویز برنزی مجسمه‌ای و کابینت‌های تمام‌قد گردوی دودی با نیچ‌های نورپردازی‌شده.",
      en: "A moody minimalist dining suite centered around a fluted black marble island, sculpted brushed-gold linear pendant, and floor-to-ceiling smoked walnut cabinetry with lit display niches.",
    },
    materials: [
      { fa: "مرمر سیاه شیاردار", en: "Fluted Black Marble" },
      { fa: "چوب گردوی دودی", en: "Smoked Walnut" },
      { fa: "آویز برنز مات", en: "Brushed Gold Brass" },
    ],
    deliverables: [
      { fa: "طراحی آشپزخانه اختصاصی", en: "Bespoke Kitchen Design" },
      { fa: "جزئیات نورپردازی داخلی", en: "Task & Ambient Lighting" },
    ],
  },
  {
    id: "arch-darband",
    index: "07",
    title: { fa: "گالری و پاویون دربند", en: "Darband Gallery Pavilion" },
    category: "architecture",
    categoryLabel: { fa: "معماری", en: "Architecture" },
    location: { fa: "دربند، تهران", en: "Darband, Tehran" },
    year: "2023",
    area: { fa: "۹۸۰ مترمربع", en: "980 m²" },
    status: { fa: "پروژه نمونه • کانسپت", en: "Sample • Concept Study" },
    image: "/images/arch-darband.jpg",
    aspect: "landscape",
    summary: {
      fa: "پاویون فرهنگی و گالری خصوصی که با صفحات بتنی تیره و سقف برنزی معلق بر دامنه‌های صخره‌ای دربند تکیه زده و گرد یک حیاط سنگی کم‌عمق با درخت زیتون شکل گرفته است.",
      en: "A cantilevered private gallery and cultural pavilion embedded into the rocky foothills of Darband, pairing raw dark concrete planes and a bronze canopy around a reflective stone court.",
    },
    materials: [
      { fa: "بتن خام تیره", en: "Raw Dark Concrete" },
      { fa: "سایبان فولاد برنزی", en: "Bronze Steel Canopy" },
      { fa: "سنگ کف بازتابنده", en: "Black Reflecting Stone" },
    ],
    deliverables: [
      { fa: "طراحی کانسپت و احجام", en: "Massing & Concept" },
      { fa: "مطالعات نور طبیعی گالری", en: "Gallery Daylight Study" },
    ],
  },
  {
    id: "arch-kordan",
    index: "08",
    title: { fa: "اقامتگاه حیاط‌دار کردان", en: "Kordan Courtyard Retreat" },
    category: "architecture",
    categoryLabel: { fa: "معماری", en: "Architecture" },
    location: { fa: "کردان، البرز", en: "Kordan, Alborz" },
    year: "2025",
    area: { fa: "۷۶۰ مترمربع", en: "760 m²" },
    status: { fa: "پروژه نمونه • طراحی فاز یک", en: "Sample • Schematic Design" },
    image: "/images/arch-kordan.jpg",
    aspect: "standard",
    summary: {
      fa: "مجموعه‌ای از احجام درهم‌تنیده سنگی و بتنی با الهام از معماری حیاط مرکزی ایران که پیرامون حوضچه آینه‌ای و باغچه شن‌ریزی‌شده با کاج‌های مجسمه‌ای باز می‌شوند.",
      en: "Interlocking stone and dark concrete volumes reinterpreting the Persian courtyard typology, opening inward toward a sunken raked-gravel garden, mirror pool, and sculptural pines.",
    },
    materials: [
      { fa: "سنگ محلی فرآوری‌شده", en: "Dressed Local Stone" },
      { fa: "بتن اکسپوز خاکستری", en: "Architectural Concrete" },
      { fa: "قاب‌های پنجره برنزی", en: "Bronze Clerestory Frames" },
    ],
    deliverables: [
      { fa: "طراحی جامع معماری", en: "Comprehensive Architecture" },
      { fa: "بازخوانی الگوی حیاط مرکزی", en: "Courtyard Spatial Concept" },
    ],
  },
];

export const UI_COPY = {
  nav: {
    about: { fa: "درباره من", en: "About" },
    expertise: { fa: "تخصص‌ها", en: "Expertise" },
    works: { fa: "پروژه‌ها", en: "Works" },
    contact: { fa: "تماس", en: "Contact" },
  },
  hero: {
    ctaPrimary: { fa: "مشاهده پروژه‌ها", en: "Explore Selected Works" },
    ctaSecondary: { fa: "شروع همکاری", en: "Start a Project" },
    scroll: { fa: "اسکرول کنید", en: "Scroll to explore" },
    featuredLabel: { fa: "اثر منتخب • ویلای لواسان", en: "Featured • Lavasan Ridge Villa" },
  },
  sections: {
    aboutTag: { fa: "۰۱ / بیوگرافی و رویکرد", en: "01 / Biography & Ethos" },
    expertiseTag: { fa: "۰۲ / حوزه‌های تخصصی", en: "02 / Areas of Expertise" },
    expertiseTitle: { fa: "خدمات تخصصی معماری و طراحی", en: "Architectural & Spatial Disciplines" },
    worksTag: { fa: "۰۳ / گزیده آثار", en: "03 / Selected Works" },
    worksTitle: { fa: "مجموعه پروژه‌های معماری", en: "Curated Portfolio" },
    worksSubtitle: {
      fa: "برای مشاهده جزئیات، مشخصات فنی و مصالح هر پروژه روی تصویر کلیک کنید.",
      en: "Select any project to inspect high-resolution renders, specifications, and materials.",
    },
    sampleNotice: {
      fa: "پروژه‌ها و تصاویر فعلی نمونه هستند — می‌توانید به‌راحتی از پوشه public/images و فایل src/data/portfolio.ts آن‌ها را جایگزین کنید.",
      en: "Currently displaying sample projects & renders — easily replaceable via public/images/ and src/data/portfolio.ts.",
    },
    contactTag: { fa: "۰۴ / ارتباط و مشاوره", en: "04 / Inquiry & Contact" },
    contactTitle: { fa: "درباره پروژه بعدی خود صحبت کنیم", en: "Let’s shape your next architectural space" },
    contactSubtitle: {
      fa: "برای مشاوره طراحی ویلا، نما، معماری داخلی یا همکاری حرفه‌ای از طریق راه‌های مستقیم یا فرم مقابل در ارتباط باشید.",
      en: "Reach out directly or send a brief regarding villa design, facade envelopes, interior architecture, or collaboration.",
    },
  },
  filters: {
    all: { fa: "همه آثار", en: "All" },
    architecture: { fa: "معماری", en: "Architecture" },
    villa: { fa: "ویلا", en: "Villa" },
    facade: { fa: "طراحی نما", en: "Facade" },
    interior: { fa: "طراحی داخلی", en: "Interior" },
  } as Record<"all" | ProjectCategory, LocalizedText>,
  lightbox: {
    inspect: { fa: "مشاهده جزئیات", en: "Inspect Project" },
    close: { fa: "بستن", en: "Close" },
    prev: { fa: "پروژه قبلی", en: "Previous" },
    next: { fa: "پروژه بعدی", en: "Next" },
    location: { fa: "موقعیت", en: "Location" },
    year: { fa: "سال", en: "Year" },
    area: { fa: "زیربنا / مساحت", en: "Area" },
    status: { fa: "وضعیت", en: "Status" },
    materials: { fa: "پالت مصالح", en: "Material Palette" },
    deliverables: { fa: "شرح خدمات", en: "Scope of Work" },
    inquireCta: { fa: "درخواست مشاوره برای پروژه مشابه", en: "Inquire about a similar project" },
  },
  contact: {
    emailLabel: { fa: "ایمیل", en: "Email" },
    whatsappLabel: { fa: "تلفن / واتساپ", en: "Phone / WhatsApp" },
    linkedinLabel: { fa: "لینکدین", en: "LinkedIn" },
    instagramLabel: { fa: "اینستاگرام", en: "Instagram" },
    instagramPending: { fa: "قابل تکمیل در تنظیمات", en: "Ready to connect" },
    cityLabel: { fa: "موقعیت", en: "Location" },
    copied: { fa: "کپی شد", en: "Copied" },
    copyEmail: { fa: "کپی ایمیل", en: "Copy email" },
    form: {
      name: { fa: "نام و نام خانوادگی", en: "Full Name" },
      namePlaceholder: { fa: "مثلاً: آرش کاظمی", en: "e.g., Daniel Miller" },
      email: { fa: "ایمیل یا شماره تماس", en: "Email or Phone" },
      emailPlaceholder: { fa: "name@example.com", en: "name@example.com" },
      projectType: { fa: "نوع پروژه", en: "Project Type" },
      projectTypeOptions: [
        { value: "villa", label: { fa: "طراحی ویلا", en: "Villa Design" } },
        { value: "facade", label: { fa: "طراحی نما", en: "Facade Design" } },
        { value: "interior", label: { fa: "طراحی داخلی", en: "Interior Design" } },
        { value: "architecture", label: { fa: "معماری جامع", en: "Full Architecture" } },
        { value: "other", label: { fa: "سایر / همکاری", en: "Other / Collaboration" } },
      ],
      message: { fa: "توضیحات پروژه", en: "Project Brief" },
      messagePlaceholder: {
        fa: "موقعیت، متراژ تقریبی و زمان‌بندی مدنظرتان را بنویسید...",
        en: "Share location, approximate area, scope, and timeline...",
      },
      submit: { fa: "ارسال پیام", en: "Send Inquiry" },
      sending: { fa: "در حال ارسال...", en: "Sending..." },
      successTitle: { fa: "پیام شما ثبت شد", en: "Message received" },
      successBody: {
        fa: "ممنون از پیام شما. به‌زودی با شما تماس خواهیم گرفت.",
        en: "Thank you for reaching out. We will respond shortly.",
      },
      demoNotice: {
        fa: "فرم در حالت پیش‌نمایش آماده است. برای فعال‌سازی ارسال واقعی، لینک Formspree یا کلید Web3Forms را در src/data/portfolio.ts قرار دهید.",
        en: "Form is in preview mode. Add your Formspree endpoint or Web3Forms key in src/data/portfolio.ts to enable live delivery.",
      },
      error: {
        fa: "خطایی در ارسال رخ داد. لطفاً از طریق ایمیل یا واتساپ پیام دهید.",
        en: "Submission failed. Please reach out directly via email or WhatsApp.",
      },
      reset: { fa: "ارسال پیام جدید", en: "Send another message" },
    },
  },
  footer: {
    rights: {
      fa: "تمامی حقوق محفوظ است.",
      en: "All rights reserved.",
    },
    backToTop: { fa: "بازگشت به بالا", en: "Back to top" },
  },
};
