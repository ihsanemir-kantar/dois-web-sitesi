# DOIS Tanıtım ve Menü Yönetim Web Sitesi

Bu proje, Ağ Tabanlı Programlamaya Giriş dersi kapsamında
DOIS adlı tavuk döner işletmesi için geliştirilmektedir.

## Projenin Amacı

İşletmeyi ve ürünlerini tanıtmak, ziyaretçilerin menüye ve
iletişim bilgilerine kolayca ulaşmasını sağlamak.
Sitede sipariş, sepet veya ödeme işlemi bulunmayacaktır.

## Planlanan Sayfalar

- Ana Sayfa: İşletme tanıtımı ve öne çıkan ürünler.
- Menü: Ürünlerin listelenmesi ve kategoriye göre filtrelenmesi.
- Hakkımızda: İşletmenin tanıtımı.
- Galeri: İşletme ve ürün fotoğrafları.
- İletişim: İletişim bilgileri ve form.
- Yönetici Paneli: Kullanıcı adı ve şifreyle giriş;
  ürün ekleme, listeleme, güncelleme ve silme.

## Kullanılacak Teknolojiler

- HTML5
- CSS3
- JavaScript
- localStorage
- Git ve GitHub

## Uygulamanın Kapsamı

Yönetici girişi ders kapsamında tarayıcı üzerinde gösterim
amaçlı uygulanacaktır. Gerçek sunucu tabanlı kimlik doğrulama
bulunmayacaktır.

Ürün değişiklikleri localStorage ile kullanılan tarayıcıda
saklanacaktır; farklı cihazlarla ortak veri paylaşılmayacaktır.

## Klasör Yapısı

- index.html: Ana sayfa
- menu.html: Menü sayfası
- hakkimizda.html: Hakkımızda sayfası
- galeri.html: Galeri sayfası
- iletisim.html: İletişim sayfası
- yonetici.html: Yönetici paneli
- css/style.css: Ortak stil dosyası
- js/main.js: JavaScript dosyası
- images/: Görsel dosyaları

## 1. Hafta Çalışmaları

- Projenin amacı ve kapsamı belirlendi.
- Proje plan belgesi hazırlandı.
- Sayfa haritası oluşturuldu.
- GitHub deposu bilgisayara klonlandı.
- Proje VS Code ile açıldı.
- Başlangıç klasör ve dosya yapısı oluşturuldu.

Birinci hafta sonunda sayfa dosyaları boş başlangıç dosyaları olarak oluşturuldu.

## Geliştirici

İhsan Emir Kantar
Öğrenci No: 23291193

## 2. Hafta Çalışmaları

- Ana sayfa semantik HTML ile oluşturuldu: header, nav, main, section, article ve footer.
- Tüm sayfalarda ortak gezinme menüsü ve alt bilgi eklendi.
- Harici CSS dosyasında renkler, yazı tipi, boşluklar ve temel yerleşim tanımlandı.
- Ana sayfaya tanıtım alanı ve diğer sayfalara geçiş kartları eklendi.
- Aktif sayfa, klavye odağı ve içeriğe geç bağlantısı eklendi.
- Diğer sayfalara gezinmeyi test etmek için geçici sayfa iskeletleri eklendi; asıl içerikleri henüz geliştirilmedi.
- JavaScript işlemleri, ürünler ve yönetici girişi sonraki haftalara bırakıldı.
- Temel dar ekran taşması önlendi; kapsamlı mobil uyum çalışması 5. haftada yapılacak.

## Çalıştırma

Proje klasöründeki index.html dosyasını tarayıcıda açın.
Mac Terminal üzerinden: `open index.html`
İkinci hafta için ek paket, sunucu veya kurulum gerekmez.

## 2. Hafta Video Akışı

1. (0:00–0:45) Ana sayfayı açıp bu haftanın hedefini anlat.
2. (0:45–2:00) index.html içinde header, nav, main ve footer yapılarını göster.
3. (2:00–3:15) style.css içinde renk değişkenleri, hero-grid ve card-grid kurallarını göster.
4. (3:15–4:15) Menü bağlantılarını ve ana sayfaya dönüşü dene. Diğer sayfaların iskelet olduğunu belirt.
5. (4:15–5:15) GitHub commit'ini göster; 3. haftada Hakkımızda ve Galeri içeriklerinin geliştirileceğini anlat.


## Görsel Tasarım Güncellemesi

Ana sayfa dois.com.tr referansındaki kırmızı zemin, beyaz gezinme, sarı vurgu ve büyük ürün görsellerine göre yenilendi. Animasyonlu slider yerine HTML/CSS ile sabit bir ana tanıtım alanı hazırlandı. İşlev kapsamı değişmedi.

### Görsel kaynakları

Logo ve ürün görselleri https://dois.com.tr/ sitesinin wp-content/uploads dizininden alınmıştır; DOIS markasına aittir. Bu çalışma ders projesidir, resmi site değildir. Görseller yerel images klasöründen yüklenir.

- logo.png: 2024/09/logo_dois_mini_2.png
- hero-bg.webp: 2024/09/dois-arka.webp
- durum.png: 2024/09/44@400x-8.png
- tavuk.png: 2024/09/dois-tavuk-2.png
- patates.png: 2024/09/patat.png
- urunler.png: 2024/09/yemekler.png

## 3. Hafta Çalışmaları

- Hakkımızda sayfasına tanıtım metni, ürün görseli ve üç bilgi kartı eklendi.
- Galeri sayfası yerel ürün görselleri ve açıklamalarıyla oluşturuldu.
- Galeride görsellere tıklanınca büyük dosya açılır; tarayıcının geri düğmesiyle dönülür.
- Grid ve Flexbox ile yerleşim; dar ekranda tek sütun düzeni oluşturuldu.
- Alt metinler, anlamlı başlıklar, figure/figcaption ve klavye odağı kullanıldı.
- Mevcut DOIS görselleri yeniden kullanıldı. İşletme/şube fotoğrafı eklenmedi.
- Ana sayfa ve diğer haftaların işlev kapsamı korunmuştur.

### Kontrol

index.html dosyasını açın. Hakkımızda ve Galeri bağlantılarını, görselleri büyütüp geri dönmeyi ve pencereyi daraltınca sütunların değişmesini kontrol edin. Tab tuşuyla bağlantılar arasında gezinmeyi deneyin. Bu hafta da sunucu veya paket kurulumu gerekmez.


## 4. Hafta Çalışmaları

Menü sayfası tamamlandı. js/main.js içinde nesnelerden oluşan ürün dizisi tanımlandı; ad, kategori, açıklama, sayısal fiyat ve yerel görsel yolu tutulur. createElement, textContent ve append ile DOM üzerinde kartlar üretilir. Liste tekrar çizilirse önceki kartlar temizlenir; boş liste için mesaj bulunur. Fiyatlar Intl.NumberFormat ile TL biçiminde gösterilir. Ürün ve fiyatlar ders için örnektir, resmi menü değildir. Görseller önceki haftaların images klasöründen kullanılır.

menu.html dosyasını tarayıcıda açarak dört kartı, açıklama ve fiyatlarını kontrol edin. Ek paket veya sunucu gerekmez. Kategori filtreleme 5. haftadadır; bu hafta filtre, yönetici veya veri saklama eklenmemiştir. Dükkân fotoğrafları kullanıcı tercihiyle sonraya bırakılmıştır.


## 5. Hafta Çalışmaları

- Tümü, Dürümler ve Yan Lezzetler düğmeleri ürün kategorilerinden oluşturulur.
- Tıklama olayında Array.filter ile uygun ürünler seçilir, kartlar ve ürün sayısı yeniden gösterilir.
- Aktif kategori aria-pressed ile belirtilir. Düğmeler klavyeyle kullanılabilir; odak görünürdür.
- Tablet ve dar telefon ekranları için ana sayfa, Hakkımızda, Galeri ve Menü düzenleri iyileştirildi. İletişim sayfasının mevcut iskeleti ortak mobil menüyü kullanır; içeriği 9. haftadadır.
- Test: Tümü 4, Dürümler 2, Yan Lezzetler 2 ürün göstermeli; tekrar Tümü seçilince 4 kart dönmeli. Yenilemede Tümü seçilir.
- Manuel ekran kontrolü: 320, 375, 768 ve 1280 piksel genişlikte gezinme, görseller ve kartlar kontrol edilmelidir.
- Yönetici girişi 6. haftada geliştirilecektir.
