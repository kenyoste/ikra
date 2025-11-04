# 📖 İkra – Her Gün Bir Sayfa veya Âyet

Modern, kullanıcı dostu ve psikoloji destekli bir Kur'an-ı Kerim okuma platformu. Günde bir sayfa veya bir âyet okuyarak sürdürülebilir manevi gelişim için tasarlandı.

![İkra](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Özellikler

### 📚 İki Okuma Modu

- **Sayfa Modu**: Kur'an-ı Kerim'in tam sayfa görüntüsünü görüntüleyin. Her sayfa numarası 1-604 arasında.
- **Âyet Modu**: Rastgele bir âyet seçin ve Arapça metni ile Türkçe çevirisini okuyun.

### 🎯 Ana İşlevler

- **Rastgele Sayfa**: Kur'an'dan rastgele bir sayfa açın
- **Rastgele Âyet**: Kur'an'dan rastgele bir âyet gösterin
- **Meali Göster/Gizle**: Türkçe çeviriyi açıp kapatın
- **Dinle**: 
  - Sayfa modunda: O sayfadaki tüm ayetleri sırayla sesli olarak dinleyin
  - Âyet modunda: Sadece gösterilen ayeti sesli olarak dinleyin
- **Tam Ekran**: Sayfa görüntüsünü tam ekran moduna alın ve zoom yapın
- **Hadis Oku**: Buhârî ve Müslim'den rastgele hadisler okuyun (ayrı sayfa)

### 🎮 Navigasyon Özellikleri

- **Swipe/Kaydırma**: 
  - Mobil: Sağa/sola kaydırarak sayfa değiştirin
  - Masaüstü: Mouse ile sürükleyerek sayfa değiştirin
  - Arapça okuma yönü: Sağa = İleri, Sola = Geri
- **Klavye Kısayolları**:
  - `A` veya `←` (Sol Ok): Sonraki sayfa (ileri)
  - `D` veya `→` (Sağ Ok): Önceki sayfa (geri)
- **Tam Ekran Zoom**: Mouse tekerleği ile yakınlaştırın/uzaklaştırın

### 📱 Responsive Tasarım

- Mobil ve masaüstü için optimize edilmiş arayüz
- PWA (Progressive Web App) desteği
- Ana ekrana ekleme özelliği
- Offline çalışma desteği

### 🎨 Kullanıcı Arayüzü

- Modern ve temiz tasarım
- Tailwind CSS ile stil
- Karanlık tema desteği hazır
- Erişilebilirlik odaklı (ARIA labels, keyboard navigation)

## 🚀 Kurulum

### Gereksinimler

- Modern bir web tarayıcı (Chrome, Firefox, Safari, Edge)
- İnternet bağlantısı (API'ler için)

### Yerel Geliştirme

1. Repoyu klonlayın:
```bash
git clone https://github.com/kenyoste/ikra.git
cd ikra
```

2. Bir web sunucusunda çalıştırın:

**XAMPP/WAMP/MAMP kullanarak:**
- Dosyaları `htdocs` (veya `www`) klasörüne kopyalayın
- Tarayıcıda `http://localhost/ikra` adresine gidin

**Python ile:**
```bash
python -m http.server 8000
```
Tarayıcıda `http://localhost:8000` adresine gidin

**Node.js ile (http-server):**
```bash
npx http-server -p 8000
```

3. Veya doğrudan `index.html` dosyasını tarayıcıda açın (bazı özellikler için sunucu gerekebilir)

## 🏗️ Teknolojiler

- **HTML5**: Semantic markup, Dialog API
- **CSS3**: Tailwind CSS, Custom animations
- **JavaScript (Vanilla)**: ES6+, Fetch API, Audio API, Fullscreen API
- **APIs**:
  - [Al-Quran Cloud API](https://alquran.cloud/api): Ayet ve çeviri verileri
  - [GitHub - Quran PNG](https://github.com/GovarJabbar/Quran-PNG): Sayfa görüntüleri
  - [Hadith API](https://github.com/fawazahmed0/hadith-api): Hadis verileri
  - [Islamic Network CDN](https://islamic.network): Ses dosyaları

## 📁 Proje Yapısı

```
ikra/
├── index.html          # Ana uygulama sayfası
├── tavsiye.html        # Hadis okuma sayfası
├── manifest.json       # PWA manifest dosyası
├── favicon.ico         # Site ikonu
├── logo.png            # Uygulama logosu
└── README.md           # Bu dosya
```

## 🎯 Kullanım

### İlk Kullanım

1. Sayfa açıldığında rastgele bir sayfa gösterilir
2. Badge'de mevcut sayfa numarası görünür
3. Butonlarla sayfa/âyet seçebilir, çeviriyi açıp kapatabilirsiniz

### Özellikler

**Sayfa Modu:**
- "Rastgele Sayfa" butonu ile yeni bir sayfa açın
- "Meali Göster" ile Türkçe çeviriyi görüntüleyin
- "Dinle" ile sayfadaki tüm ayetleri dinleyin
- "Tam Ekran" ile tam ekran moduna geçin
- Sağa/sola kaydırarak veya klavye ile sayfa değiştirin

**Âyet Modu:**
- "Rastgele Âyet" butonu ile yeni bir âyet gösterin
- Badge'de sure ve ayet numarası görünür
- "Meali Göster" ile çeviriyi açıp kapatın
- "Dinle" ile ayeti sesli olarak dinleyin

**Nasıl Kullanılır:**
- Sağ üstteki (mobilde başlığın yanındaki) sarı soru işareti butonuna tıklayın
- Tüm özellikler ve kullanım kılavuzunu görüntüleyin

## 🔧 Özelleştirme

### API Endpoint'lerini Değiştirme

`index.html` dosyasında aşağıdaki sabitleri değiştirebilirsiniz:

```javascript
const TOTAL_PAGES = 604;
const BASE = 'https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/';
const AYAH_API = 'https://api.alquran.cloud/v1/ayah/';
const PAGE_TRANSLATION_API = 'https://api.alquran.cloud/v1/page/';
```

### Renk Temasını Değiştirme

Tailwind CSS sınıflarını değiştirerek renk temasını özelleştirebilirsiniz. Örneğin buton renkleri:
- `bg-gray-900`: Rastgele Sayfa
- `bg-gray-700`: Rastgele Âyet
- `bg-green-700`: Meali Göster
- `bg-blue-700`: Dinle
- `bg-indigo-700`: Tam Ekran

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen:

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'inizi push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 👤 Geliştirici

**@kenyoste**

- Twitter: [@kenyoste](https://twitter.com/kenyoste)
- Instagram: [@kenyoste](https://instagram.com/kenyoste)
- GitHub: [@kenyoste](https://github.com/kenyoste)
- LinkedIn: [@kenyoste](https://linkedin.com/in/kenyoste)
- YouTube: [@kenyoste](https://youtube.com/@kenyoste)
- TikTok: [@kenyoste](https://tiktok.com/@kenyoste)

**KarmanCorman Yazılım ve Bilişim Sistemleri**

## 🙏 Teşekkürler

- [Al-Quran Cloud](https://alquran.cloud) - API sağlayıcısı
- [GovarJabbar](https://github.com/GovarJabbar/Quran-PNG) - Sayfa görüntüleri
- [Fawaz Ahmed](https://github.com/fawazahmed0/hadith-api) - Hadis API
- [Islamic Network](https://islamic.network) - Ses dosyaları CDN'i
- [Tailwind CSS](https://tailwindcss.com) - CSS framework

## 📊 Proje İstatistikleri

- **Sayfa Sayısı**: 604
- **Toplam Âyet Sayısı**: 6,236
- **Desteklenen Dil**: Türkçe (Diyanet çevirisi)
- **Ses Formatı**: MP3 (Alafasy recitation)

## 🐛 Bilinen Sorunlar

Şu anda bilinen bir sorun bulunmamaktadır. Herhangi bir hata bulursanız lütfen [Issue](https://github.com/kenyoste/ikra/issues) açın.

## 🔮 Gelecek Özellikler

- [ ] Farklı çeviri seçenekleri
- [ ] Farklı okuyucu seçenekleri
- [ ] Ayet favorileri
- [ ] Okuma geçmişi
- [ ] Günlük hatırlatıcılar
- [ ] Karanlık tema
- [ ] Çoklu dil desteği

## 📞 Destek

Sorularınız veya önerileriniz için:

- GitHub Issues: [Yeni Issue Aç](https://github.com/kenyoste/ikra/issues/new)
- Twitter: [@kenyoste](https://twitter.com/kenyoste)

---

**İkra** ile günde bir sayfa veya bir âyet okuyarak manevi yolculuğunuza devam edin. 🕌

*"En hayırlı amel, az da olsa devamlı olandır."*
