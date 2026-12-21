// Backend endpoint configuration
const SUPABASE_FUNCTIONS_URL = "https://qiydjmqmlrxvpnehngpn.supabase.co/functions/v1";

const I18N = {
  en: {
    nav_programs: "Programs",
    nav_pricing: "Pricing",
    nav_terms: "Terms & Privacy",
    hero_badge: "14-DAY FREE PRO TRIAL • ZERO SIGN-UP FRICTION",
    hero_title: "Forge Real Strength. Science-Backed & Measurable.",
    hero_sub: "Personalized training built from your exact equipment inventory and physical baseline—from Fat Loss and Home Gym barbell setups (3 cm / 5 cm) to specialized Police, Military & Service Academy Samapta readiness tracks.",
    dl_android: "Download Android (APK)",
    dl_ios: "Download iOS (App Store)",
    dl_note: "Direct download with zero required forms. Your 14-day Pro trial activates automatically on first launch.",
    prog_title: "Science-Based Adaptive Curriculum",
    p1_title: "Bodyweight Foundation",
    p1_desc: "Equipment-free fundamentals, automated rest timer, BMI/TDEE calculator, and your last 7 workout logs.",
    p2_title: "Home Gym, Commercial Gym & Samapta",
    p2_desc: "Tailored for Standard 3 cm / Olympic 5 cm barbells, owned plate pairs, custom pulley ropes, Commercial Gym powerbuilding, and 12-week Samapta A & B readiness + 1RM tracking.",
    p3_title: "Adaptive Builder & Macros",
    p3_desc: "Auto-regulated load and volume based on weekly RPE feedback, dynamic daily calorie/macro targets, and monthly community challenges.",
    price_title: "Choose Your Plan & Activate via QRIS",
    bill_monthly: "Monthly",
    bill_yearly: "Yearly (Save 34%)",
    pro_f1: "All Fat Loss, Muscle Gain, Home Gym & Commercial Gym programs",
    pro_f2: "Specialized Police/Military/Academy Samapta A & B prep",
    pro_f3: "1RM tracking, Plate Calculator (3 cm / 5 cm) & body charts",
    pro_f4: "Offline movement guides, CSV export & shareable cards",
    ultra_f1: "Everything in Pro",
    ultra_f2: "Automatic adaptive program builder from RPE feedback",
    ultra_f3: "Dynamic daily calorie & macro targets",
    ultra_f4: "Monthly community challenges & groups",
    btn_buy_pro: "Activate Pro via QRIS",
    btn_buy_ultra: "Activate Ultra via QRIS",
    modal_sub: "Enter your Device ID from Profile & Settings inside the FORTIS app so your license activates automatically.",
    btn_gen_qris: "Generate QRIS Code"
  },
  id: {
    nav_programs: "Program",
    nav_pricing: "Harga",
    nav_terms: "Syarat & Privasi",
    hero_badge: "14-DAY FREE PRO TRIAL • TANPA LOGIN RUMIT",
    hero_title: "Fortis Kekuatan Sejati. Berbasis Sains & Terukur.",
    hero_sub: "Program latihan personal berdasarkan inventaris alat lengkap (barbell 3 cm / 5 cm, plate, tali pulley custom) dan asesmen fisik Anda—dari Fat Loss hingga Samapta Polri/TNI/Kedinasan.",
    dl_android: "Unduh Android (APK)",
    dl_ios: "Unduh iOS (App Store)",
    dl_note: "Unduh langsung tanpa formulir pendaftaran. Uji coba Pro 14 hari aktif otomatis sejak instalasi pertama.",
    prog_title: "Kurikulum Adaptif & Berbasis Sains",
    p1_title: "Bodyweight Foundation",
    p1_desc: "Pola gerak dasar tanpa alat, timer istirahat otomatis, kalkulator BMI/TDEE, dan riwayat 7 sesi terakhir.",
    p2_title: "Home Gym, Commercial Gym & Samapta",
    p2_desc: "Disesuaikan untuk barbell 3 cm / 5 cm, pasangan plate yang dimiliki, tali pulley custom, Commercial Gym, dan jalur 12 minggu Samapta A & B + pelacakan 1RM.",
    p3_title: "Adaptive Builder & Makro",
    p3_desc: "Penyesuaian beban & volume otomatis dari feedback RPE mingguan, target kalori/makro harian, dan tantangan komunitas.",
    price_title: "Pilih Paket & Aktivasi Instan via QRIS",
    bill_monthly: "Bulanan",
    bill_yearly: "Tahunan (Hemat 34%)",
    pro_f1: "Semua program Fat Loss, Muscle Gain, Home Gym & Commercial Gym",
    pro_f2: "Program khusus Kesamaptaan Taruna/Polri/TNI (Samapta A & B)",
    pro_f3: "Pelacakan 1RM, Kalkulator Plate (3 cm / 5 cm) & grafik tubuh",
    pro_f4: "Panduan gerakan offline, ekspor CSV & kartu ringkasan",
    ultra_f1: "Seluruh fitur lengkap paket Pro",
    ultra_f2: "Penyusun program adaptif otomatis berbasis feedback RPE",
    ultra_f3: "Kalkulator target kalori & makro harian dinamis",
    ultra_f4: "Akses tantangan & grup komunitas bulanan",
    btn_buy_pro: "Aktifkan Pro via QRIS",
    btn_buy_ultra: "Aktifkan Ultra via QRIS",
    modal_sub: "Masukkan Device ID dari menu Profile & Settings di aplikasi FORTIS agar lisensi aktif otomatis di perangkat Anda.",
    btn_gen_qris: "Buat Kode QRIS"
  }
};

let currentLang = "en";
let billingCycle = "monthly";
let selectedTier = "pro";
let pollTimer = null;

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });
  const proRef = document.getElementById("proGlobalRef");
  const ultraRef = document.getElementById("ultraGlobalRef");
  if (proRef) proRef.style.display = currentLang === "en" ? "block" : "none";
  if (ultraRef) ultraRef.style.display = currentLang === "en" ? "block" : "none";
  updatePrices();
}

function updatePrices() {
  const proEl = document.getElementById("proPrice");
  const ultraEl = document.getElementById("ultraPrice");
  const suffix = billingCycle === "monthly" ? (currentLang === "id" ? "/bln" : "/mo") : (currentLang === "id" ? "/thn" : "/yr");
  const setPrice = (el, amount) => {
    el.textContent = amount;
    const sp = document.createElement("span");
    sp.textContent = suffix;
    el.appendChild(sp);
  };
  setPrice(proEl, billingCycle === "monthly" ? "Rp 19.000" : "Rp 149.000");
  setPrice(ultraEl, billingCycle === "monthly" ? "Rp 49.000" : "Rp 399.000");
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "id" : "en";
  applyTranslations();
});

document.getElementById("billMonthly").addEventListener("click", () => {
  billingCycle = "monthly";
  document.getElementById("billMonthly").classList.add("active");
  document.getElementById("billYearly").classList.remove("active");
  updatePrices();
});

document.getElementById("billYearly").addEventListener("click", () => {
  billingCycle = "yearly";
  document.getElementById("billYearly").classList.add("active");
  document.getElementById("billMonthly").classList.remove("active");
  updatePrices();
});

function openCheckout(tier) {
  selectedTier = tier;
  document.getElementById("modalTitle").textContent =
    currentLang === "en"
      ? `Activate FORTIS ${tier.toUpperCase()} (${billingCycle})`
      : `Aktivasi FORTIS ${tier.toUpperCase()} (${billingCycle})`;
  document.getElementById("stepInput").classList.remove("hidden");
  document.getElementById("stepQr").classList.add("hidden");
  document.getElementById("qrisModal").classList.remove("hidden");
}

function closeCheckout() {
  document.getElementById("qrisModal").classList.add("hidden");
  if (pollTimer) clearInterval(pollTimer);
}

async function submitQrisOrder() {
  const deviceId = document.getElementById("deviceIdInput").value.trim();
  if (!deviceId) {
    alert(currentLang === "id" ? "Masukkan Device ID Anda terlebih dahulu." : "Please enter your Device ID first.");
    return;
  }

  const btn = document.getElementById("generateQrisBtn");
  btn.disabled = true;
  btn.textContent = currentLang === "en" ? "Processing..." : "Memproses...";

  try {
    const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/create-payment-link`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: deviceId, tier: selectedTier, billing_cycle: billingCycle })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to generate QRIS");

    document.getElementById("stepInput").classList.add("hidden");
    document.getElementById("stepQr").classList.remove("hidden");
    document.getElementById("qrImage").src = data.qris_url;
    document.getElementById("qrAmount").textContent = `Rp ${Number(data.amount_idr).toLocaleString("id-ID")}`;
    document.getElementById("qrStatus").textContent = currentLang === "id" ? "Scan QRIS di atas. Menunggu pembayaran..." : "Scan the QRIS above. Waiting for payment...";

    pollOrderStatus(data.order_id);
  } catch (err) {
    alert(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = I18N[currentLang].btn_gen_qris;
  }
}

function pollOrderStatus(orderId) {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(async () => {
    try {
      const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/create-payment-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "check_status", order_id: orderId })
      });
      const data = await res.json();
      if (data.order?.status === "paid") {
        clearInterval(pollTimer);
        document.getElementById("qrStatus").textContent =
          currentLang === "en"
            ? "✅ Payment confirmed! Your license is now active on your device."
            : "✅ Pembayaran berhasil! Lisensi sudah aktif di perangkat Anda.";
        document.getElementById("qrStatus").style.color = "#4ade80";
      }
    } catch (_) {}
  }, 4000);
}

applyTranslations();
