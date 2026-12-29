import "./home.css";

type Locale = "en" | "fa";
type Theme = "dark" | "light";

const copy: Record<Locale, Record<string, string>> = {
  en: {
    skip:"Skip to content",navProduct:"Product",navMethod:"Method",account:"Account",
    eyebrow:"POITX / GENERATIVE DESIGN",status:"IN DEVELOPMENT",heroOne:"Ideas have",heroTwo:"dimensions.",
    heroDescription:"A prompt-led 3D design environment in development — built to translate structured intent into editable geometry.",
    heroAction:"Create an account",heroSecondary:"Explore the method",heroFootnote:"FROM LANGUAGE TO GEOMETRY",
    visualLabel:"FORM STUDY",visualCaption:"A MARK BUILT ON FORM",
    principleOne:"STRUCTURED INPUT",principleTwo:"EDITABLE OUTPUT",principleThree:"PRECISE ITERATION",
    productKicker:"THE PRODUCT",productTitle:"Less friction\nbetween idea and form.",
    productDescription:"POITX 3D is being designed around a simple premise: describing what you want should be a meaningful starting point for creating it. The goal is not to hide the geometry, but to make the path into it more direct.",
    specInput:"INPUT",specInputValue:"Structured description",specProcess:"PROCESS",specProcessValue:"Intent → geometry",specOutput:"OUTPUT",specOutputValue:"Editable 3D form",
    methodKicker:"THE METHOD",methodTitle:"A disciplined path\nfrom prompt to model.",methodDescription:"Three deliberate stages. Each one reduces ambiguity before the next begins.",
    stepOneTitle:"Specify",stepOneText:"Define purpose, dimensions, constraints and the details that determine the result.",
    stepTwoTitle:"Construct",stepTwoText:"Translate the description into a coherent spatial structure, not a vague visual guess.",
    stepThreeTitle:"Refine",stepThreeText:"Inspect the geometry, adjust its parameters and develop the model through iteration.",
    closingKicker:"THE NEXT DIMENSION STARTS HERE",closingTitle:"Think clearly.\nBuild precisely.",
    closingDescription:"The POITX 3D workspace is in development. Create an account to establish your place in the product.",
    closingAction:"Enter POITX",footerNote:"Ideas have dimensions."
  },
  fa: {
    skip:"رفتن به محتوای اصلی",navProduct:"محصول",navMethod:"روش کار",account:"حساب کاربری",
    eyebrow:"POITX / طراحی مولد",status:"در حال توسعه",heroOne:"ایده‌ها",heroTwo:"بُعد دارند.",
    heroDescription:"محیطی برای طراحی سه‌بعدی مبتنی بر پرامپت که با هدف تبدیل خواسته‌های ساختارمند به هندسه‌ای قابل ویرایش در حال توسعه است.",
    heroAction:"ایجاد حساب کاربری",heroSecondary:"آشنایی با روش کار",heroFootnote:"از زبان تا هندسه",
    visualLabel:"مطالعه فرم",visualCaption:"نشانی بر پایه فرم",
    principleOne:"ورودی ساختارمند",principleTwo:"خروجی قابل ویرایش",principleThree:"اصلاح دقیق",
    productKicker:"محصول",productTitle:"فاصله کمتر<br>میان ایده و فرم.",
    productDescription:"POITX 3D بر پایه این ایده شکل می‌گیرد که توصیف دقیق خواسته باید نقطه شروعی معنادار برای ساخت آن باشد. هدف پنهان‌کردن هندسه نیست؛ هدف، مستقیم‌تر کردن مسیر رسیدن به آن است.",
    specInput:"ورودی",specInputValue:"توصیف ساختارمند",specProcess:"پردازش",specProcessValue:"خواسته ← هندسه",specOutput:"خروجی",specOutputValue:"فرم سه‌بعدی قابل ویرایش",
    methodKicker:"روش کار",methodTitle:"مسیر منظم<br>از پرامپت تا مدل.",methodDescription:"سه مرحله سنجیده؛ هر مرحله ابهام را پیش از ورود به مرحله بعد کاهش می‌دهد.",
    stepOneTitle:"تعیین مشخصات",stepOneText:"هدف، ابعاد، محدودیت‌ها و جزئیاتی را تعیین کن که نتیجه را شکل می‌دهند.",
    stepTwoTitle:"ساخت",stepTwoText:"توصیف را به ساختاری فضایی و منسجم تبدیل کن، نه حدسی مبهم از ظاهر مدل.",
    stepThreeTitle:"اصلاح",stepThreeText:"هندسه را بررسی کن، پارامترها را تنظیم کن و مدل را با تکرارهای حساب‌شده توسعه بده.",
    closingKicker:"بُعد بعدی از اینجا آغاز می‌شود",closingTitle:"شفاف فکر کن.<br>دقیق بساز.",
    closingDescription:"فضای کاری POITX 3D در حال توسعه است. با ایجاد حساب کاربری، جایگاهت را در محصول ایجاد کن.",
    closingAction:"ورود به POITX",footerNote:"ایده‌ها بُعد دارند."
  }
};

const root = document.documentElement;
const languageButton = document.querySelector<HTMLButtonElement>("#language-toggle");
const themeButton = document.querySelector<HTMLButtonElement>("#theme-toggle");
const menuButton = document.querySelector<HTMLButtonElement>("#menu-toggle");
const nav = document.querySelector<HTMLElement>("#site-nav");
const year = document.querySelector<HTMLElement>("#year");
let locale: Locale = "en";

function safeRead(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeWrite(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ }
}
function applyLocale(next: Locale): void {
  locale = next;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  document.querySelectorAll<HTMLElement>("[data-copy]").forEach((element) => {
    const key = element.dataset.copy || "";
    const value = copy[locale][key];
    if (value !== undefined) element.innerHTML = value.replace(/\n/g, "<br>");
  });
  if (languageButton) {
    languageButton.textContent = locale === "fa" ? "EN" : "فا";
    languageButton.setAttribute("aria-label", locale === "fa" ? "Switch to English" : "تغییر زبان به انگلیسی");
  }
  safeWrite("poitx-locale", locale);
}
function applyTheme(theme: Theme): void {
  root.dataset.theme = theme;
  if (themeButton) {
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeButton.title = theme === "dark" ? "Light theme" : "Dark theme";
  }
  safeWrite("poitx-theme", theme);
}
const savedLocale = safeRead("poitx-locale");
const browserLocale = navigator.language.toLowerCase().startsWith("fa") ? "fa" : "en";
applyLocale(savedLocale === "fa" || savedLocale === "en" ? savedLocale : browserLocale);
applyTheme(safeRead("poitx-theme") === "light" ? "light" : "dark");

languageButton?.addEventListener("click", () => applyLocale(locale === "en" ? "fa" : "en"));
themeButton?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
menuButton?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open") ?? false;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? (locale === "fa" ? "بستن منو" : "Close menu") : (locale === "fa" ? "بازکردن منو" : "Open menu"));
});
nav?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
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
}
