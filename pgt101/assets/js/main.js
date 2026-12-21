/* =========================================================
   TAMBAH PERMAINAN & SIMULASI DI SINI
   ---------------------------------------------------------
   Setiap item:
     tajuk     : nama yang dipaparkan
     penerangan: ayat pendek
     pautan    : fail HTML permainan (cth "permainan/kuiz-pinggan/index.html")
                 atau pautan luar (cth "https://scratch.mit.edu/projects/123/embed")
     gambar    : (pilihan) gambar kecil, cth "assets/img/kuiz.jpg"
     ikon      : (pilihan) emoji jika tiada gambar
   Selagi senarai kosong, kad "Akan datang" dipaparkan.
   ========================================================= */
/* bahasa laman: "ms" atau "en" (diingat pada peranti ini) */
const LANG_KEY = "misiSihatBahasa";
let LANG = "ms";
try { const q = new URLSearchParams(location.search).get("lang"); LANG = (q || localStorage.getItem(LANG_KEY)) === "en" ? "en" : "ms"; } catch {}

const GAME_HOST = "https://nikabdulaziz06-art.github.io/";

// Setiap item ada dua versi bahasa: BM dan English
const PERMAINAN = [
  { tajuk: "Gelembung Sihat ✋ (Kamera)", tajukEn: "Healthy Bubbles ✋ (Camera)", peneranganEn: "Control it with your hand! Grab the HEALTHY or NOT HEALTHY bubble and bring it to the portal. 5 questions, time recorded. Best on a laptop with a camera.",
    penerangan: "Kawal dengan pergerakan tangan! Tangkap gelembung SIHAT atau TIDAK SIHAT dan bawa ke portal. 5 soalan, masa direkod. Paling sesuai di laptop berkamera.",
    gambar: "assets/img/game_gelembung.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Gelembung Sihat", pautan: GAME_HOST + "gelembung.html?lang=ms" },
             { label: "🇬🇧 Play (English)", tajuk: "Healthy Bubbles", pautan: GAME_HOST + "gelembung.html?lang=en" } ] },
  { tajuk: "Lari Sihat 3D: Lompat Bertenaga", tajukEn: "Healthy Run 3D: Energy Jump", peneranganEn: "Answer questions to get energy ⚡, jump over obstacles and collect healthy food in 3 lanes!",
    penerangan: "Jawab soalan untuk dapat tenaga ⚡, lompat halangan dan kutip makanan sihat dalam 3 lorong!",
    gambar: "assets/img/game_lari3d.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Lari Sihat 3D", pautan: GAME_HOST + "3d.html" },
             { label: "🇬🇧 Play (English)", tajuk: "Healthy Run 3D", pautan: GAME_HOST + "3d-en.html" } ] },
  { tajuk: "Lari Sihat: Misi Tenaga", tajukEn: "Healthy Run: Energy Mission", peneranganEn: "2D version: answer questions to get energy ⚡, jump over obstacles and trees, pass 5 zones to the FINISH!",
    penerangan: "Versi 2D: jawab soalan untuk dapat tenaga ⚡, lompat halangan dan pokok, lalui 5 zon sampai TAMAT!",
    gambar: "assets/img/game_lari.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Lari Sihat: Misi Tenaga", pautan: GAME_HOST + "index.html" },
             { label: "🇬🇧 Play (English)", tajuk: "Healthy Run: Energy Mission", pautan: GAME_HOST + "index-en.html" } ] },
  { tajuk: "Panjat ke Angkasa Sihat", tajukEn: "Climb to Healthy Space", peneranganEn: "Jump from giant trees to the clouds and up to space. Answer a health question every 10 seconds!",
    penerangan: "Lompat dari pokok gergasi, ke awan hingga ke angkasa. Jawab soalan kesihatan setiap 10 saat!",
    gambar: "assets/img/game_panjat.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Panjat ke Angkasa Sihat", pautan: GAME_HOST + "panjat.html" },
             { label: "🇬🇧 Play (English)", tajuk: "Climb to Healthy Space", pautan: GAME_HOST + "panjat-en.html" } ] },
];

const SIMULASI = [
  { tajuk: "Perjalanan Amir: Dunia Cergas 3D", tajukEn: "Amir's Journey: Active World 3D", peneranganEn: "A free-roam 3D world: school & canteen, bike paths, park and gym. Earn XP, watch your stamina, reach Healthy Weight 100% and race with friends!",
    penerangan: "Dunia 3D bebas jelajah: sekolah & kantin, laluan basikal, taman dan gim. Kumpul XP, jaga stamina, capai Berat Sihat 100% dan lumba bersama kawan!",
    gambar: "assets/img/game_amir.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Perjalanan Amir", pautan: "simulasi/perjalanan-amir.html" },
             { label: "🇬🇧 Play (English)", tajuk: "Amir's Journey", pautan: "simulasi/perjalanan-amir-en.html" } ] },
  { tajuk: "Perjalanan Amir: Hidup Sihat (Klasik)", tajukEn: "Amir's Journey: Healthy Living (Classic)", peneranganEn: "The original version! A 6-day mission: weigh yourself, buy healthy food, cook and go jogging until your BMI is below 30!",
    penerangan: "Versi asal! Misi 6 hari: timbang badan, beli makanan sihat, masak dan berjoging sampai BMI bawah 30!",
    gambar: "assets/img/game_amir_klasik.jpg",
    versi: [ { label: "🇲🇾 Main (BM)", tajuk: "Perjalanan Amir (Klasik)", pautan: "simulasi/perjalanan-amir-klasik.html" },
             { label: "🇬🇧 Play (English)", tajuk: "Amir's Journey (Classic)", pautan: "simulasi/perjalanan-amir-klasik-en.html" } ] },
];

/* ---------------- video pembukaan ---------------- */
(function () {
  const intro = document.getElementById("intro");
  if (!intro) return;
  const v = document.getElementById("intro-video");
  let closed = false;
  document.body.classList.add("intro-open");
  function close() {
    if (closed) return;
    closed = true;
    v.pause();
    intro.classList.add("hide");
    document.body.classList.remove("intro-open");
    setTimeout(() => intro.remove(), 700);
  }
  // main terus dengan bunyi. Jika pelayar menyekat bunyi automatik (telefon), video tidak dimainkan
  // tanpa bunyi: satu sentuhan pada skrin memulakannya dari awal, terus dengan bunyi.
  const tap = document.getElementById("intro-tap");
  function playWithSound() {
    v.muted = false; v.volume = 1; v.currentTime = 0;
    return v.play();
  }
  playWithSound().catch(() => {
    v.pause(); v.currentTime = 0;
    tap.hidden = false;
    const go = e => {
      if (e.target && e.target.id === "intro-skip") return;
      e.preventDefault();
      tap.hidden = true;
      playWithSound().catch(close);
      intro.removeEventListener("click", go);
    };
    intro.addEventListener("click", go);
  });
  document.getElementById("intro-skip").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  v.addEventListener("ended", close);
  v.addEventListener("error", close);
})();

/* ---------------- podcast ---------------- */
const EPISODES = [
  { src: "videos/episod1_rahsia_pinggan_sihat_nana.mp4", poster: "assets/img/poster_ep1.jpg", badge: "🇲🇾 Bahasa Melayu",
    title: "Rahsia Pinggan Sihat Nana", desc: "Suku-suku separuh: separuh sayur dan buah, suku karbohidrat, suku protein." },
  { src: "videos/episod1_rahsia_pinggan_sihat_nana_en.mp4", poster: "assets/img/poster_ep1.jpg", badge: "🇬🇧 English",
    title: "Nana's Healthy Plate Secret", desc: "Quarter, quarter, half: half vegetables and fruit, a quarter carbohydrates, a quarter protein." },
];

const player = document.getElementById("player");
const epButtons = [...document.querySelectorAll(".ep")];
let current = 0;

function loadEpisode(i, autoplay) {
  current = i;
  const ep = EPISODES[i];
  player.poster = ep.poster;
  player.src = ep.src;
  document.getElementById("now-badge").textContent = ep.badge;
  document.getElementById("now-title").textContent = ep.title;
  document.getElementById("now-desc").textContent = ep.desc;
  epButtons.forEach((b, j) => b.classList.toggle("active", j === i));
  if (autoplay) player.play().catch(() => {});
}
epButtons.forEach((b, i) => b.addEventListener("click", () => {
  loadEpisode(i, true);
  player.scrollIntoView({ behavior: "smooth", block: "center" });
}));

/* stars: one per episode watched to the end (remembered on this device) */
const STORE = "misiSihatBintang";
function getStars() {
  try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; }
}
function saveStars(s) { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch {} }
function renderStars() {
  const s = getStars();
  document.getElementById("stars").textContent = EPISODES.map((_, i) => (s.includes(i) ? "★" : "☆")).join("");
  epButtons.forEach((b, i) => {
    const star = b.querySelector(".ep-star");
    star.textContent = s.includes(i) ? "★" : "☆";
    star.setAttribute("aria-label", LANG === "en" ? (s.includes(i) ? "watched" : "not watched yet") : (s.includes(i) ? "sudah ditonton" : "belum ditonton"));
  });
}
player.addEventListener("ended", () => {
  const s = getStars();
  if (!s.includes(current)) { s.push(current); saveStars(s); confetti(); }
  renderStars();
});
renderStars();

function confetti() {
  const colors = ["#ff5d8f", "#ffd23f", "#3ec46d", "#4cc9f0", "#8b5cf6", "#ff8c42"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

/* ---------------- tips ---------------- */
document.querySelectorAll(".tip").forEach(t => t.addEventListener("click", () => t.classList.toggle("open")));

/* ---------------- games & sims ---------------- */
const dialog = document.getElementById("play-dialog");
const frame = document.getElementById("play-frame");
function openPlay(v) {
  document.getElementById("play-title").textContent = v.tajuk;
  document.getElementById("play-newtab").href = v.pautan;
  frame.src = v.pautan;
  dialog.showModal();
}
document.getElementById("play-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { frame.src = "about:blank"; });

function renderCards(el, items) {
  el.innerHTML = "";
  items.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-thumb th-${(i % 6) + 1}"><img src="${item.gambar}" alt="" loading="lazy"></div>
      <div class="card-body">
        <h3></h3><p></p>
        <div class="lang-btns"></div>
      </div>`;
    card.querySelector("h3").textContent = LANG === "en" ? item.tajukEn : item.tajuk;
    card.querySelector("p").textContent = LANG === "en" ? item.peneranganEn : item.penerangan;
    item.versi.forEach(v => {
      const b = document.createElement("button");
      b.className = "lang-btn";
      b.textContent = v.label;
      b.addEventListener("click", () => openPlay(v));
      card.querySelector(".lang-btns").appendChild(b);
    });
    el.appendChild(card);
  });
}
function renderAllCards() {
  renderCards(document.getElementById("game-list"), PERMAINAN);
  renderCards(document.getElementById("sim-list"), SIMULASI);
}
renderAllCards();

/* ---------------- mobile nav ---------------- */
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

/* ---------------- tukar bahasa (BM / English) ---------------- */
function applyLang(lang, save) {
  LANG = lang;
  if (save) { try { localStorage.setItem(LANG_KEY, lang); } catch {} }
  document.documentElement.lang = lang === "en" ? "en" : "ms";
  document.querySelectorAll("[data-en]").forEach(el => {
    if (el.dataset.ms === undefined) el.dataset.ms = el.innerHTML;
    el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.ms;
  });
  const lt = document.getElementById("lang-toggle");
  lt.textContent = lang === "en" ? "🇲🇾 BM" : "🇬🇧 EN";
  lt.title = lang === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English";
  document.title = lang === "en" ? "Health Mission with Nana" : "Misi Sihat Bersama Nana";
  document.getElementById("to-top").setAttribute("aria-label", lang === "en" ? "Back to top" : "Kembali ke atas");
  renderAllCards();
  renderStars();
  // podcast ikut bahasa, jika video belum dimainkan
  const want = lang === "en" ? 1 : 0;
  if (current !== want && (player.paused || player.ended)) loadEpisode(want, false);
}
document.getElementById("lang-toggle").addEventListener("click", () => applyLang(LANG === "en" ? "ms" : "en", true));
applyLang(LANG, false);

/* ---------------- butang kembali ke atas ---------------- */
const toTop = document.getElementById("to-top");
function onScroll() { toTop.classList.toggle("show", window.scrollY > 600); }
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

/* ---------------- kongsi ---------------- */
const SITE_URL = "https://nikabdulaziz06-art.github.io/pgt101/";
document.getElementById("share-btn").addEventListener("click", async () => {
  const data = { title: document.title, text: LANG === "en" ? "Health Mission with Nana: podcast, games and simulation for kids!" : "Misi Sihat Bersama Nana: podcast, permainan dan simulasi untuk kanak-kanak!", url: SITE_URL };
  try {
    if (navigator.share) { await navigator.share(data); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  window.open("https://wa.me/?text=" + encodeURIComponent(data.text + " " + SITE_URL), "_blank", "noopener");
});
