# Hafta 4 — Video ve ilk gösterim hazırlığı

En az 5 dakika: anlatımı kendi cümlelerinle yap, kod yorumlarını okuma.
Video adı: Hafta04_IhsanEmirKantar.mp4

- 0:00–0:40: Ana sayfayı göster. “Bu hafta menü sayfasını hazırladım ve ürünleri JavaScript ile listeledim.”
- 0:40–1:40: Menüye geç, dört kartı göster. “Her kartta ad, kategori, açıklama, görsel ve fiyat bulunuyor. Bunlar ders için örnek veriler; sipariş alınmıyor.”
- 1:40–2:40: js/main.js içinde urunler dizisini aç. Bir ürünün alanlarını tek tek açıkla. “Her nesne bir ürünü temsil ediyor; fiyat sayı olarak tutuluyor.”
- 2:40–3:50: urunKartiOlustur fonksiyonunu göster. “createElement ile HTML öğeleri oluşturuyorum, textContent ile yazılarını belirliyorum, append ile birleştiriyorum.” Karttaki bir alanın kod ve ekran karşılığını göster.
- 3:50–4:40: urunleriListele fonksiyonunu ve HTML'deki urun-listesi alanını göster. “forEach her ürün için kart oluşturuyor. replaceChildren eski içeriği temizleyerek kartların tekrarlanmasını önlüyor. defer sayesinde HTML hazır olunca kod çalışıyor.”
- 4:40–5:20: CSS menü kartlarını ve GitHub gönderimini göster (gönderdikten sonra). “Grid ile kartları yerleştirdim. Sonraki hafta kategori filtreleme ve ziyaretçi sayfalarının mobil kontrollerini yapacağım.”

## İlk gösterim provası
Ana sayfa → Hakkımızda → Galeri → Menü gezintisi yap. Bir görselin yerel yolunu, harici CSS bağlantısını, Grid kuralını ve ürün dizisinden DOM'a giden akışı açıklayabil. Kategori alanı henüz filtre değildir. Ürün sayısını diziden hesapladığını ve fiyatın nasıl biçimlendirildiğini göster.
