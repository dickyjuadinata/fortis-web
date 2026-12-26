const RELEASE_LINKS = {
  androidApk: "/Fortis.apk",
  iosIpa: "/Fortis.ipa",
};

const I18N = {
  en: {
    nav_features: "Features",
    nav_programs: "Programs",
    nav_how: "How It Works",
    nav_terms: "Terms & Privacy",
    hero_badge: "BETA RELEASE • COMING SOON TO GOOGLE PLAY",
    hero_title: "Train Smarter. Track Every Muscle. Built With Science.",
    hero_sub: "Personalized strength, hypertrophy, and Samapta readiness built around your exact equipment, body baseline, and recovery—complete with post-workout trained muscle cards.",
    dl_android: "Download Android (.APK)",
    dl_ios: "Download iOS (.IPA)",
    dl_note: "Latest beta builds are available for direct download ahead of full Google Play Store launch.",
    trust_badge: "Youth-Safe Community • Read Child Protection Policy →",
    m1: "Exercise Guides",
    m2: "Auto Progression",
    m3: "Samapta Readiness",
    m4: "Age-Isolated Feed",
    feat_title: "Everything You Need in One Training Companion",
    feat_sub: "Designed for focused sessions without clutter—from warm-up mobility to sharing your finished muscle map.",
    f1_title: "Warm-Up → Ramp-Up → Core",
    f1_desc: "Follow proper sport-science sequencing: dynamic mobility first, automatic ramp-up sets second, then tracked working sets with rest timers.",
    f2_title: "Trained Muscle Share Cards",
    f2_desc: "Finish a workout, pick the stats you want to show, add a caption or your own photo, and post your highlighted muscle card to the Feed.",
    f3_title: "Built Around Your Gear",
    f3_desc: "Automatic substitutions for joint sensitivities, plate calculators for 3 cm & 5 cm barbells, and saved workout history right on your device.",
    prog_title: "Training Tracks for Every Goal",
    p1_title: "Bodyweight & Fat Loss",
    p1_desc: "Zero-machine strength progression using tempo, leverage, and sustainable conditioning.",
    p2_title: "Home Gym & Powerbuilding",
    p2_desc: "Structured hypertrophy and strength blocks tuned to the exact dumbbells, plates, and bars you own.",
    p3_title: "Samapta & Youth Athlete",
    p3_desc: "12-week Police/Military/Academy Samapta conditioning and supervised age-appropriate LTAD tracks.",
    how_title: "How It Works",
    h1_title: "Set Baseline & Gear",
    h1_desc: "Choose your goal, weekly schedule, joint filters, and available equipment in under a minute.",
    h2_title: "Train & Log Sets",
    h2_desc: "Tap Start Workout, log reps and load with live rest timers, and get progression cues based on RPE.",
    h3_title: "Share Your Progress",
    h3_desc: "Review your session summary, highlight trained muscles, and connect with athletes in your program.",
    cta_title: "Try the Beta Build Today",
    cta_sub: "Download the latest Android APK or iOS IPA build directly. Full distribution is migrating to Google Play Store.",
  },
  id: {
    nav_features: "Fitur",
    nav_programs: "Program",
    nav_how: "Cara Kerja",
    nav_terms: "Syarat & Privasi",
    hero_badge: "RILIS BETA • SEGERA HADIR DI GOOGLE PLAY",
    hero_title: "Latihan Lebih Cerdas. Pantau Setiap Otot. Berbasis Sains.",
    hero_sub: "Program kekuatan, hipertrofi, dan kesiapan Samapta yang disesuaikan dengan alat, kondisi tubuh, dan pemulihanmu—lengkap dengan kartu otot terlatih usai sesi.",
    dl_android: "Unduh Android (.APK)",
    dl_ios: "Unduh iOS (.IPA)",
    dl_note: "Rilis beta terbaru tersedia untuk unduhan langsung menjelang peluncuran penuh di Google Play Store.",
    trust_badge: "Komunitas Aman untuk Anak • Baca Kebijakan Perlindungan Anak →",
    m1: "Panduan Gerakan",
    m2: "Progres Otomatis",
    m3: "Kesiapan Samapta",
    m4: "Feed Terisolasi Usia",
    feat_title: "Semua Kebutuhan Latihan dalam Satu Aplikasi",
    feat_sub: "Dirancang fokus tanpa gangguan—mulai dari pemanasan dinamis hingga berbagi peta otot yang baru dilatih.",
    f1_title: "Warm-Up → Ramp-Up → Inti",
    f1_desc: "Urutan sesuai sport science: mobilitas dinamis dulu, set ramp-up beban otomatis, lalu set inti dengan timer istirahat.",
    f2_title: "Kartu Otot Terlatih",
    f2_desc: "Selesaikan latihan, pilih statistik yang ingin ditampilkan, tambah caption atau foto sendiri, lalu bagikan kartu otot ke Feed.",
    f3_title: "Menyesuaikan Alat Kamu",
    f3_desc: "Penggantian gerakan otomatis untuk sendi sensitif, kalkulator beban barbel 3 cm & 5 cm, dan riwayat latihan tersimpan di perangkat.",
    prog_title: "Pilihan Program Sesuai Tujuan",
    p1_title: "Bodyweight & Fat Loss",
    p1_desc: "Progres kekuatan tanpa mesin dengan tempo, leverage, dan pengondisian yang berkelanjutan.",
    p2_title: "Home Gym & Powerbuilding",
    p2_desc: "Blok hipertrofi dan kekuatan terstruktur sesuai stok dumbbell, plate, dan barbel yang kamu miliki.",
    p3_title: "Samapta & Youth Athlete",
    p3_desc: "Persiapan Samapta TNI/Polri 12 minggu dan program LTAD sesuai usia dengan pengawasan orang tua/pelatih.",
    how_title: "Cara Kerja",
    h1_title: "Atur Profil & Alat",
    h1_desc: "Pilih tujuan, jadwal mingguan, filter sendi sensitif, dan daftar alat dalam hitungan detik.",
    h2_title: "Latihan & Catat Set",
    h2_desc: "Tekan Mulai Workout, catat repetisi dan beban dengan timer istirahat, serta panduan progres berbasis RPE.",
    h3_title: "Bagikan Progresmu",
    h3_desc: "Lihat ringkasan sesi, sorot otot terlatih, dan terhubung dengan atlet di program yang sama.",
    cta_title: "Coba Versi Beta Hari Ini",
    cta_sub: "Unduh versi terbaru Android APK atau iOS IPA secara langsung. Distribusi penuh sedang bermigrasi ke Google Play Store.",
  },
};

["btnAndroid", "btnAndroid2"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = RELEASE_LINKS.androidApk;
});
["btnIos", "btnIos2"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = RELEASE_LINKS.iosIpa;
});

let currentLang = "en";
const btn = document.getElementById("langToggle");

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

if (btn) btn.addEventListener("click", () => applyLang(currentLang === "en" ? "id" : "en"));
applyLang("en");

// Auto-resolve exact direct download URLs for .apk and .ipa from latest release (no page redirect)
function bindDirectDownloads() {
  ["btnAndroid", "btnAndroid2"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.href = RELEASE_LINKS.androidApk; el.setAttribute("download", "Fortis.apk"); el.removeAttribute("target"); }
  });
  ["btnIos", "btnIos2"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.href = RELEASE_LINKS.iosIpa; el.setAttribute("download", "Fortis.ipa"); el.removeAttribute("target"); }
  });
}
bindDirectDownloads();


// --- Web Analytics (Visitors & Downloads via Supabase RPC) ---
const FORTIS_SB_URL = "https://qiydjmqmlrxvpnehngpn.supabase.co";
const FORTIS_SB_KEY = "sb_publishable_vpQ7qgmu9tMharAgFI1kAA_13iUlI-F";

function getOrCreateFortisVisitorId() {
  const KEY = "fortis_visitor_id";
  try {
    let vid = localStorage.getItem(KEY);
    if (vid && vid.length >= 10) return vid;
    vid = (typeof crypto !== "undefined" && crypto.randomUUID)
      ? crypto.randomUUID()
      : ("v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 12));
    localStorage.setItem(KEY, vid);
    return vid;
  } catch (_) {
    return "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 12);
  }
}

function logFortisWebEvent(eventType) {
  try {
    fetch(`${FORTIS_SB_URL}/rest/v1/rpc/log_web_event`, {
      method: "POST",
      headers: {
        "apikey": FORTIS_SB_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_event_type: eventType,
        p_visitor_id: getOrCreateFortisVisitorId(),
        p_page_path: window.location.pathname || "/",
        p_referrer: document.referrer ? document.referrer.slice(0, 300) : ""
      }),
      keepalive: true
    }).catch(() => {});
  } catch (_) {}
}

try {
  const PV_KEY = "fortis_pv_logged_v1";
  if (!sessionStorage.getItem(PV_KEY)) {
    sessionStorage.setItem(PV_KEY, "1");
    logFortisWebEvent("page_view");
  }
} catch (_) {
  logFortisWebEvent("page_view");
}

["btnAndroid", "btnAndroid2"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", () => logFortisWebEvent("download_android"));
});
["btnIos", "btnIos2"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", () => logFortisWebEvent("download_ios"));
});
