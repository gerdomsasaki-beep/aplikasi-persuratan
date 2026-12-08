let dataKonfigurasi = {};

window.onload = async function() {
  try {
    const respon = await fetch('config.json');
    onst respon = await fetch('config.json?v=2');
    
    document.getElementById('judul-app').innerText = dataKonfigurasi.judulAplikasi;
    tampilkanDaftarMenu();
  } catch (err) {
    alert("Gagal membaca file config.json!");
  }

  muatDataInduk();
  cekStatusKop();

  if (sessionStorage.getItem("sudah_login") === "ya") {
    bukaHalaman("halaman-menu");
  } else {
    bukaHalaman("halaman-login");
  }
};

function bukaHalaman(idHalaman) {
  document.getElementById("halaman-login").style.display = "none";
  document.getElementById("halaman-menu").style.display = "none";
  document.getElementById(idHalaman).style.display = "block";
}

function cekLogin() {
  const user = document.getElementById("input-user").value.trim();
  const pass = document.getElementById("input-pass").value.trim();

  if (dataKonfigurasi.akun && user === dataKonfigurasi.akun.username && pass === dataKonfigurasi.akun.password) {
    sessionStorage.setItem("sudah_login", "ya");
    document.getElementById("pesan-error").style.display = "none";
    bukaHalaman("halaman-menu");
  } else {
    document.getElementById("pesan-error").style.display = "block";
  }
}

function keluar() {
  sessionStorage.removeItem("sudah_login");
  document.getElementById("input-pass").value = "";
  bukaHalaman("halaman-login");
}

function tampilkanDaftarMenu() {
  const wadah = document.getElementById("wadah-kartu-menu");
  wadah.innerHTML = dataKonfigurasi.daftarMenu.map(menu => `
    <div class="kartu-menu" onclick="pilihMenu('${menu.id}', '${menu.nama}')">
      <h3>${menu.ikon} ${menu.nama}</h3>
      <p>${menu.ket}</p>
    </div>
  `).join('');
}

// SIMPAN & CEK GAMBAR KOP SURAT
function uploadKop(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    localStorage.setItem("img_kop_surat", e.target.result);
    cekStatusKop();
  };
  reader.readAsDataURL(file);
}

function cekStatusKop() {
  const kop = localStorage.getItem("img_kop_surat");
  const el = document.getElementById("status-kop");
  if (kop) {
    el.innerText = "✓ Gambar kop tersimpan & siap digunakan di semua surat.";
    el.style.color = "#059669";
  } else {
    el.innerText = "*Belum ada gambar kop yang diunggah.";
    el.style.color = "#d97706";
  }
}

// SIMPAN & MUAT DATA INDUK RAPAT
function simpanDataInduk() {
  const data = {
    acara: document.getElementById("induk-acara").value,
    tanggal: document.getElementById("induk-tanggal").value,
    tempat: document.getElementById("induk-tempat").value,
    ketua: document.getElementById("induk-ketua").value,
    jabatan: document.getElementById("induk-jabatan").value
  };
  localStorage.setItem("data_induk_rapat", JSON.stringify(data));
}

function muatDataInduk() {
  const raw = localStorage.getItem("data_induk_rapat");
  if (!raw) return;
  const data = JSON.parse(raw);
  document.getElementById("induk-acara").value = data.acara || "";
  document.getElementById("induk-tanggal").value = data.tanggal || "";
  document.getElementById("induk-tempat").value = data.tempat || "";
  document.getElementById("induk-ketua").value = data.ketua || "";
  document.getElementById("induk-jabatan").value = data.jabatan || "";
}

function pilihMenu(idMenu, namaMenu) {
  alert("Membuka halaman: " + namaMenu + "\n(Kita akan membangun ruang kerja & pratinjau A4 untuk menu ini di langkah selanjutnya!)");
}
