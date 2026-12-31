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
