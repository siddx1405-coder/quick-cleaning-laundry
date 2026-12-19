import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import heroLaundry from "./assets/quick-cleaning/hero-laundry.jpg";
import washer from "./assets/quick-cleaning/washer.jpg";
import washPhoto from "./assets/quick-cleaning/service-wash.jpg";
import dryCleanPhoto from "./assets/quick-cleaning/service-dry-clean.png";
import ironPhoto from "./assets/quick-cleaning/service-iron.jpg";
import dryWashPhoto from "./assets/quick-cleaning/service-dry-wash.png";
import foldedLaundry from "./assets/quick-cleaning/folded-laundry.jpg";
import suitPhoto from "./assets/quick-cleaning/mens-suit.png";
import weddingDressPhoto from "./assets/quick-cleaning/wedding-dress.png";
import shirtPhoto from "./assets/quick-cleaning/shirt.png";
import shoesPhoto from "./assets/quick-cleaning/shoes.png";
import pantsPhoto from "./assets/quick-cleaning/pants.png";
import carpetPhoto from "./assets/quick-cleaning/carpet.png";
import thobePhoto from "./assets/quick-cleaning/arabic-thobe.png";
import tshirtPhoto from "./assets/quick-cleaning/t-shirt.png";
import blanketPhoto from "./assets/quick-cleaning/blanket.png";

type Language = "en" | "ar";

const copy = {
  en: {
    nav: ["Home", "Services", "About Us", "Contact"],
    heroEyebrow: "Professional garment care in Doha",
    heroTitle: "Fresh clothes.",
    heroAccent: "Flawless finish.",
    heroText:
      "Premium washing, dry cleaning and pressing, with free pickup and delivery across our service area.",
    pickup: "Book free pickup",
    call: "Call us",
    open: "Open daily",
    offerLabel: "Special offer",
    offerPrice: "3 QR",
    offerUnit: "per piece",
    serviceKicker: "Everything, expertly cared for",
    serviceTitle: "Care for every fabric",
    serviceText:
      "From everyday essentials to occasion wear, every piece receives the right treatment.",
    items: [
      "Shirts",
      "Pants",
      "Arabic Thobes",
      "Men’s Suits",
      "Blankets",
      "T-Shirts",
      "Wedding Dresses",
      "Carpets",
      "Shoes",
    ],
    processKicker: "Full-service laundry",
    processTitle: "We clean. We care. We deliver.",
    services: [
      ["Wash", "A thorough, fabric-safe wash for brighter everyday clothes."],
      ["Dry clean", "Specialist care for suits, dresses and delicate garments."],
      ["Iron", "Crisp, precise pressing with a polished finish."],
      ["Dry wash", "Gentle professional treatment for sensitive fabrics."],
    ],
    whyKicker: "Why Quick Cleaning",
    whyTitle: "Care you can see. Service you can trust.",
    benefits: [
      ["Premium quality", "Professional cleaning and careful finishing."],
      ["On-time delivery", "Fast, convenient service that respects your time."],
      ["Competitive prices", "High-quality garment care at fair local prices."],
      ["Free pickup", "We collect, clean and deliver to your door."],
    ],
    contactKicker: "Let us handle the laundry",
    contactTitle: "Ready for a fresher wardrobe?",
    contactText:
      "Message us on WhatsApp to arrange your free pickup, or visit us on B Ring Road.",
    whatsapp: "WhatsApp us",
    directions: "Get directions",
    location: "B Ring Road, Doha, Qatar",
    phoneLabel: "Mobile & WhatsApp",
    emailLabel: "Email",
    locationLabel: "Location",
    footer: "Quality garment care in Doha",
    copyright: "Quick Cleaning Laundry. All rights reserved.",
  },
  ar: {
    nav: ["الرئيسية", "الخدمات", "من نحن", "اتصل بنا"],
    heroEyebrow: "عناية احترافية بالملابس في الدوحة",
    heroTitle: "ملابس نظيفة.",
    heroAccent: "لمسة مثالية.",
    heroText:
      "غسيل وتنظيف جاف وكي بجودة عالية، مع خدمة الاستلام والتوصيل المجانية ضمن منطقة الخدمة.",
    pickup: "احجز استلاماً مجانياً",
    call: "اتصل بنا",
    open: "مفتوح يومياً",
    offerLabel: "عرض خاص",
    offerPrice: "3 ر.ق",
    offerUnit: "للقطعة",
    serviceKicker: "عناية متخصصة بكل قطعة",
    serviceTitle: "العناية المناسبة لكل نسيج",
    serviceText:
      "من الملابس اليومية إلى ملابس المناسبات، نمنح كل قطعة المعالجة المناسبة.",
    items: [
      "القمصان",
      "البناطيل",
      "الثياب العربية",
      "البدلات الرجالية",
      "البطانيات",
      "التيشيرتات",
      "فساتين الزفاف",
      "السجاد",
      "الأحذية",
    ],
    processKicker: "خدمة غسيل متكاملة",
    processTitle: "نغسل. نعتني. نوصّل.",
    services: [
      ["الغسيل", "غسيل آمن على الأقمشة لملابس يومية أكثر إشراقاً."],
      ["التنظيف الجاف", "عناية متخصصة بالبدلات والفساتين والملابس الحساسة."],
      ["الكي", "كي دقيق ونتيجة أنيقة خالية من التجاعيد."],
      ["الغسيل الجاف", "معالجة احترافية لطيفة للأقمشة الحساسة."],
    ],
    whyKicker: "لماذا مغسلة النظافة السريعة",
    whyTitle: "عناية تراها. وخدمة تثق بها.",
    benefits: [
      ["جودة ممتازة", "تنظيف احترافي وتشطيب بعناية."],
      ["توصيل في الموعد", "خدمة سريعة ومريحة تحترم وقتك."],
      ["أسعار تنافسية", "عناية عالية الجودة بأسعار محلية مناسبة."],
      ["استلام مجاني", "نستلم وننظف ونوصّل إلى باب منزلك."],
    ],
    contactKicker: "دع الغسيل علينا",
    contactTitle: "هل أنت جاهز لملابس أكثر انتعاشاً؟",
    contactText:
      "راسلنا عبر واتساب لترتيب الاستلام المجاني، أو تفضل بزيارتنا على طريق الدائري الثاني.",
    whatsapp: "راسلنا عبر واتساب",
    directions: "الاتجاهات",
    location: "الطريق الدائري الثاني، الدوحة، قطر",
    phoneLabel: "الجوال وواتساب",
    emailLabel: "البريد الإلكتروني",
    locationLabel: "الموقع",
    footer: "عناية متميزة بالملابس في الدوحة",
    copyright: "مغسلة النظافة السريعة. جميع الحقوق محفوظة.",
  },
} as const;

const itemPhotos = [
  shirtPhoto,
  pantsPhoto,
  thobePhoto,
  suitPhoto,
  blanketPhoto,
  tshirtPhoto,
  weddingDressPhoto,
  carpetPhoto,
  shoesPhoto,
];

function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92Z" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    sparkle: <><path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" /></>,
    shirt: <><path d="m8 4-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3c-.8 1-2.2 2-4 2S8.8 5 8 4Z" /></>,
    pants: <path d="M8 3h8l1 18-5-7-5 7L8 3Z" />,
    thobe: <><path d="M9 3h6l2 4-1 14H8L7 7l2-4Z" /><path d="M10 3c0 2 4 2 4 0" /></>,
    suit: <><path d="M8 3 4 6l2 15h12l2-15-4-3-4 5-4-5Z" /><path d="m12 8-2 5 2 3 2-3-2-5Z" /></>,
    blanket: <><rect x="4" y="6" width="16" height="13" rx="2" /><path d="M8 6v13M4 15h16" /></>,
    tshirt: <path d="m8 4-5 3 2 4 3-2v11h8V9l3 2 2-4-5-3c-.5 1-1.8 2-4 2S8.5 5 8 4Z" />,
    dress: <><path d="M9 3h6l-1 6 5 11H5l5-11-1-6Z" /><path d="M9 4c1 2 5 2 6 0" /></>,
    carpet: <><path d="M5 5h14v14H5z" /><path d="m8 2 1 3m3-3v3m4-3-1 3M8 19l-1 3m5-3v3m4-3 1 3" /><path d="m12 8 3 4-3 4-3-4 3-4Z" /></>,
    shoes: <><path d="M4 15c4 0 5-4 6-8l3 1c0 4 3 5 7 6v4H4v-3Z" /><path d="M13 12h3" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [page, setPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const [pieceCount, setPieceCount] = useState(1);
  const [selectedService, setSelectedService] = useState("Wash");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const c = copy[language];
  const isArabic = language === "ar";
  const mapsUrl = "https://www.google.com/maps?q=25.278614044189453,51.5426139831543&z=17&hl=en";

  useEffect(() => {
    const updatePage = () => {
      const nextPage = window.location.hash.replace("#", "") || "home";
      setPage(nextPage);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    updatePage();
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  useEffect(() => {
    if (!bookingOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBookingOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [bookingOpen]);

  const pages = ["home", "services", "about", "contact"];
  const minPickupDate = new Date().toISOString().split("T")[0];

  const openBooking = (item = "", service = "Wash") => {
    setSelectedItem(item);
    setSelectedService(service);
    setPieceCount(1);
    setBookingOpen(true);
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const estimate = pieceCount * 3;
    const message = [
      isArabic ? "طلب استلام جديد" : "New pickup request",
      `${isArabic ? "الاسم" : "Name"}: ${customerName}`,
      `${isArabic ? "الهاتف" : "Phone"}: ${customerPhone}`,
      `${isArabic ? "الخدمة" : "Service"}: ${selectedService}`,
      selectedItem ? `${isArabic ? "نوع الملابس" : "Garment"}: ${selectedItem}` : "",
      `${isArabic ? "عدد القطع" : "Pieces"}: ${pieceCount}`,
      `${isArabic ? "التاريخ" : "Pickup date"}: ${pickupDate}`,
      `${isArabic ? "التقدير" : "Estimate"}: ${estimate} QR`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/97470512996?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className={isArabic ? "font-arabic" : ""}>
      <div className="bg-[#083979] px-5 py-2 text-center text-[11px] font-bold tracking-[0.16em] text-white uppercase sm:text-xs">
        CR No. 94709/1
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <a href="#home" className="group flex items-center gap-3" onClick={() => setPage("home")}>
            <span className="logo-mark"><span>Q</span></span>
            <span className="leading-tight">
              <strong className="block text-[15px] font-black tracking-tight text-[#073a82] sm:text-[17px]">
                {isArabic ? "مغسلة النظافة السريعة" : "QUICK CLEANING"}
              </strong>
              <span className="block text-[10px] font-bold tracking-[0.24em] text-[#00a86b] uppercase">
                {isArabic ? "للغسيل والتنظيف" : "Laundry & Dry Cleaning"}
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex">
            {c.nav.map((label, i) => (
              <a
                key={label}
                href={`#${pages[i]}`}
                onClick={() => setPage(pages[i])}
                className={`nav-link ${page === pages[i] ? "!text-[#00a86b]" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-[#073a82] lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              <span className="text-xl leading-none">{mobileMenuOpen ? "×" : "☰"}</span>
            </button>
            <button
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              className="rounded-full border border-slate-200 px-3 py-2 text-xs font-extrabold text-[#073a82] transition hover:border-[#00a86b] hover:text-[#00a86b]"
              aria-label="Change language"
            >
              {isArabic ? "EN" : "العربية"}
            </button>
            <a href="tel:+97470512996" className="hidden rounded-full bg-[#073a82] p-3 text-white transition hover:bg-[#00a86b] sm:block">
              <Icon name="phone" className="h-4 w-4" />
            </a>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="mobile-nav border-t border-slate-100 bg-white px-5 py-4 lg:hidden">
            {c.nav.map((label, i) => (
              <a
                key={label}
                href={`#${pages[i]}`}
                onClick={() => {
                  setPage(pages[i]);
                  setMobileMenuOpen(false);
                }}
                className={`block rounded-xl px-4 py-3 text-sm font-extrabold ${page === pages[i] ? "bg-[#edf8f4] text-[#00a86b]" : "text-[#073a82]"}`}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main key={page} className="page-enter">
        {page === "home" && <section id="home" className="relative overflow-hidden bg-[#f4f9ff]">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="mx-auto grid min-h-[680px] max-w-[1240px] items-center gap-12 px-5 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-20">
            <div className="relative z-10 max-w-[620px]">
              <p className="eyebrow"><Icon name="sparkle" className="h-4 w-4" />{c.heroEyebrow}</p>
              <h1 className="mt-6 text-[clamp(3.2rem,6vw,5.8rem)] leading-[0.93] font-black tracking-[-0.055em] text-[#073a82]">
                {c.heroTitle}
                <span className="mt-2 block text-[#00a86b]">{c.heroAccent}</span>
              </h1>
              <p className="mt-7 max-w-[540px] text-base leading-7 text-slate-600 sm:text-lg">{c.heroText}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => openBooking()} className="button-primary">
                  {c.pickup}<Icon name="arrow" className="h-4 w-4" />
                </button>
                <a href="tel:+97470512996" className="button-secondary">
                  <Icon name="phone" className="h-4 w-4" />{c.call}
                </a>
              </div>
              <div className="mt-8 flex items-center gap-7 text-xs font-bold text-slate-500 sm:text-sm">
                <span className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-[#00a86b]" />{c.open}</span>
                <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-[#00a86b]" />B Ring Road</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] lg:mx-0">
              <div className="hero-arch">
                <img src={heroLaundry} alt="Carefully folded clean sweaters and garments" />
              </div>
              <div className="offer-card">
                <span className="text-[10px] font-black tracking-[0.18em] text-[#073a82] uppercase">{c.offerLabel}</span>
                <strong className="block text-4xl leading-none font-black text-[#ef3340]">{c.offerPrice}</strong>
                <span className="text-xs font-bold text-slate-500">{c.offerUnit}</span>
              </div>
              <div className="floating-badge">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e7fff6] text-[#00a86b]"><Icon name="check" /></span>
                <span><strong className="block text-sm text-[#073a82]">Free pickup</strong><small className="text-slate-500">& home delivery</small></span>
              </div>
            </div>
          </div>
        </section>}

        {(page === "home" || page === "services") && <section id="services" className="bg-white py-24">
          <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-kicker">{c.serviceKicker}</p>
              <h2 className="section-title">{c.serviceTitle}</h2>
              <p className="section-copy">{c.serviceText}</p>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
              {c.items.map((item, i) => (
                <button type="button" className="item-card group" key={item} onClick={() => openBooking(item)}>
                  <img src={itemPhotos[i]} alt={item} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061b39]/90 via-transparent to-transparent" />
                  <h3 className="relative z-10 mt-auto text-center text-sm font-extrabold text-white drop-shadow-md">
                    {item}
                  </h3>
                </button>
              ))}
            </div>
          </div>
        </section>}

        {(page === "home" || page === "services") && <section className="bg-[#073a82] py-24 text-white">
          <div className="mx-auto grid max-w-[1240px] gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
            <div className="relative min-h-[520px] overflow-hidden rounded-[2.5rem] bg-[#e9f4ff]">
              <img src={washer} alt="Rows of professional commercial washing machines" className="absolute inset-0 h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052c65]/80 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#00a86b]"><Icon name="sparkle" /></span>
                  <p className="font-bold">Professional equipment<br /><span className="text-sm font-normal text-blue-100">Better care. Better results.</span></p>
                </div>
              </div>
            </div>
            <div>
              <p className="section-kicker !text-[#62e0b1]">{c.processKicker}</p>
              <h2 className="mt-4 max-w-[600px] text-4xl leading-[1.05] font-black tracking-tight sm:text-5xl">{c.processTitle}</h2>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {c.services.map(([title, text], i) => (
                  <button
                    type="button"
                    key={title}
                    onClick={() => openBooking("", title)}
                    className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 text-start transition hover:-translate-y-1 hover:bg-white/[0.12]"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={[washPhoto, dryCleanPhoto, ironPhoto, dryWashPhoto][i]}
                        alt={`${title} service`}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6 text-blue-100/75">{text}</p></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>}

        {(page === "home" || page === "about") && <section id="why" className="overflow-hidden bg-[#f5f9fc] py-24">
          <div className="mx-auto grid max-w-[1240px] gap-16 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <p className="section-kicker">{c.whyKicker}</p>
              <h2 className="section-title max-w-[580px]">{c.whyTitle}</h2>
              <div className="mt-9 grid gap-6 sm:grid-cols-2">
                {c.benefits.map(([title, text], i) => (
                  <div key={title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#dff8ef] text-[#00a86b]"><Icon name="check" className="h-4 w-4" /></span>
                    <div><h3 className="font-extrabold text-[#073a82]">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative mx-auto aspect-square max-w-[530px] overflow-hidden rounded-full border-[14px] border-white shadow-xl">
                <img src={foldedLaundry} alt="A colorful rack of freshly cleaned garments" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-5 left-3 max-w-[220px] rounded-2xl bg-[#ef3340] p-5 text-white shadow-xl sm:left-10">
                <strong className="text-3xl font-black">100%</strong>
                <p className="mt-1 text-sm font-bold">Care in every clean</p>
              </div>
            </div>
          </div>
        </section>}

        {(page === "home" || page === "contact") && <section id="contact" className="bg-white py-24">
          <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
            <div className="contact-panel">
              <div className="relative z-10 max-w-[620px]">
                <p className="section-kicker !text-[#62e0b1]">{c.contactKicker}</p>
                <h2 className="mt-4 text-4xl leading-tight font-black tracking-tight text-white sm:text-5xl">{c.contactTitle}</h2>
                <p className="mt-5 max-w-[560px] leading-7 text-blue-100/80">{c.contactText}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => openBooking()} className="button-primary !bg-[#00a86b] hover:!bg-white hover:!text-[#073a82]">{c.whatsapp}<Icon name="arrow" className="h-4 w-4" /></button>
                  <a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white hover:text-[#073a82]">{c.directions}</a>
                </div>
              </div>
              <div className="relative z-10 grid gap-3">
                {[
                  [c.phoneLabel, "+974 7051 2996", "phone", "tel:+97470512996"],
                  [c.emailLabel, "quickcleaninglaundry@gmail.com", "mail", "mailto:quickcleaninglaundry@gmail.com"],
                  [c.locationLabel, c.location, "pin", mapsUrl],
                ].map(([label, value, icon, href]) => (
                  <a key={label} href={href} target={icon === "pin" ? "_blank" : undefined} rel="noreferrer" className="contact-row">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#62e0b1]"><Icon name={icon} className="h-5 w-5" /></span>
                    <span><small className="block text-[10px] font-bold tracking-widest text-blue-200 uppercase">{label}</small><strong className="mt-1 block break-all text-sm sm:text-base">{value}</strong></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>}
      </main>

      <footer className="border-t border-slate-200 bg-[#f8fafc]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-5 px-5 py-9 text-center sm:flex-row sm:text-start lg:px-8">
          <div className="flex items-center gap-3">
            <span className="logo-mark !h-11 !w-11"><span>Q</span></span>
            <div><strong className="block text-sm font-black text-[#073a82]">{isArabic ? "مغسلة النظافة السريعة" : "Quick Cleaning Laundry"}</strong><span className="text-xs text-slate-500">{c.footer}</span></div>
          </div>
          <div className="text-xs leading-6 text-slate-500">
            <p>© {new Date().getFullYear()} {c.copyright}</p>
            <p>
              Made by{" "}
              <a href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer" className="font-bold text-[#073a82] hover:text-[#00a86b]">@Xenosys Qatar</a>
              {" · "}<a href="tel:+97470643918" className="hover:text-[#073a82]">+974 7064 3918</a>
            </p>
          </div>
        </div>
      </footer>

      {bookingOpen && (
        <div
          className="booking-backdrop fixed inset-0 z-[80] grid place-items-center bg-[#061b39]/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setBookingOpen(false);
          }}
        >
          <form onSubmit={submitBooking} className="booking-modal w-full max-w-[520px] rounded-[2rem] bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-kicker">{isArabic ? "استلام مجاني" : "Free pickup"}</p>
                <h2 id="booking-title" className="mt-2 text-2xl font-black text-[#073a82]">
                  {isArabic ? "احجز موعد الاستلام" : "Book your pickup"}
                </h2>
              </div>
              <button type="button" onClick={() => setBookingOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-xl text-[#073a82]" aria-label="Close">
                ×
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="booking-field">
                <span>{isArabic ? "الاسم" : "Name"}</span>
                <input required value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder={isArabic ? "اسمك" : "Your name"} />
              </label>
              <label className="booking-field">
                <span>{isArabic ? "رقم الهاتف" : "Phone"} </span>
                <input required type="tel" value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="+974" />
              </label>
              <label className="booking-field">
                <span>{isArabic ? "الخدمة" : "Service"}</span>
                <select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
                  {(isArabic ? ["الغسيل", "التنظيف الجاف", "الكي", "الغسيل الجاف"] : ["Wash", "Dry clean", "Iron", "Dry wash"]).map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </label>
              <label className="booking-field">
                <span>{isArabic ? "تاريخ الاستلام" : "Pickup date"}</span>
                <input required type="date" min={minPickupDate} value={pickupDate} onChange={(event) => setPickupDate(event.target.value)} />
              </label>
            </div>

            {selectedItem && (
              <div className="mt-4 rounded-2xl bg-[#edf8f4] px-4 py-3 text-sm font-bold text-[#073a82]">
                {isArabic ? "القطعة" : "Garment"}: {selectedItem}
              </div>
            )}

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 p-4">
              <div>
                <small className="block text-xs font-bold text-slate-500">{isArabic ? "عدد القطع" : "Number of pieces"}</small>
                <strong className="mt-1 block text-xl text-[#073a82]">{pieceCount}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setPieceCount((count) => Math.max(1, count - 1))} className="counter-button">−</button>
                <button type="button" onClick={() => setPieceCount((count) => Math.min(99, count + 1))} className="counter-button">+</button>
              </div>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <small className="block text-xs font-bold text-slate-500">{isArabic ? "التقدير المبدئي" : "Estimated total"}</small>
                <strong className="mt-1 block text-3xl font-black text-[#00a86b]">{pieceCount * 3} QR</strong>
              </div>
              <button type="submit" className="button-primary !bg-[#00a86b]">
                {isArabic ? "إرسال عبر واتساب" : "Send via WhatsApp"}
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      <button type="button" onClick={() => openBooking()} className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#00a86b] text-white shadow-[0_14px_35px_rgba(0,168,107,.35)] transition hover:-translate-y-1 hover:scale-105" aria-label="Book a pickup">
        <Icon name="phone" className="h-6 w-6" />
      </button>
    </div>
  );
}
