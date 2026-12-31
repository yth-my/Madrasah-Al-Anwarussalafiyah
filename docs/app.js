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

/* Tanggalan Hijriyah di Beranda: sebulan, bisa diklik dan pindah tanggal/bulan */
(function () {
  var wadah = document.getElementById("kalender-hijriyah");
  if (!wadah) return;
  var BULAN_H = ["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Sya'ban","Ramadan","Syawal","Zulkaidah","Zulhijah"];
  var BULAN_M = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  var HARI = ["Ahad","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  var fmt = null;
  try { fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }); }
  catch (e) { fmt = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric", month: "numeric", year: "numeric" }); }

  function hijri(tgl) {
    var o = {};
    fmt.formatToParts(tgl).forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
    return { hari: o.day, bulan: o.month, tahun: o.year };
  }
  function geser(tgl, hari) {
    var d = new Date(tgl.getFullYear(), tgl.getMonth(), tgl.getDate() + hari);
    return d;
  }
  function awalBulan(tgl) { return geser(tgl, -(hijri(tgl).hari - 1)); }
  function samaHari(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  var hariIni = new Date(); hariIni.setHours(0, 0, 0, 0);
  var terpilih = new Date(hariIni);
  var awalTampil = awalBulan(terpilih);

  var elBulan = document.getElementById("kh-bulan");
  var elTerpilih = document.getElementById("kh-terpilih");
  var elGrid = document.getElementById("kh-grid");

  function gambar() {
    var hAwal = hijri(awalTampil);
    var awalBerikut = awalBulan(geser(awalTampil, 32));
    var jumlahHari = Math.round((awalBerikut - awalTampil) / 86400000);
    elBulan.textContent = BULAN_H[hAwal.bulan - 1] + " " + hAwal.tahun + " H";
    var hPilih = hijri(terpilih);
    elTerpilih.textContent = HARI[terpilih.getDay()] + ", " + hPilih.hari + " " + BULAN_H[hPilih.bulan - 1] + " " + hPilih.tahun + " H / " +
      terpilih.getDate() + " " + BULAN_M[terpilih.getMonth()] + " " + terpilih.getFullYear() + " M";
    elGrid.innerHTML = "";
    var kosong = awalTampil.getDay();
    for (var i = 0; i < kosong; i++) {
      var sp = document.createElement("span"); sp.className = "kh-kosong"; elGrid.appendChild(sp);
    }
    for (var t = 1; t <= jumlahHari; t++) {
      (function (tglH) {
        var tglM = geser(awalTampil, tglH - 1);
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = tglH + "<small>" + tglM.getDate() + " " + BULAN_M[tglM.getMonth()].slice(0, 3) + "</small>";
        b.setAttribute("aria-label", tglH + " " + BULAN_H[hAwal.bulan - 1] + " " + hAwal.tahun + " Hijriyah, " +
          tglM.getDate() + " " + BULAN_M[tglM.getMonth()] + " " + tglM.getFullYear() + " Masehi");
        if (samaHari(tglM, hariIni)) b.classList.add("hari-ini");
        if (samaHari(tglM, terpilih)) { b.classList.add("terpilih"); b.setAttribute("aria-pressed", "true"); }
        b.addEventListener("click", function () { terpilih = tglM; gambar(); });
        elGrid.appendChild(b);
      })(t);
    }
  }
  document.getElementById("kh-sebelum").addEventListener("click", function () {
    awalTampil = awalBulan(geser(awalTampil, -1)); gambar();
  });
  document.getElementById("kh-sesudah").addEventListener("click", function () {
    awalTampil = awalBulan(geser(awalTampil, 32)); gambar();
  });
  document.getElementById("kh-ke-hari-ini").addEventListener("click", function () {
    terpilih = new Date(hariIni); awalTampil = awalBulan(terpilih); gambar();
  });
  var sentuhX = null;
  wadah.addEventListener("touchstart", function (e) { sentuhX = e.changedTouches[0].clientX; }, { passive: true });
  wadah.addEventListener("touchend", function (e) {
    if (sentuhX === null) return;
    var dx = e.changedTouches[0].clientX - sentuhX; sentuhX = null;
    if (dx > 48) { awalTampil = awalBulan(geser(awalTampil, -1)); gambar(); }
    else if (dx < -48) { awalTampil = awalBulan(geser(awalTampil, 32)); gambar(); }
  }, { passive: true });
  gambar();
})();

