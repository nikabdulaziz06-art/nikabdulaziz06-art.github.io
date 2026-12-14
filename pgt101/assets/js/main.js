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
const GAME_HOST = "https://nikabdulaziz06-art.github.io/";

const PERMAINAN = [
  { tajuk: "Lari Sihat: Misi Tenaga", penerangan: "Jawab soalan untuk dapat tenaga ⚡, lompat halangan dan kutip makanan sihat! Ada 5 zon.",
    pautan: GAME_HOST + "index.html", gambar: "assets/img/game_lari.jpg" },
  { tajuk: "Lari Sihat 3D", penerangan: "Versi 3D dengan 3 lorong. Leret untuk tukar lorong. Paling seronok dalam mod melintang!",
    pautan: GAME_HOST + "3d.html", gambar: "assets/img/game_lari3d.jpg" },
  { tajuk: "Panjat ke Angkasa Sihat", penerangan: "Lompat dari pokok gergasi hingga ke angkasa lepas. Jawab soalan kesihatan setiap 10 saat!",
    pautan: GAME_HOST + "panjat.html", gambar: "assets/img/game_panjat.jpg" },
];

const SIMULASI = [
  { tajuk: "Pasaraya Sihat", penerangan: "Jadi pekerja pasaraya! Baca label kalori dan Gred A–D, kemudian susun produk di rak yang betul.",
    pautan: GAME_HOST + "pasaraya.html", gambar: "assets/img/game_pasaraya.jpg" },
  { tajuk: "Perjalanan Amir: Hidup Sihat", penerangan: "Misi 6 hari: timbang badan, beli makanan sihat di kedai, masak, dan berjoging di taman sampai BMI bawah 30!",
    pautan: "simulasi/perjalanan-amir.html", gambar: "assets/img/game_amir.jpg" },
];

const SOON_GAMES = [
  { ikon: "🍽️", tajuk: "Permainan 1", penerangan: "Permainan pertama akan muncul di sini." },
  { ikon: "🏃", tajuk: "Permainan 2", penerangan: "Permainan kedua akan muncul di sini." },
  { ikon: "💧", tajuk: "Permainan 3", penerangan: "Permainan ketiga akan muncul di sini." },
];
const SOON_SIMS = [
  { ikon: "🫀", tajuk: "Simulasi 1", penerangan: "Simulasi pertama akan muncul di sini." },
  { ikon: "😴", tajuk: "Simulasi 2", penerangan: "Simulasi kedua akan muncul di sini." },
];

/* ---------------- video pembukaan ---------------- */
(function () {
  const intro = document.getElementById("intro");
  if (!intro) return;
  const v = document.getElementById("intro-video");
  const soundBtn = document.getElementById("intro-sound");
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
  function setSoundLabel() { soundBtn.textContent = v.muted ? "🔊 Hidupkan bunyi" : "🔇 Senyapkan"; }
  // cuba main dengan bunyi; jika pelayar menghalang, main tanpa bunyi
  v.muted = false;
  v.play().then(setSoundLabel).catch(() => { v.muted = true; setSoundLabel(); v.play().catch(close); });
  soundBtn.addEventListener("click", () => { v.muted = !v.muted; if (v.paused) v.play(); setSoundLabel(); });
  document.getElementById("intro-skip").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  v.addEventListener("ended", close);
  v.addEventListener("error", close);
})();

/* ---------------- podcast ---------------- */
const EPISODES = [
  { src: "videos/episod1_rahsia_pinggan_sihat_nana.mp4", poster: "assets/img/poster_ep1.jpg",
    title: "Rahsia Pinggan Sihat Nana", desc: "Suku-suku separuh: separuh sayur dan buah, suku karbohidrat, suku protein." },
  { src: "videos/episod2_jom_gerak_jangan_jadi_patung.mp4", poster: "assets/img/poster_ep2.jpg",
    title: "Jom Gerak, Jangan Jadi Patung!", desc: "Kenapa badan perlu bergerak, dan kenapa air kosong lebih baik daripada minuman manis." },
  { src: "videos/episod3_selamatkan_waktu_tidur.mp4", poster: "assets/img/poster_ep3.jpg",
    title: "Selamatkan Waktu Tidur", desc: "Kanak-kanak perlukan 9 hingga 12 jam tidur setiap malam. Jom tidur awal!" },
];

const player = document.getElementById("player");
const epButtons = [...document.querySelectorAll(".ep")];
let current = 0;

function loadEpisode(i, autoplay) {
  current = i;
  const ep = EPISODES[i];
  player.poster = ep.poster;
  player.src = ep.src;
  document.getElementById("now-badge").textContent = `Episod ${i + 1}`;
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
    star.setAttribute("aria-label", s.includes(i) ? "sudah ditonton" : "belum ditonton");
  });
}
player.addEventListener("ended", () => {
  const s = getStars();
  if (!s.includes(current)) { s.push(current); saveStars(s); confetti(); }
  renderStars();
  if (current < EPISODES.length - 1) setTimeout(() => loadEpisode(current + 1, false), 1200);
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
function openPlay(item) {
  document.getElementById("play-title").textContent = item.tajuk;
  document.getElementById("play-newtab").href = item.pautan;
  frame.src = item.pautan;
  dialog.showModal();
}
document.getElementById("play-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { frame.src = "about:blank"; });

function renderCards(el, items, soon) {
  const list = items.length ? items : soon;
  el.innerHTML = "";
  list.forEach((item, i) => {
    const ready = items.length > 0;
    const card = document.createElement(ready ? "button" : "div");
    card.className = "card" + (ready ? "" : " soon");
    const thumb = item.gambar
      ? `<img src="${item.gambar}" alt="" loading="lazy">`
      : `<span>${item.ikon || "🎲"}</span>`;
    card.innerHTML = `
      <div class="card-thumb th-${(i % 6) + 1}">${thumb}</div>
      <div class="card-body">
        <h3></h3><p></p>
        <span class="play">${ready ? "▶ Main sekarang" : "⏳ Akan datang"}</span>
      </div>`;
    card.querySelector("h3").textContent = item.tajuk;
    card.querySelector("p").textContent = item.penerangan;
    if (ready) card.addEventListener("click", () => openPlay(item));
    el.appendChild(card);
  });
}
renderCards(document.getElementById("game-list"), PERMAINAN, SOON_GAMES);
renderCards(document.getElementById("sim-list"), SIMULASI, SOON_SIMS);

/* ---------------- mobile nav ---------------- */
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
