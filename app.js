let dataKonfigurasi = {};

window.onload = async function() {
  try {
    const respon = await fetch('config.json?t=' + Date.now());
    dataKonfigurasi = await respon.json();
    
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
  document.getElementById("halaman-editor").style.display = "none";
  document.getElementById(idHalaman).style.display = "block";
  window.scrollTo(0, 0);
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

function kembaliKeMenu() {
  bukaHalaman("halaman-menu");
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

function ambilHtmlKop() {
  const kop = localStorage.getItem("img_kop_surat");
  return kop 
    ? `<img src="${kop}" class="kop-img" alt="Kop Surat">`
    : `<div style="border:1px dashed #999; padding:12px; text-align:center; margin-bottom:14px; color:#666; font-family:Arial,sans-serif; font-size:12px;">[Area Kop Surat - Silakan unggah gambar kop di Menu Utama]</div>`;
}

function simpanDataInduk() {
  const data = {
    acara: document.getElementById("induk-acara").value,
    tanggal: document.getElementById("induk-tanggal").value,
    jam: document.getElementById("induk-jam").value,
    tempat: document.getElementById("induk-tempat").value,
    ketua: document.getElementById("induk-ketua").value
  };
  localStorage.setItem("data_induk_rapat", JSON.stringify(data));
}

function muatDataInduk() {
  const raw = localStorage.getItem("data_induk_rapat");
  if (!raw) return;
  const data = JSON.parse(raw);
  document.getElementById("induk-acara").value = data.acara || "";
  document.getElementById("induk-tanggal").value = data.tanggal || "";
  document.getElementById("induk-jam").value = data.jam || "";
  document.getElementById("induk-tempat").value = data.tempat || "";
  document.getElementById("induk-ketua").value = data.ketua || "";
}

// ROUTER PEMBUKA HALAMAN DOKUMEN
function pilihMenu(idMenu, namaMenu) {
  if (idMenu === "undangan") {
    bukaEditorUndangan();
  } else {
    alert("Modul '" + namaMenu + "' akan kita buat setelah Surat Undangan ini selesai diuji.");
  }
}

// ==================== MODUL 1: SURAT UNDANGAN BPD ====================
function bukaEditorUndangan() {
  bukaHalaman("halaman-editor");

  const acaraInduk = document.getElementById("induk-acara").value || "";

  document.getElementById("wadah-form-editor").innerHTML = `
    <h3 style="font-size:16px; margin-bottom:14px; padding-bottom:8px; border-bottom:1px solid #e5e7eb;">
      Isian Surat Undangan BPD
    </h3>
    <div class="form-group">
      <label>Tanggal Surat (setelah "Gondang, ")</label>
      <input type="text" id="und-tgl-surat" value="9 Desember 2026" oninput="renderUndangan()">
    </div>
    <div class="form-group">
      <label>Nomor Surat (No.)</label>
      <input type="text" id="und-nomor" value="005 / BPD / XII / 2026" oninput="renderUndangan()">
    </div>
    <div class="form-group">
      <label>Sifat & Lampiran</label>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <input type="text" id="und-sifat" value="Penting" oninput="renderUndangan()" placeholder="Sifat">
        <input type="text" id="und-lampiran" value="-" oninput="renderUndangan()" placeholder="Lampiran">
      </div>
    </div>
    <div class="form-group">
      <label>Hal (Perihal)</label>
      <input type="text" id="und-perihal" value="Undangan" oninput="renderUndangan()">
    </div>
    <div class="form-group">
      <label>Kepada (Yth. ...)</label>
      <textarea id="und-kepada" rows="2" oninput="renderUndangan()">Bapak/Ibu Anggota BPD</textarea>
    </div>
    <div class="form-group">
      <label>Acara (Judul Lampiran / Agenda)</label>
      <input type="text" id="und-acara" value="${acaraInduk}" placeholder="Contoh: Musyawarah Desa..." oninput="renderUndangan()">
    </div>
    <p style="font-size:12px; color:#6b7280; margin-top:8px;">
      *Hari/Tanggal, Jam, Tempat, dan Nama Ketua BPD diambil otomatis dari Data Induk di Menu Utama.
    </p>
  `;

  renderUndangan();
}

function renderUndangan() {
  const tglSurat = document.getElementById("und-tgl-surat").value;
  const nomor = document.getElementById("und-nomor").value;
  const sifat = document.getElementById("und-sifat").value;
  const lampiran = document.getElementById("und-lampiran").value;
  const perihal = document.getElementById("und-perihal").value;
  const kepada = document.getElementById("und-kepada").value.replace(/\n/g, "<br>");
  const acara = document.getElementById("und-acara").value || "[Acara belum diisi]";

  // Ambil otomatis dari Data Induk
  const hariTanggal = document.getElementById("induk-tanggal").value || "[Hari, Tanggal]";
  const jam = document.getElementById("induk-jam").value || "09.00";
  const tempat = document.getElementById("induk-tempat").value || "[Tempat]";
  const ketuaBpd = document.getElementById("induk-ketua").value || ".........................";

  document.getElementById("kertas-cetak").innerHTML = `
    ${ambilHtmlKop()}

    <!-- TANGGAL SURAT KANAN ATAS -->
    <div style="text-align: right; margin-bottom: 12px;">
      Gondang, ${tglSurat}
    </div>

    <!-- KEPALA SURAT KIRI & TUJUAN KANAN -->
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
      <tr>
        <td style="width: 56%; vertical-align: top;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="width: 80px;">No.</td><td style="width: 12px;">:</td><td>${nomor}</td></tr>
            <tr><td>Sifat</td><td>:</td><td>${sifat}</td></tr>
            <tr><td>Lampiran</td><td>:</td><td>${lampiran}</td></tr>
            <tr><td style="vertical-align: top;">Hal</td><td style="vertical-align: top;">:</td><td><strong>${perihal}</strong></td></tr>
          </table>
        </td>
        <td style="width: 44%; vertical-align: top; padding-left: 15px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="width: 36px; vertical-align: top;">Yth.</td>
              <td style="vertical-align: top;">${kepada}</td>
            </tr>
            <tr>
              <td>di-</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td style="padding-left: 22px;">tempat</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- KALIMAT PEMBUKA -->
    <div style="margin-bottom: 12px;">
      Dengan hormat,<br>
      Bersama ini kami mengundang dan mengharapkan kehadirannya nanti pada:
    </div>

    <!-- RINCIAN WAKTU, TEMPAT & ACARA -->
    <table style="width: 100%; border-collapse: collapse; margin: 10px 0 14px 35px;">
      <tr><td style="width: 125px; vertical-align: top;">Hari, Tanggal</td><td style="width: 15px; vertical-align: top;">:</td><td>${hariTanggal}</td></tr>
      <tr><td style="vertical-align: top;">Jam</td><td style="vertical-align: top;">:</td><td>Pk. ${jam} Wita s.d. selesai</td></tr>
      <tr><td style="vertical-align: top;">Tempat</td><td style="vertical-align: top;">:</td><td>${tempat}</td></tr>
      <tr><td style="vertical-align: top;">Acara</td><td style="vertical-align: top;">:</td><td><strong>${acara}</strong></td></tr>
    </table>

    <!-- KALIMAT PENUTUP -->
    <div style="text-align: justify; margin-bottom: 30px;">
      Demikian undangan ini disampaikan atas kehadirannya disampaikan terima kasih.
    </div>

    <!-- TANDA TANGAN KETUA BPD -->
    <div style="width: 240px; float: right; text-align: center;">
      <div>Ketua BPD,</div>
      <div style="height: 65px;"></div>
      <div style="font-weight: bold; text-decoration: underline;">${ketuaBpd}</div>
    </div>
    <div style="clear: both;"></div>
  `;
}
