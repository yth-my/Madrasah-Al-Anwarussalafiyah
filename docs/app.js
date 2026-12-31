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

/* Waktu istiwa (waktu hakiki setempat) di samping tanggalan Hijriyah.
   Wilayah mengikuti lokasi pengguna bila diizinkan; cadangan lokasi madrasah. */
(function () {
  var elJam = document.getElementById("wi-jam");
  if (!elJam) return;
  var elWilayah = document.getElementById("wi-wilayah");
  var elKoordinat = document.getElementById("wi-koordinat");
  var elSelisih = document.getElementById("wi-selisih");
  var elTombol = document.getElementById("wi-lokasi");
  /* Cadangan: Tanjungsari Timur, Cikaum, Subang */
  var lokasi = { lat: -6.38417, lon: 107.76611, nama: "Tanjungsari Timur, Cikaum, Subang", pengguna: false };

  function formatKoordinat(lat, lon) {
    function satu(v, pos, neg) {
      return Math.abs(v).toFixed(2).replace(".", ",") + "° " + (v >= 0 ? pos : neg);
    }
    return satu(lat, "LU", "LS") + " · " + satu(lon, "BT", "BB");
  }
  /* Perata waktu (equation of time) rumus NOAA, hasil menit */
  function perataWaktu(skrg) {
    var awalTahun = new Date(skrg.getFullYear(), 0, 0);
    var hariKe = Math.floor((skrg - awalTahun) / 86400000);
    var gamma = 2 * Math.PI / 365 * (hariKe - 1 + (skrg.getHours() - 12) / 24);
    return 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
      - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  }
  function dua(n) { return (n < 10 ? "0" : "") + n; }
  function detak() {
    var skrg = new Date();
    /* Istiwa = waktu surya hakiki = UTC + 4 menit per derajat bujur + perata waktu */
    var menitUTC = skrg.getUTCHours() * 60 + skrg.getUTCMinutes() + skrg.getUTCSeconds() / 60;
    var menitIstiwa = menitUTC + 4 * lokasi.lon + perataWaktu(skrg);
    menitIstiwa = ((menitIstiwa % 1440) + 1440) % 1440;
    var jam = Math.floor(menitIstiwa / 60);
    var menit = Math.floor(menitIstiwa % 60);
    var detik = Math.floor((menitIstiwa % 1) * 60);
    elJam.textContent = dua(jam) + ":" + dua(menit) + ":" + dua(detik);
    var selisih = Math.round(4 * lokasi.lon + perataWaktu(skrg) + skrg.getTimezoneOffset());
    elSelisih.textContent = "Selisih " + (selisih >= 0 ? "+" : "") + selisih + " menit dari jam perangkat Anda.";
  }
  function tampilLokasi() {
    elWilayah.textContent = lokasi.nama;
    elKoordinat.textContent = formatKoordinat(lokasi.lat, lokasi.lon);
    detak();
  }
  function pakaiLokasiPengguna() {
    if (!navigator.geolocation) {
      elTombol.textContent = "Lokasi tidak tersedia di perangkat ini";
      return;
    }
    elTombol.textContent = "Mencari lokasi…";
    navigator.geolocation.getCurrentPosition(function (pos) {
      var zona = "";
      try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
      lokasi = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
        nama: "Wilayah Anda" + (zona ? " (" + zona.replace(/_/g, " ") + ")" : ""),
        pengguna: true
      };
      elTombol.textContent = "Lokasi Anda dipakai";
      tampilLokasi();
    }, function () {
      elTombol.textContent = "Izin lokasi ditolak — memakai lokasi madrasah";
      tampilLokasi();
    }, { timeout: 10000, maximumAge: 600000 });
  }
  elTombol.addEventListener("click", pakaiLokasiPengguna);
  /* Bila izin lokasi sudah pernah diberikan, langsung pakai wilayah pengguna */
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(function (st) {
      if (st.state === "granted") pakaiLokasiPengguna();
    }).catch(function () {});
  }
  tampilLokasi();
  setInterval(detak, 1000);
})();
