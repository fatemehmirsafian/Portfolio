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
    en: "Architecture & Spatial Studio",
  },
  /** Struxora-style warm editorial headline (replaces oversized name) */
  roleHeadline: {
    fa: "طراحی فضاهایی که حس اصالت، آرامش و زندگی دارند.",
    en: "Designing Spaces That Feel Timeless and Alive.",
  },
  /** Sample hero intro — edit anytime */
  heroLead: {
    fa: "خلق فضاهای معماری، نماهای معاصر، دکوراسیون داخلی و ویلاهای اختصاصی با ترکیب عملکرد هوشمندانه، مصالح اصیل و توجه دقیق به جزئیات.",
    en: "Thoughtful architecture, expressive urban facades, serene interiors, and private villas crafted where proportion, natural light, and tactile materials meet.",
  },
  specializations: [
    {
      index: "01",
      title: { fa: "معماری و ویلا", en: "Villa & Architecture" },
      caption: { fa: "فضاهای مسکونی و ویلایی", en: "Residences & retreats" },
    },
    {
      index: "02",
      title: { fa: "طراحی نما", en: "Facade Design" },
      caption: { fa: "پوسته‌های ماندگار شهری", en: "Urban envelopes" },
    },
    {
      index: "03",
      title: { fa: "طراحی داخلی", en: "Interior Design" },
      caption: { fa: "آرامش و جزئیات دقیق", en: "Refined living spaces" },
    },
  ],
  /** Sample biography — edit anytime */
  bioTitle: {
    fa: "فضاهایی با هدف. طراحی با معنا و ماندگاری.",
    en: "Spaces With Purpose. Architecture With Meaning.",
  },
  bioParagraphs: [
    {
      fa: "فاطمه میرصفیان معمار و طراح فضایی با تمرکز بر معماری مسکونی، طراحی نما، معماری داخلی و طراحی ویلاهای مدرن است. رویکرد طراحی بر پایه پیوند میان هندسه دقیق، نور طبیعی و مصالح گرم و ماندگار شکل می‌گیرد تا هر فضا شخصیتی منحصربه‌فرد و آرامش‌بخش داشته باشد.",
      en: "Fatemeh Mirsafian is an architect and spatial designer specializing in residential architecture, contemporary facades, minimalist interiors, and private villas. Every project blends architectural precision, natural daylight, and honest materials to shape enduring spaces.",
    },
    {
      fa: "از نخستین اتودهای کانسپت و نقشه‌های فاز یک و دو تا جزئیات اجرایی، تمامی بخش‌ها با نگاهی یکپارچه هدایت می‌شوند تا کیفیت فضایی و آسایش کارفرما در بالاترین سطح تحقق یابد. (این متن نمونه است و از فایل src/data/portfolio.ts قابل ویرایش است.)",
      en: "From initial spatial concepts and technical drawings through material curation and execution details, each stage is guided with clarity and care. (Sample copy — easily editable in src/data/portfolio.ts.)",
    },
  ] as LocalizedText[],
  highlights: [
    { fa: "معماری، نما و داخلی زیر یک نگاه واحد", en: "Architecture, facade & interiors under one vision" },
    { fa: "انتخاب دقیق مصالح طبیعی و ماندگار", en: "Curated natural stone, timber & warm textures" },
    { fa: "طراحی اختصاصی متناسب با سبک زندگی کارفرما", en: "Tailored layouts shaped around human ritual" },
  ] as LocalizedText[],
  /** Sample metrics — edit anytime */
  stats: [
    { value: "35+", label: { fa: "پروژه طراحی‌شده", en: "Projects Designed" } },
    { value: "8+", label: { fa: "سال تجربه تخصصی", en: "Years of Experience" } },
    { value: "4", label: { fa: "حوزه تخصصی معماری", en: "Core Disciplines" } },
    { value: "100%", label: { fa: "طراحی سفارشی و دقیق", en: "Bespoke Detailing" } },
  ],
  heroImage: "/images/interior-elahieh.jpg",
  aboutImage: "/images/arch-kordan.jpg",
  contact: {
    email: "fatememirsafian@outlook.com",
    phoneDisplay: "+98 903 821 2766",
    phoneHref: "tel:+989038212766",
    whatsappHref: "https://wa.me/989038212766",
    linkedinHref: "https://www.linkedin.com/in/fatemeh-mirsafian-807435219",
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
      fa: "طراحی جامع ساختمان‌های مسکونی و بوتیک با درک عمیق از اقلیم، سازه، سیرکولاسیون فضایی و تناسبات ماندگار.",
      en: "Holistic residential and boutique architecture driven by site context, daylight geometry, structural clarity, and spatial flow.",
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
      fa: "خلق نماهای مدرن و اصیل با ترکیب هوشمندانه سنگ طبیعی، آجر، چوب و شیشه همراه با طراحی نورپردازی شبانه.",
      en: "Expressive urban facades pairing natural stone, brick, warm timber, and architectural glazing with curated night lighting.",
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
    subtitle: { fa: "فضاهای گرم، مینیمال و آرام", en: "Warm Minimalist Interiors" },
    description: {
      fa: "طراحی دقیق فضاهای داخلی مسکونی و پنت‌هاوس با پالت مصالح گرم، نورپردازی لایه‌بندی‌شده، نجاری سفارشی و چیدمان هماهنگ.",
      en: "Tailored interiors emphasizing warm natural palettes, layered lighting, bespoke millwork, and calm spatial harmony.",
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
    subtitle: { fa: "پیوند یکپارچه معماری و طبیعت", en: "Landscape-Integrated Villas" },
    description: {
      fa: "طراحی ویلاهای کوهستانی و ساحلی با بازشوهای وسیع، تراس‌های سایه‌انداز، استخر و حیاط‌پردازی هم‌نشین با طبیعت.",
      en: "Mountain and coastal residences crafted with cantilevered planes, expansive glazing, pools, and serene courtyard landscapes.",
    },
    deliverables: [
      { fa: "جانمایی ویلا و محوطه‌سازی", en: "Masterplan & Landscape" },
      { fa: "طراحی استخر و تراس‌ها", en: "Pool & Terrace Architecture" },
      { fa: "یکپارچگی داخلی و خارجی", en: "Indoor–Outdoor Integration" },
    ],
  },
];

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
      fa: "ویلایی با کنسول‌های افقی بتن و سنگ بازالت و سقف چوب سدر گرم که با استخر بی‌نهایت، منظره کوهستان‌های لواسان را در خود بازتاب می‌دهد.",
      en: "A cantilevered modern mountain residence rendered in basalt, architectural concrete, and warm oiled cedar soffits, anchored by a frameless infinity pool.",
    },
    materials: [
      { fa: "سنگ بازالت طبیعی", en: "Natural Basalt" },
      { fa: "بتن اکسپوز", en: "Architectural Concrete" },
      { fa: "چوب سدر گرم", en: "Warm Oiled Cedar" },
      { fa: "شیشه تمام‌قد", en: "Floor-to-Ceiling Glazing" },
    ],
    deliverables: [
      { fa: "معماری کامل ویلا", en: "Full Villa Architecture" },
      { fa: "محوطه‌سازی و استخر", en: "Landscape & Pool Design" },
      { fa: "طراحی نورپردازی نما", en: "Twilight Lighting Plan" },
    ],
  },
  {
    id: "facade-zafaranieh",
    index: "02",
    title: { fa: "نمای سنگی زعفرانیه", en: "Zafaranieh Residence Facade" },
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
      fa: "پوسته مسکونی معاصر با ستون‌های سنگی تراورتن، لوورهای عمودی برنزی و تراس‌های سبز عمیق که حریم خصوصی و بازی نور را متعادل می‌سازد.",
      en: "A vertical residential facade composed of honed travertine piers, slender bronze fins, and recessed planted loggias balancing privacy and natural light.",
    },
    materials: [
      { fa: "تراورتن هوند", en: "Honed Travertine" },
      { fa: "لوور برنز آنودایز", en: "Anodized Bronze Fins" },
      { fa: "تراس‌های سبز", en: "Integrated Planters" },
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
    title: { fa: "پنت‌هاوس الهیه", en: "Elahieh Penthouse Salon" },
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
      fa: "نشیمن دوبلکس مینیمال با دیوار شومینه یکپارچه از سنگ تراورتن، پانل‌های چوب بلوط، پله معلق و مبلمان با بافت‌های گرم و روشن.",
      en: "A serene double-height living salon defined by a monolithic travertine fireplace, fluted oak millwork, floating stair, and soft bouclé seating.",
    },
    materials: [
      { fa: "تراورتن سیلور", en: "Silver Travertine" },
      { fa: "چوب بلوط گرم", en: "Smoked Oak" },
      { fa: "پارچه بوکله کرم", en: "Warm Cream Bouclé" },
      { fa: "سنگ طبیعی کف", en: "Honed Natural Stone" },
    ],
    deliverables: [
      { fa: "طراحی داخلی کامل", en: "Interior Architecture" },
      { fa: "جزئیات پله و شومینه", en: "Stair & Hearth Detailing" },
      { fa: "انتخاب مبلمان و نور", en: "FF&E & Lighting Curation" },
    ],
  },
  {
    id: "arch-kordan",
    index: "04",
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
      fa: "احجام سنگی روشن و گرم با الهام از الگوی حیاط مرکزی که پیرامون حوضچه آینه‌ای و باغچه شن‌ریزی‌شده با درختان کاج شکل گرفته‌اند.",
      en: "Interlocking warm travertine volumes reinterpreting the courtyard typology around a serene raked-gravel garden, mirror pool, and pines.",
    },
    materials: [
      { fa: "سنگ تراورتن روشن", en: "Warm Limestone & Travertine" },
      { fa: "چوب طبیعی نما", en: "Natural Timber Screens" },
      { fa: "قاب پنجره برنزی", en: "Bronze Clerestory Frames" },
    ],
    deliverables: [
      { fa: "طراحی جامع معماری", en: "Comprehensive Architecture" },
      { fa: "طراحی حیاط مرکزی", en: "Courtyard Spatial Concept" },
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
      fa: "ویلای ساحلی مدرن در میان درختان سرو با تراس‌های عمیق سایه‌انداز، چوب تیک طبیعی و استخر کشیده‌ای که افق دریا را امتداد می‌دهد.",
      en: "A tranquil coastal retreat framed by tall cypress trees, featuring cantilevered shading terraces, warm teakwood soffits, and a serene lap pool.",
    },
    materials: [
      { fa: "بتن اکسپوز اقلیمی", en: "Architectural Concrete" },
      { fa: "چوب تیک طبیعی", en: "Natural Teakwood" },
      { fa: "سنگ کف کرم", en: "Warm Travertine Deck" },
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
      fa: "فضای ناهارخوری و آشپزخانه با جزیره سنگ شیاردار، آویز خطی گرم و کابینت‌های تمام‌قد چوب گردو با قفسه‌های نورپردازی‌شده.",
      en: "An intimate dining suite centered around a fluted marble island, linear brass pendant, and floor-to-ceiling walnut cabinetry with lit niches.",
    },
    materials: [
      { fa: "سنگ مرمر شیاردار", en: "Fluted Marble" },
      { fa: "چوب گردوی طبیعی", en: "Warm Walnut" },
      { fa: "برنج برس‌خورده", en: "Brushed Brass" },
    ],
    deliverables: [
      { fa: "طراحی آشپزخانه اختصاصی", en: "Bespoke Kitchen Design" },
      { fa: "جزئیات نورپردازی داخلی", en: "Task & Ambient Lighting" },
    ],
  },
  {
    id: "facade-niavaran",
    index: "07",
    title: { fa: "نمای آجری نیاوران", en: "Niavaran Brick Facade" },
    category: "facade",
    categoryLabel: { fa: "طراحی نما", en: "Facade Design" },
    location: { fa: "نیاوران، تهران", en: "Niavaran, Tehran" },
    year: "2023",
    area: { fa: "۱,۲۴۰ مترمربع", en: "1,240 m²" },
    status: { fa: "پروژه نمونه • اجرا شده", en: "Sample • Built" },
    image: "/images/facade-niavaran.jpg",
    aspect: "portrait",
    summary: {
      fa: "ترکیب آجر مشبک دست‌ساز با احجام سنگی و سقف‌های چوبی گرم داخل ایوان‌ها همراه با نورپردازی خطی ملایم.",
      en: "A boutique residential facade layering handmade brick screens with stone volumes and warm timber-lined loggias.",
    },
    materials: [
      { fa: "آجر مشبک دست‌ساز", en: "Handmade Brick Screen" },
      { fa: "سنگ اسلیت طبیعی", en: "Natural Honed Slate" },
      { fa: "سقف ترمووود", en: "Thermo-Wood Soffits" },
    ],
    deliverables: [
      { fa: "طراحی پوسته و شبکه‌ها", en: "Brick Screen Geometry" },
      { fa: "جزئیات اتصال و نور", en: "Fixing & Lighting Specs" },
    ],
  },
  {
    id: "arch-darband",
    index: "08",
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
      fa: "پاویون فرهنگی و گالری خصوصی در دامنه‌های سنگی دربند که گرد یک حیاط آرام و حوضچه بازتابنده با تک‌درخت زیتون شکل گرفته است.",
      en: "A cantilevered private gallery nestled in the foothills of Darband, organized around a quiet reflective court and olive tree.",
    },
    materials: [
      { fa: "بتن اکسپوز", en: "Board-Formed Concrete" },
      { fa: "فولاد برنزی", en: "Bronze Steel Framing" },
      { fa: "سنگ حیاط مرکزی", en: "Natural Courtyard Stone" },
    ],
    deliverables: [
      { fa: "طراحی کانسپت و احجام", en: "Massing & Concept" },
      { fa: "مطالعات نور طبیعی گالری", en: "Gallery Daylight Study" },
    ],
  },
];

export const UI_COPY = {
  nav: {
    home: { fa: "خانه", en: "Home" },
    about: { fa: "درباره", en: "About" },
    works: { fa: "پروژه‌ها", en: "Projects" },
    expertise: { fa: "تخصص‌ها", en: "Expertise" },
    contact: { fa: "تماس", en: "Contact" },
    cta: { fa: "شروع پروژه", en: "Start a Project" },
  },
  hero: {
    ctaPrimary: { fa: "مشاهده پروژه‌ها", en: "Explore Our Work" },
    ctaSecondary: { fa: "ارتباط با من", en: "Get In Touch" },
  },
  sections: {
    statsTag: { fa: "استودیو در یک نگاه", en: "Studio in Numbers" },
    aboutTag: { fa: "درباره استودیو", en: "About Studio" },
    expertiseTag: { fa: "حوزه‌های تخصصی", en: "Our Expertise" },
    expertiseTitle: {
      fa: "طراحی دقیق و متفکرانه برای هر مقیاس فضایی.",
      en: "Thoughtful Design for Every Architectural Scale.",
    },
    expertiseSubtitle: {
      fa: "مجموعه‌ای یکپارچه از خدمات معماری، طراحی نما، طراحی داخلی و ویلا برای خلق فضاهایی اصیل و ماندگار.",
      en: "A cohesive range of architectural, facade, interior, and villa design services tailored to create enduring environments.",
    },
    worksTag: { fa: "گزیده آثار", en: "Selected Work" },
    worksTitle: {
      fa: "فضاهایی که روایتگر داستان خود هستند.",
      en: "Spaces That Tell Their Own Stories.",
    },
    worksSubtitle: {
      fa: "برای مشاهده تصویر بزرگ‌تر، مشخصات فنی و مصالح هر پروژه، روی کارت آن کلیک کنید.",
      en: "Explore selected sample works — click any project card to inspect full-screen renders and specifications.",
    },
    contactTag: { fa: "همکاری و مشاوره", en: "Start a Conversation" },
    contactTitle: {
      fa: "بیایید فضایی ماندگار و متمایز خلق کنیم.",
      en: "Let’s Create Something Extraordinary.",
    },
    contactSubtitle: {
      fa: "پروژه‌ای در ذهن دارید؟ خوشحال می‌شوم درباره ایده‌ها، نیازها و مسیر طراحی پروژه شما گفتگو کنیم.",
      en: "Have a villa, facade, or interior space in mind? Reach out directly or send your project brief below.",
    },
  },
  filters: {
    all: { fa: "همه آثار", en: "All" },
    villa: { fa: "ویلا", en: "Villa" },
    facade: { fa: "طراحی نما", en: "Facade" },
    interior: { fa: "طراحی داخلی", en: "Interior" },
    architecture: { fa: "معماری", en: "Architecture" },
  } as Record<"all" | ProjectCategory, LocalizedText>,
  lightbox: {
    inspect: { fa: "مشاهده پروژه", en: "View Project" },
    close: { fa: "بستن", en: "Close" },
    prev: { fa: "قبلی", en: "Previous" },
    next: { fa: "بعدی", en: "Next" },
    location: { fa: "موقعیت", en: "Location" },
    year: { fa: "سال", en: "Year" },
    area: { fa: "متراژ", en: "Area" },
    status: { fa: "وضعیت", en: "Status" },
    materials: { fa: "پالت مصالح", en: "Materials" },
    deliverables: { fa: "شرح خدمات", en: "Scope" },
    inquireCta: { fa: "ثبت درخواست برای پروژه مشابه", en: "Inquire About a Similar Project" },
  },
  contact: {
    emailLabel: { fa: "ایمیل", en: "Email" },
    whatsappLabel: { fa: "تلفن و واتساپ", en: "Phone & WhatsApp" },
    linkedinLabel: { fa: "لینکدین", en: "LinkedIn" },
    cityLabel: { fa: "موقعیت", en: "Studio Location" },
    copied: { fa: "کپی شد", en: "Copied" },
    copyEmail: { fa: "کپی ایمیل", en: "Copy email" },
    form: {
      name: { fa: "نام و نام خانوادگی", en: "Full Name" },
      namePlaceholder: { fa: "نام شما", en: "Your name" },
      email: { fa: "ایمیل یا شماره تماس", en: "Email or Phone" },
      emailPlaceholder: { fa: "name@example.com", en: "name@example.com" },
      projectType: { fa: "نوع پروژه", en: "Project Type" },
      projectTypeOptions: [
        { value: "villa", label: { fa: "طراحی ویلا", en: "Villa Design" } },
        { value: "facade", label: { fa: "طراحی نما", en: "Facade Design" } },
        { value: "interior", label: { fa: "طراحی داخلی", en: "Interior Design" } },
        { value: "architecture", label: { fa: "معماری جامع", en: "Full Architecture" } },
        { value: "other", label: { fa: "سایر / مشاوره", en: "Other / Consultation" } },
      ],
      message: { fa: "توضیحات پروژه", en: "Project Details" },
      messagePlaceholder: {
        fa: "موقعیت، متراژ تقریبی و نیازهای پروژه خود را بنویسید...",
        en: "Tell us about your site, approximate area, and vision...",
      },
      submit: { fa: "ارسال پیام", en: "Send Inquiry" },
      sending: { fa: "در حال ارسال...", en: "Sending..." },
      successTitle: { fa: "پیام شما ثبت شد", en: "Thank you for reaching out" },
      successBody: {
        fa: "پیام شما دریافت شد و به‌زودی با شما در تماس خواهیم بود.",
        en: "We received your inquiry and will get back to you shortly.",
      },
      demoNotice: {
        fa: "فرم در حالت پیش‌نمایش است. برای دریافت ایمیل واقعی، آدرس Formspree یا کلید Web3Forms را در src/data/portfolio.ts قرار دهید.",
        en: "Preview mode active. Add your Formspree URL or Web3Forms key in src/data/portfolio.ts for live email delivery.",
      },
      error: {
        fa: "خطایی در ارسال رخ داد. لطفاً از طریق ایمیل یا واتساپ پیام دهید.",
        en: "Something went wrong. Please contact us directly via email or WhatsApp.",
      },
      reset: { fa: "ارسال پیام جدید", en: "Send another message" },
    },
  },
  footer: {
    tagline: {
      fa: "طراحی فضاهایی ماندگار با پیوند معماری، اصالت مصالح و آرامش.",
      en: "Thoughtful architecture, timeless facades, and serene living spaces.",
    },
    exploreTitle: { fa: "دسترسی سریع", en: "Explore" },
    contactTitle: { fa: "ارتباط مستقیم", en: "Contact" },
    rights: {
      fa: "تمامی حقوق محفوظ است.",
      en: "All rights reserved.",
    },
    backToTop: { fa: "بازگشت به بالا", en: "Back to top" },
  },
};
