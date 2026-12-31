(function () {
  var KUNCI = "madrasah-pengaturan";
  var bawaan = { tema: "terang", font: "sedang", jenis: "standar" };
  var atur = Object.assign({}, bawaan);
  try {
    var tersimpan = JSON.parse(localStorage.getItem(KUNCI) || "{}");
    Object.keys(bawaan).forEach(function (k) {
      if (tersimpan[k]) atur[k] = tersimpan[k];
    });
  } catch (e) {}

  function terapkan() {
    var d = document.documentElement;
    d.dataset.tema = atur.tema;
    d.dataset.font = atur.font;
    d.dataset.jenis = atur.jenis;
    document.querySelectorAll(".pilihan").forEach(function (grup) {
      var nama = grup.getAttribute("data-atur");
      grup.querySelectorAll("button").forEach(function (b) {
        var aktif = b.getAttribute("data-nilai") === atur[nama];
        b.classList.toggle("aktif", aktif);
        b.setAttribute("aria-pressed", aktif ? "true" : "false");
      });
    });
  }

  document.querySelectorAll(".pilihan").forEach(function (grup) {
    var nama = grup.getAttribute("data-atur");
    grup.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        atur[nama] = b.getAttribute("data-nilai");
        try { localStorage.setItem(KUNCI, JSON.stringify(atur)); } catch (e) {}
        terapkan();
      });
    });
  });
  terapkan();

  var tombolMenu = document.getElementById("tombol-menu");
  var menu = document.getElementById("menu-dropdown");
  var tombolAtur = document.getElementById("tombol-atur");
  var panel = document.getElementById("panel-atur");
  if (!tombolMenu || !menu || !tombolAtur || !panel) return;

  function tutupSemua() {
    menu.hidden = true;
    panel.hidden = true;
    tombolMenu.setAttribute("aria-expanded", "false");
    tombolAtur.setAttribute("aria-expanded", "false");
  }
  function alih(tombol, elemen) {
    var buka = elemen.hidden;
    tutupSemua();
    if (buka) {
      elemen.hidden = false;
      tombol.setAttribute("aria-expanded", "true");
    }
  }
  tombolMenu.addEventListener("click", function (e) {
    e.stopPropagation();
    alih(tombolMenu, menu);
  });
  tombolAtur.addEventListener("click", function (e) {
    e.stopPropagation();
    alih(tombolAtur, panel);
  });
  menu.addEventListener("click", function (e) { e.stopPropagation(); });
  panel.addEventListener("click", function (e) { e.stopPropagation(); });
  document.addEventListener("click", tutupSemua);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") tutupSemua();
  });
})();

/* Tanggal kecil di Beranda: tgl-bln-tahun Masehi / tgl-bln-tahun Hijriyah.
   Nomor tanggal bisa diklik untuk memilih tanggal lain pada bulan yang sama. */
(function () {
  var wadah = document.getElementById("tanggal-kecil");
  if (!wadah) return;
  var BULAN_H = ["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Sya'ban","Ramadan","Syawal","Zulkaidah","Zulhijah"];
  var BULAN_M = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  var fmt = null;
  try { fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }); }
  catch (e) { fmt = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric", month: "numeric", year: "numeric" }); }

  function hijri(tgl) {
    var o = {};
    fmt.formatToParts(tgl).forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
    return { hari: o.day, bulan: o.month, tahun: o.year };
  }
  function geser(tgl, hari) {
    return new Date(tgl.getFullYear(), tgl.getMonth(), tgl.getDate() + hari);
  }
  function awalBulanHijriyah(tgl) { return geser(tgl, -(hijri(tgl).hari - 1)); }
  function jumlahHariHijriyah(tgl) {
    var awal = awalBulanHijriyah(tgl);
    var awalBerikut = awalBulanHijriyah(geser(awal, 32));
    return Math.round((awalBerikut - awal) / 86400000);
  }

  var hariIni = new Date(); hariIni.setHours(0, 0, 0, 0);
  var terpilih = new Date(hariIni);
  var pilihanTerbuka = null; /* "masehi" | "hijriyah" | null */

  var elTglM = document.getElementById("tk-tgl-masehi");
  var elBlnM = document.getElementById("tk-bln-masehi");
  var elThnM = document.getElementById("tk-thn-masehi");
  var elTglH = document.getElementById("tk-tgl-hijriyah");
  var elBlnH = document.getElementById("tk-bln-hijriyah");
  var elThnH = document.getElementById("tk-thn-hijriyah");
  var elPilihan = document.getElementById("tk-pilihan");
  var elJudulPilihan = document.getElementById("tk-pilihan-judul");
  var elGrid = document.getElementById("tk-grid");

  function gambarPilihan() {
    var h = hijri(terpilih);
    var jenis = pilihanTerbuka;
    elTglM.setAttribute("aria-expanded", jenis === "masehi" ? "true" : "false");
    elTglH.setAttribute("aria-expanded", jenis === "hijriyah" ? "true" : "false");
    elPilihan.hidden = !jenis;
    if (!jenis) { elGrid.innerHTML = ""; return; }

    var jumlah, aktif;
    if (jenis === "masehi") {
      jumlah = new Date(terpilih.getFullYear(), terpilih.getMonth() + 1, 0).getDate();
      aktif = terpilih.getDate();
      elJudulPilihan.textContent = "Pilih tanggal Masehi — " + BULAN_M[terpilih.getMonth()] + " " + terpilih.getFullYear();
    } else {
      jumlah = jumlahHariHijriyah(terpilih);
      aktif = h.hari;
      elJudulPilihan.textContent = "Pilih tanggal Hijriyah — " + BULAN_H[h.bulan - 1] + " " + h.tahun;
    }
    elGrid.innerHTML = "";
    for (var t = 1; t <= jumlah; t++) {
      (function (tgl) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = tgl;
        b.setAttribute("aria-label", "Tanggal " + tgl + " " + (jenis === "masehi" ? "Masehi" : "Hijriyah"));
        if (tgl === aktif) { b.classList.add("terpilih"); b.setAttribute("aria-pressed", "true"); }
        b.addEventListener("click", function () {
          if (jenis === "masehi") {
            terpilih = new Date(terpilih.getFullYear(), terpilih.getMonth(), tgl);
          } else {
            terpilih = geser(awalBulanHijriyah(terpilih), tgl - 1);
          }
          pilihanTerbuka = null;
          gambar();
        });
        elGrid.appendChild(b);
      })(t);
    }
  }

  function gambar() {
    var h = hijri(terpilih);
    elTglM.textContent = terpilih.getDate();
    elBlnM.textContent = BULAN_M[terpilih.getMonth()];
    elThnM.textContent = terpilih.getFullYear();
    elTglH.textContent = h.hari;
    elBlnH.textContent = BULAN_H[h.bulan - 1];
    elThnH.textContent = h.tahun;
    gambarPilihan();
  }

  elTglM.addEventListener("click", function () {
    pilihanTerbuka = pilihanTerbuka === "masehi" ? null : "masehi";
    gambarPilihan();
  });
  elTglH.addEventListener("click", function () {
    pilihanTerbuka = pilihanTerbuka === "hijriyah" ? null : "hijriyah";
    gambarPilihan();
  });
  document.getElementById("tk-sebelum").addEventListener("click", function () {
    terpilih = geser(terpilih, -1); gambar();
  });
  document.getElementById("tk-sesudah").addEventListener("click", function () {
    terpilih = geser(terpilih, 1); gambar();
  });
  document.getElementById("tk-ke-hari-ini").addEventListener("click", function () {
    terpilih = new Date(hariIni); pilihanTerbuka = null; gambar();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && pilihanTerbuka) { pilihanTerbuka = null; gambarPilihan(); }
  });
  gambar();
})();
