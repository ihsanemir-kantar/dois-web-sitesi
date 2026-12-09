"use strict";

// 4. hafta: örnek ürünler. Fiyatlar gerçek işletme fiyatları değildir.
const urunler = [
  { id: 1, ad: "Tavuk Döner Dürüm", kategori: "Dürümler", aciklama: "Tavuk döner ve sosun lavaş içinde buluşması.", fiyat: 150, gorsel: "images/tavuk.png", alt: "Tavuk döner dürüm" },
  { id: 2, ad: "Duble Tavuk Dürüm", kategori: "Dürümler", aciklama: "Daha büyük porsiyon isteyenler için örnek dürüm seçeneği.", fiyat: 210, gorsel: "images/tavuk.png", alt: "Dürüm için temsili tavuk döner görseli" },
  { id: 3, ad: "Patates Kızartması", kategori: "Yan Lezzetler", aciklama: "Dürümün yanına patates kızartması.", fiyat: 65, gorsel: "images/patates.png", alt: "Kutuda patates kızartması" },
  { id: 4, ad: "Büyük Boy Patates", kategori: "Yan Lezzetler", aciklama: "Paylaşmak isteyenler için örnek büyük porsiyon seçeneği.", fiyat: 90, gorsel: "images/patates.png", alt: "Patates için temsili ürün görseli" }
];

const fiyatBicimi = new Intl.NumberFormat("tr-TR", {
  style: "currency", currency: "TRY", maximumFractionDigits: 2
});

function urunKartiOlustur(urun) {
  const kart = document.createElement("article");
  kart.className = "menu-card";
  kart.dataset.id = urun.id;

  const gorselAlani = document.createElement("div");
  gorselAlani.className = "menu-card-image";
  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.alt;
  resim.loading = "lazy";
  gorselAlani.append(resim);

  const icerik = document.createElement("div");
  icerik.className = "menu-card-body";
  const kategori = document.createElement("span");
  kategori.className = "menu-category";
  kategori.textContent = urun.kategori;
  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;
  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;
  const fiyat = document.createElement("strong");
  fiyat.className = "menu-price";
  fiyat.textContent = fiyatBicimi.format(urun.fiyat);
  icerik.append(kategori, baslik, aciklama, fiyat);
  kart.append(gorselAlani, icerik);
  return kart;
}

function urunleriListele(liste) {
  const alan = document.querySelector("#urun-listesi");
  if (!alan) return;
  alan.replaceChildren();
  if (liste.length === 0) {
    const mesaj = document.createElement("p");
    mesaj.textContent = "Gösterilecek ürün bulunamadı.";
    alan.append(mesaj);
  } else {
    liste.forEach((urun) => alan.append(urunKartiOlustur(urun)));
  }
  const sayac = document.querySelector("#urun-sayisi");
  if (sayac) sayac.textContent = `${liste.length} ürün`;
}

urunleriListele(urunler);
