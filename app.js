let dataKonfigurasi = {};

// 1. Jalankan saat halaman pertama kali dibuka
window.onload = async function() {
  try {
    const respon = await fetch('config.json');
    dataKonfigurasi = await respon.json();
    
    // Pasang judul dan daftar kartu menu dari config.json
    document.getElementById('judul-app').innerText = dataKonfigurasi.judulAplikasi;
    tampilkanDaftarMenu();
  } catch (err) {
    alert("Gagal membaca file config.json!");
  }

  // Cek apakah pengguna sudah login sebelumnya di tab ini
  if (sessionStorage.getItem("sudah_login") === "ya") {
    bukaHalaman("halaman-menu");
  } else {
    bukaHalaman("halaman-login");
  }
};

// 2. Fungsi mengganti tampilan layar
function bukaHalaman(idHalaman) {
  document.getElementById("halaman-login").style.display = "none";
  document.getElementById("halaman-menu").style.display = "none";
  document.getElementById(idHalaman).style.display = "block";
}

// 3. Fungsi memproses tombol Masuk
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

// 4. Fungsi tombol Keluar
function keluar() {
  sessionStorage.removeItem("sudah_login");
  document.getElementById("input-pass").value = "";
  bukaHalaman("halaman-login");
}

// 5. Merender kartu menu dari config.json
function tampilkanDaftarMenu() {
  const wadah = document.getElementById("wadah-kartu-menu");
  wadah.innerHTML = dataKonfigurasi.daftarMenu.map(menu => `
    <div class="kartu-menu" onclick="pilihMenu('${menu.nama}')">
      <h3>${menu.ikon} ${menu.nama}</h3>
      <p>${menu.ket}</p>
    </div>
  `).join('');
}

// 6. Aksi sementara saat kartu menu diklik
function pilihMenu(namaMenu) {
  alert("Anda memilih: " + namaMenu + "\n(Halaman pembuatan surat ini akan kita buat di langkah berikutnya!)");
}

