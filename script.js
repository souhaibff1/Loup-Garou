const translations = {
  ar: {
    badge: "الإصدار 1.0 • أندرويد 5.0+",
    subtitle: "تطبيق توزيع أدوار لعبة المستذئب (Loup-Garou) بواجهة أنيقة، ستارة سحب تفاعلية، ويعمل بالكامل بدون إنترنت.",
    downloadBtn: "تحميل APK الآن",
    howToBtn: "طريقة التثبيت",
    metaSize: "الحجم: ~35 KB",
    metaOffline: "يعمل بدون إنترنت",
    metaFree: "مجاني بالكامل",
    mockTotal: "8 لاعبين",
    mockSwipe: "اسحب للأعلى لكشف دورك",
    mockTap: "اضغط للتجربة",
    mockRoleLbl: "دورك هو",
    mockRoleName: "المستذئب",
    featuresTitle: "مميزات التطبيق",
    f1Title: "ستارة كشف الأدوار",
    f1Desc: "اسحب الستارة للأعلى ليرى كل لاعب دوره بسرية تامة قبل تمرير الهاتف للاعب التالي.",
    f2Title: "5 ثيمات لونية",
    f2Desc: "اختر بين الليل، الدموي، الغابة، المحيط، أو الفجر بما يناسب أجواء جلستكم.",
    f3Title: "خفيف وبدون إنترنت",
    f3Desc: "حجم صغير جداً (~35 KB) ولا يحتاج أي اتصال بالإنترنت أو أذونات معقدة.",
    installTitle: "خطوات تثبيت ملف APK",
    s1Title: "حمّل الملف",
    s1Desc: "اضغط على زر \"تحميل APK الآن\" لحفظ ملف Loup-Garo.apk على هاتفك.",
    s2Title: "اسمح بالتثبيت من مصادر غير معروفة",
    s2Desc: "عند فتح الملف، وافق على خيار السماح بالتثبيت من المتصفح أو مدير الملفات.",
    s3Title: "ثبّت وابدأ اللعب",
    s3Desc: "اضغط \"تثبيت\" (Install)، ثم افتح تطبيق Loup Garo وأضف أدوار لعبتك!",
    toastDownloading: "بدأ تحميل Loup-Garo.apk...",
    langBtn: "EN"
  },
  en: {
    badge: "Version 1.0 • Android 5.0+",
    subtitle: "A sleek Werewolf (Loup-Garou) role distribution companion app with an interactive reveal curtain, working 100% offline.",
    downloadBtn: "Download APK",
    howToBtn: "How to Install",
    metaSize: "Size: ~35 KB",
    metaOffline: "Works Offline",
    metaFree: "100% Free",
    mockTotal: "8 Players",
    mockSwipe: "Swipe up to reveal your role",
    mockTap: "Tap to preview",
    mockRoleLbl: "Your role is",
    mockRoleName: "Werewolf",
    featuresTitle: "App Features",
    f1Title: "Interactive Reveal Curtain",
    f1Desc: "Swipe the curtain up so each player can privately view their role before passing the phone.",
    f2Title: "5 Color Themes",
    f2Desc: "Switch between Midnight, Blood, Forest, Ocean, and Dawn to match your game night.",
    f3Title: "Tiny & Offline-Ready",
    f3Desc: "Ultra-lightweight (~35 KB) with no internet connection or intrusive permissions required.",
    installTitle: "How to Install the APK",
    s1Title: "Download the File",
    s1Desc: "Tap \"Download APK\" above to save Loup-Garo.apk to your Android device.",
    s2Title: "Allow Unknown Sources",
    s2Desc: "When prompted, allow your browser or file manager to install apps from unknown sources.",
    s3Title: "Install & Play",
    s3Desc: "Tap Install, open Loup Garo, add your roles, and start the game!",
    toastDownloading: "Downloading Loup-Garo.apk...",
    langBtn: "AR"
  }
};

const themeColors = {
  midnight: "#0b0a14",
  blood: "#0e0709",
  forest: "#07110c",
  ocean: "#060d18",
  dawn: "#f6f1e9"
};

let currentLang = "ar";

const themeDots = document.querySelectorAll(".dot");
const metaTheme = document.getElementById("meta-theme");
const langToggle = document.getElementById("lang-toggle");
const downloadBtn = document.getElementById("download-btn");
const mockCurtain = document.getElementById("mock-curtain");
const toast = document.getElementById("toast");

themeDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const theme = dot.dataset.theme;
    document.documentElement.setAttribute("data-theme", theme);
    metaTheme.setAttribute("content", themeColors[theme] || "#0b0a14");
    themeDots.forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
  });
});

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  langToggle.textContent = dict.langBtn;
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

mockCurtain.addEventListener("click", () => {
  mockCurtain.classList.toggle("open");
});

let toastTimer;
downloadBtn.addEventListener("click", () => {
  toast.textContent = translations[currentLang].toastDownloading;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
});
