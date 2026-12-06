// ================= Data =================
const skills = [
  ["HTML", 90], ["CSS", 85], ["JavaScript", 75],
  ["Tailwind CSS", 80], ["Git & GitHub", 70], ["Analisis & Perancangan Sistem", 70]
];

// Bentuk penanda tiap kategori (dipakai di filter dan daftar proyek)
const projects = [
  { t: "Website Toko Online", d: "Katalog produk dengan keranjang belanja sederhana.", c: "Web" },
  { t: "Aplikasi To-Do List", d: "Catat dan kelola tugas harian dengan JavaScript.", c: "JavaScript" },
  { t: "Landing Page Kafe", d: "Halaman promosi responsif untuk usaha kafe lokal.", c: "Web" },
  { t: "Kalkulator Keuangan", d: "Menghitung anggaran bulanan dan tabungan.", c: "JavaScript" },
  { t: "Sistem Informasi Perpustakaan", d: "Perancangan sistem peminjaman buku (tugas kuliah).", c: "Sistem Informasi" },
  { t: "Blog Pribadi", d: "Blog statis dengan halaman artikel dan kategori.", c: "Web" }
];
const bentuk = { "Web": "sh-w", "JavaScript": "sh-j", "Sistem Informasi": "sh-s" };

// Gambar sementara jika foto.jpg belum ada
const placeholder = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 250'><rect width='200' height='250' fill='#b9c3c9'/>" +
  "<circle cx='100' cy='95' r='38' fill='#2b1a12'/><path d='M25 250c0-52 35-80 75-80s75 28 75 80z' fill='#2b1a12'/></svg>");

const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ================= Foto profil =================
$("#avatar").addEventListener("error", e => { e.target.src = placeholder; }, { once: true });

// ================= Kemampuan: meter 20 segmen =================
$("#skillList").innerHTML = skills.map(([nama, nilai]) => `
  <li>
    <span>${nama}</span>
    <b>${nilai}%</b>
    <div class="meter" data-n="${nilai / 5}" role="img" aria-label="${nama}: ${nilai} persen">${"<span></span>".repeat(20)}</div>
  </li>`).join("");

// ================= Proyek + filter =================
function renderProjects(kategori = "Semua") {
  $$("#filters .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === kategori));
  $("#projectGrid").innerHTML = projects
    .filter(p => kategori === "Semua" || p.c === kategori)
    .map(p => `
      <li class="prow">
        <i class="shape ${bentuk[p.c]}" aria-hidden="true"></i>
        <div><h3 class="ptitle">${p.t}</h3><p class="muted mt-1">${p.d}</p></div>
        <div class="pmeta"><span>${p.c}</span><a href="#" class="link">Lihat detail</a></div>
      </li>`).join("");
}

const kategoriList = ["Semua", ...new Set(projects.map(p => p.c))];
$("#filters").innerHTML = kategoriList.map(c =>
  `<button class="chip" data-c="${c}" aria-pressed="false">${bentuk[c] ? `<i class="shape ${bentuk[c]}" aria-hidden="true"></i>` : ""}${c}</button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (b) renderProjects(b.dataset.c);
});
renderProjects();

// ================= Menu mobile =================
const nav = $("#nav"), burger = $("#burger");
const tutupMenu = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
});
$$("#nav a").forEach(a => a.addEventListener("click", tutupMenu));

// ================= Tema terang / gelap =================
try {
  const tersimpan = localStorage.getItem("theme");
  if (tersimpan) document.documentElement.dataset.theme = tersimpan;
} catch (e) {}

$("#theme").addEventListener("click", () => {
  const sekarang = document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = sekarang === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ================= Meter terisi saat terlihat =================
const observer = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const segmen = [...en.target.children];
  segmen.slice(0, +en.target.dataset.n).forEach((s, i) => setTimeout(() => s.classList.add("on"), i * 40));
  observer.unobserve(en.target);
}), { threshold: 0.6 });
$$(".meter").forEach(m => observer.observe(m));

// ================= Penanda menu aktif & tombol ke atas =================
addEventListener("scroll", () => {
  $("#top").style.display = scrollY > 400 ? "block" : "none";
  let aktif = "home";
  $$("main section").forEach(s => { if (scrollY >= s.offsetTop - 120) aktif = s.id; });
  $$(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + aktif));
});
$("#top").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// ================= Validasi form kontak =================
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const nama = $("#fName").value.trim();
  const email = $("#fEmail").value.trim();
  const pesan = $("#fMsg").value.trim();
  const status = $("#status");

  if (!nama || !pesan || !/^\S+@\S+\.\S+$/.test(email)) {
    status.style.color = "var(--err)";
    status.textContent = "Isi nama, email yang valid, dan pesan sebelum mengirim.";
    return;
  }
  status.style.color = "var(--ok)";
  status.textContent = `Terima kasih, ${nama}! Pesan Anda sudah diterima.`;
  e.target.reset();
});

// ================= Footer =================
$("#year").textContent = new Date().getFullYear();
