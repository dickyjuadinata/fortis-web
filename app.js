const I18N = {
  en: {
    nav_programs: "Programs",
    nav_safety: "Youth Safety",
    nav_terms: "Terms & Privacy",
    hero_badge: "PUBLIC BETA • SCIENCE-BASED TRAINING",
    hero_title: "Forge Real Strength. Science-Backed & Measurable.",
    hero_sub: "Personalized training built from your exact equipment inventory and physical baseline—from Bodyweight and Home Gym setups to Police, Military & Service Academy Samapta readiness and Youth Athlete development.",
    dl_android: "Request Android Beta",
    dl_ios: "Request iOS Beta",
    dl_note: "Self-service payments are disabled during Public Beta. Need help? Contact fortis.axonlabs@gmail.com.",
    prog_title: "Science-Based Adaptive Curriculum",
    p1_title: "Bodyweight & Mobility",
    p1_desc: "Equipment-free fundamentals, dynamic warm-ups, progressive ramp-up sets, automated rest timer, and trained muscle visual cards.",
    p2_title: "Home Gym, Commercial Gym & Samapta",
    p2_desc: "Tailored for Standard 3 cm / Olympic 5 cm barbells, owned plate pairs, powerbuilding, and 12-week Samapta A & B readiness + 1RM tracking.",
    p3_title: "Community Feed & Muscle Cards",
    p3_desc: "Finish a session, choose your stats, add a caption or photo, and share your trained muscle card with athletes in your program.",
    safety_title: "Strict Child & Youth Safety",
    s1_tag: "AUDIENCE ISOLATION",
    s1_title: "Youth & Adult Feeds Are Strictly Separated",
    s1_desc: "Users under 18 or enrolled in Youth Athlete programs are automatically placed in an isolated tier. Adults cannot view, search, follow, or message youth accounts.",
    s2_tag: "PRIVACY FIRST",
    s2_title: "DMs Disabled & Minimal Data for Minors",
    s2_desc: "1-on-1 Direct Messaging is disabled for youth accounts. Body measurements are never publicly displayed, and parents may request data deletion anytime via support.",
  },
  id: {
    nav_programs: "Program",
    nav_safety: "Keamanan Anak",
    nav_terms: "Syarat & Privasi",
    hero_badge: "PUBLIC BETA • LATIHAN BERBASIS SAINS",
    hero_title: "Bangun Kekuatan Nyata. Terukur & Berbasis Sains.",
    hero_sub: "Program latihan personal sesuai peralatan dan kondisi fisikmu—mulai dari Bodyweight dan Home Gym hingga kesiapan Samapta TNI/Polri serta pembinaan Youth Athlete.",
    dl_android: "Minta Beta Android",
    dl_ios: "Minta Beta iOS",
    dl_note: "Pembayaran mandiri dinonaktifkan selama Public Beta. Butuh bantuan? Hubungi fortis.axonlabs@gmail.com.",
    prog_title: "Kurikulum Adaptif Berbasis Sains",
    p1_title: "Bodyweight & Mobilitas",
    p1_desc: "Dasar latihan tanpa alat, pemanasan dinamis, set ramp-up progresif, timer istirahat otomatis, dan kartu visual otot terlatih.",
    p2_title: "Home Gym, Commercial Gym & Samapta",
    p2_desc: "Disesuaikan untuk barbel 3 cm / 5 cm, stok beban yang dimiliki, powerbuilding, serta kesiapan Samapta A & B 12 minggu + tracking 1RM.",
    p3_title: "Feed Komunitas & Kartu Otot",
    p3_desc: "Selesaikan latihan, pilih statistik, tambah caption atau foto, lalu bagikan kartu otot terlatih ke sesama pengguna program.",
    safety_title: "Perlindungan Anak & Remaja yang Ketat",
    s1_tag: "ISOLASI AUDIENS",
    s1_title: "Feed Youth & Dewasa Terpisah Total",
    s1_desc: "Pengguna di bawah 18 tahun atau di program Youth Athlete otomatis masuk ke ruang terisolasi. Akun dewasa tidak bisa melihat, mencari, mengikuti, atau menghubungi akun youth.",
    s2_tag: "PRIVASI UTAMA",
    s2_title: "DM Dimatikan & Data Minimal untuk Anak",
    s2_desc: "Pesan langsung (DM) 1-on-1 dinonaktifkan untuk akun youth. Ukuran tubuh tidak pernah ditampilkan publik, dan orang tua dapat meminta penghapusan data kapan saja.",
  },
};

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

if (btn) {
  btn.addEventListener("click", () => applyLang(currentLang === "en" ? "id" : "en"));
}
applyLang("en");
