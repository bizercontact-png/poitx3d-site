import "./home.css";

type Locale = "en" | "fa";
type Scene = "object" | "architecture" | "product";

const strings: Record<Locale, Record<string, string>> = {
  en: {
    navVision:"Vision",navCapabilities:"Capabilities",navProcess:"How it works",navAccount:"Project status",
    heroEyebrow:"A NEW DIMENSION OF CREATION",heroTitleTop:"Ideas become",heroTitleBottom:"dimensions.",
    heroDescription:"A new approach to 3D creation is taking shape. POITX 3D is being built to help turn clear ideas into thoughtful, editable three-dimensional forms.",
    heroPrimary:"Explore the vision",heroSecondary:"See the workflow",heroMeta:"FROM LANGUAGE TO FORM · PRODUCT IN DEVELOPMENT",
    previewLabel:"POITX / CONCEPT STUDIO",previewSubline:"A STUDY IN FORM",
    promptObject:"“An object shaped by light, balance and geometry.”",promptArchitecture:"“A calm architectural space built from clean geometry.”",promptProduct:"“A minimal product concept with a precise silhouette.”",
    sceneObject:"Object",sceneArchitecture:"Space",sceneProduct:"Product",previewFootnote:"VISUAL DIRECTION · NOT A LIVE GENERATOR",
    signalOne:"PROMPT-LED THINKING",signalTwo:"EDITABLE BY DESIGN",signalThree:"BUILT FOR ITERATION",
    capKicker:"THE PRODUCT DIRECTION",capTitle:"Creation should feel\nmore natural.",capIntro:"The ambition is not simply to make 3D models. It is to make the distance between an idea and a useful 3D starting point feel smaller.",
    capOneTitle:"Start with language",capOneText:"Describe what you imagine in clear, structured words. The intended experience begins with your idea—not a blank grid.",
    capTwoTitle:"Think in dimensions",capTwoText:"Explore shape, proportion and spatial relationships through a visual language designed around three dimensions.",
    capThreeTitle:"Keep room to refine",capThreeText:"The goal is useful creative control: a starting form that can be inspected, adjusted and developed further.",
    processKicker:"THE INTENDED WORKFLOW",processTitle:"A simple path\nfrom thought to form.",processIntro:"This is the experience POITX 3D is being designed toward. The interactive 3D workspace is still in development.",
    stepOneTitle:"Describe",stepOneText:"Put the idea into words. Add purpose, proportions and the details that matter.",
    stepTwoTitle:"Shape",stepTwoText:"Translate intent into a visual direction and a clear three-dimensional structure.",
    stepThreeTitle:"Refine",stepThreeText:"Review the result, adjust what matters and keep developing the design.",
    closingKicker:"THE NEXT DIMENSION STARTS WITH AN IDEA",closingTitle:"Think it.\nThen give it form.",
    closingText:"POITX 3D is in development. Follow the project as the foundations of the creative workspace take shape.",
    closingButton:"Explore the workflow",footerNote:"A new dimension of creation."
  },
  fa: {
    navVision:"چشم‌انداز",navCapabilities:"قابلیت‌ها",navProcess:"روند کار",navAccount:"وضعیت پروژه",
    heroEyebrow:"بُعد تازه‌ای از آفرینش",heroTitleTop:"ایده‌ها به",heroTitleBottom:"بُعد تبدیل می‌شوند.",
    heroDescription:"رویکردی تازه به طراحی سه‌بعدی در حال شکل‌گیری است. POITX 3D با این هدف توسعه می‌یابد که ایده‌های روشن را به فرم‌های سه‌بعدی دقیق و قابل ویرایش تبدیل کند.",
    heroPrimary:"مشاهده چشم‌انداز",heroSecondary:"مشاهده روند کار",heroMeta:"از زبان تا فرم · محصول در حال توسعه",
    previewLabel:"POITX / استودیوی مفهومی",previewSubline:"مطالعه فرم",
    promptObject:"«شیئی شکل‌گرفته از نور، تعادل و هندسه.»",promptArchitecture:"«فضایی معماری و آرام بر پایه هندسه‌ای شفاف.»",promptProduct:"«طرحی مینیمال از یک محصول با خطوط دقیق.»",
    sceneObject:"شیء",sceneArchitecture:"فضا",sceneProduct:"محصول",previewFootnote:"نمای مفهومی · نه مولد سه‌بعدی فعال",
    signalOne:"شروع با توصیف",signalTwo:"طراحی قابل ویرایش",signalThree:"ساخته‌شده برای اصلاح",
    capKicker:"جهت‌گیری محصول",capTitle:"آفرینش باید\nطبیعی‌تر باشد.",capIntro:"هدف فقط ساخت مدل سه‌بعدی نیست؛ هدف این است که فاصله میان یک ایده و رسیدن به نقطه شروعی کاربردی در فضای سه‌بعدی کمتر شود.",
    capOneTitle:"با زبان شروع کن",capOneText:"چیزی را که تصور می‌کنی با واژه‌هایی روشن و ساختارمند توصیف کن. تجربه مطلوب از ایده تو آغاز می‌شود، نه از یک صفحه خالی.",
    capTwoTitle:"سه‌بعدی فکر کن",capTwoText:"شکل، تناسب و روابط فضایی را با زبان بصری‌ای بررسی کن که بر پایه سه بُعد طراحی شده است.",
    capThreeTitle:"برای اصلاح آزادی داشته باش",capThreeText:"هدف، کنترل خلاقانه و کاربردی است؛ فرمی آغازین که بتوان آن را بررسی، تنظیم و توسعه داد.",
    processKicker:"روند کاری موردنظر",processTitle:"مسیر ساده‌ای\nاز فکر تا فرم.",processIntro:"این تجربه‌ای است که POITX 3D برای رسیدن به آن طراحی می‌شود. فضای کاری سه‌بعدی تعاملی هنوز در دست توسعه است.",
    stepOneTitle:"توصیف",stepOneText:"ایده را به واژه تبدیل کن. هدف، تناسبات و جزئیات مهم را مشخص کن.",
    stepTwoTitle:"شکل‌دهی",stepTwoText:"خواسته را به یک جهت بصری و ساختار سه‌بعدی روشن تبدیل کن.",
    stepThreeTitle:"اصلاح",stepThreeText:"نتیجه را بررسی کن، بخش‌های مهم را تنظیم کن و طراحی را توسعه بده.",
    closingKicker:"بُعد بعدی با یک ایده آغاز می‌شود",closingTitle:"تصورش کن.\nبه آن فرم بده.",
    closingText:"POITX 3D در حال توسعه است. با شکل‌گیری پایه‌های این فضای خلاقانه، مسیر پروژه را دنبال کن.",
    closingButton:"مشاهده روند کار",footerNote:"بُعد تازه‌ای از آفرینش."
  }
};

const root = document.documentElement;
const languageButton = document.querySelector<HTMLButtonElement>("#language-toggle");
const menuButton = document.querySelector<HTMLButtonElement>("#menu-toggle");
const nav = document.querySelector<HTMLElement>("#site-nav");
const stage = document.querySelector<HTMLElement>("#visual-stage");
const prompt = document.querySelector<HTMLElement>("#demo-prompt");
const controls = document.querySelector<HTMLElement>("#preview-controls");
const year = document.querySelector<HTMLElement>("#year");

let locale: Locale = navigator.language.toLowerCase().startsWith("fa") ? "fa" : "en";

function applyLocale(next: Locale): void {
  locale = next;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n ?? "";
    const value = strings[locale][key];
    if (value) element.textContent = value.replace(/\\n/g, "\n");
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder ?? "";
    if (strings[locale][key]) element.setAttribute("placeholder", strings[locale][key]);
  });
  if (languageButton) {
    languageButton.textContent = locale === "fa" ? "EN" : "فا";
    languageButton.setAttribute("aria-label", locale === "fa" ? "Switch to English" : "تغییر زبان به انگلیسی");
  }
  updatePrompt((stage?.dataset.scene as Scene) || "object");
}

function updatePrompt(scene: Scene): void {
  if (prompt) prompt.textContent = strings[locale][scene === "object" ? "promptObject" : scene === "architecture" ? "promptArchitecture" : "promptProduct"];
}

languageButton?.addEventListener("click", () => applyLocale(locale === "en" ? "fa" : "en"));

menuButton?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? (locale === "fa" ? "بستن منو" : "Close menu") : (locale === "fa" ? "بازکردن منو" : "Open menu"));
});

nav?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

controls?.querySelectorAll<HTMLButtonElement>("[data-scene-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    const scene = button.dataset.sceneChoice as Scene;
    if (!scene || !stage) return;
    stage.dataset.scene = scene;
    controls.querySelectorAll<HTMLButtonElement>("[data-scene-choice]").forEach((option) => {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    updatePrompt(scene);
  });
});

if (year) year.textContent = String(new Date().getFullYear());

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => element.classList.add("is-visible"));
}

applyLocale(locale);
