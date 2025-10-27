// Popup sambutan otomatis
window.addEventListener("load", () => {
  setTimeout(() => {
    alert("👋 Selamat datang di Ball Web! Nikmati pengalaman belajar web interaktif.");
  }, 800);
});

// Tombol interaktif di hero
document.getElementById("btn-learn").addEventListener("click", () => {
  alert("✨ HTML membangun struktur, CSS mempercantik tampilan, dan JavaScript menambah interaksi!");
});

// Validasi form email & pesan
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const notifikasi = document.getElementById("notifikasi");

  if (email === "" || pesan === "") {
    notifikasi.style.color = "red";
    notifikasi.textContent = "⚠️ Harap isi email dan pesan sebelum mengirim!";
    return;
  }

  const emailValid = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailValid)) {
    notifikasi.style.color = "red";
    notifikasi.textContent = "❌ Format email tidak valid!";
    return;
  }

  notifikasi.style.color = "green";
  notifikasi.textContent = `✅ Terima kasih! Pesan Anda dari ${email} telah dikirim.`;
  this.reset();
});

// Navbar responsif (hamburger)
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.classList.toggle("open");
});
