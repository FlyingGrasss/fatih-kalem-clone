# Fatih Kalem — Masaüstü Sürüm

Windows ve Linux için **şeffaf, her zaman üstte kalan bir çizim katmanı**. Akıllı tahtada kullanılan Fatih Kalem'in masaüstü yeniden yorumudur: ekranda açık olan sunum, PDF, video veya herhangi bir uygulamanın **üzerine** çizersiniz. Çizimler uygulamanın içinde değil, masaüstünün üzerinde durur.

> Bu proje resmî bir MEB uygulaması değildir. Web sürümünden bağımsız, aynı fikri taşıyan bir masaüstü uygulamasıdır.

## Ne yapar?

- Tam ekran, çerçevesiz, şeffaf bir pencere açar ve onu `screen-saver` seviyesinde her şeyin üstünde tutar.
- Ana ekranın tamamını (`screen.getPrimaryDisplay().bounds`) kaplar.
- **Çizim modu** açıkken fare/dokunmatik girişini yakalar; imleç artı işaretine dönüşür.
- **El modunda** ekranda yalnızca menü kalır; menünün dışındaki her yer alttaki uygulamaya aittir. Çizimler silinmez, kaleme dönünce geri gelir.
- Menü ekranın solunda dar bir çubuktur. Başlığından tutup istediğiniz yere sürükleyebilirsiniz.

## Menü

| Düğme | Ne yapar? |
| --- | --- |
| **El** | Alttaki uygulamayı kullanmanızı sağlar. |
| **Kalem** | Kalem veya fosforlu kalem; 24 hazır renk, özel renk sürgüleri ve altı kalınlık. İki kalem kendi rengini hatırlar. |
| **Silgi** | Dört silgi boyu ve perde. |
| **Şekiller** | Düz ve kesikli çizgi, ok, dikdörtgen, elips, üçgen, yıldız; beyaz, kareli, çizgili sayfa, kara tahta veya görsel arka plan. |
| **Geri al / Yinele / Temizle** | Her zaman çubukta, tek dokunuşla. |
| **Ayarlar** | Lazer, sayfalar, PNG, ekran kaydı, proje kaydet/aç ve çizim ayarları. |
| **Kapat** | Sormadan kapatır; saklamak istediğiniz çizimleri önce Ayarlar > Projeyi kaydet ile kaydedin. |

Ayarlar > Sayfalar bütün sayfaları küçük resimleriyle gösterir: dokununca o sayfaya geçer, altındaki düğmeler sayfayı çoğaltır veya siler. Silinen sayfa, çıkan bildirimden geri alınabilir.

Alt köşelerdeki oklar sayfalar arasında gezdirir; son sayfada sağdaki düğme yeni sayfa açar. Simgeler [Lucide](https://lucide.dev) setindendir (`lucide-react`, ISC lisansı); `npm run icons` ile sayfaya çizilir.

## Klavye kısayolları

### Global kısayollar (uygulama odakta değilken de çalışır)

| Kısayol | İşlem |
| --- | --- |
| `Ctrl+Alt+K` | Kalem ile el modu arasında geçiş |
| `Ctrl+Alt+H` | Kaplamayı tamamen gizle / göster |
| `Ctrl+Alt+Q` | Uygulamadan çık |

### Uygulama içi kısayollar

| Tuş | İşlem |
| --- | --- |
| `P` | Kalem |
| `H` | Fosforlu |
| `E` | Silgi |
| `L` | Çizgi |
| `R` | Dikdörtgen |
| `O` | Elips |
| `U` | Geri al |
| `Ctrl+Z` | Geri al |
| `Ctrl+Y` | Yinele |
| `Ctrl+Shift+Z` | Yinele |
| `Esc` | Perdeyi, açık paneli veya devam eden çizimi kapat |

Perde penceresi odaktayken:

- **Yön tuşları:** perdeyi taşır.
- **Shift + yön tuşları:** perdeyi boyutlandırır.
- **Alt + yön tuşları:** daha büyük adımlarla taşır.


## Çalıştırma

Gereken: Node.js ve npm.

```bash
npm install
npm start
```

`npm start`, Electron uygulamasını (`electron .`) başlatır. Uygulama açıldığında çizim modu açıktır ve pencere ana ekranın tamamını kaplar.

## Neden tarayıcıda olmuyor?

Bir web sayfası yalnızca kendi sekmesinin içine çizebilir. Tarayıcı güvenlik modeli şunları engeller:

- Sayfa dışında, diğer uygulamaların üzerinde duran **şeffaf ve çerçevesiz bir işletim sistemi penceresi** oluşturmak,
- O pencerenin **her zaman en üstte** kalmasını sağlamak,
- Pencereyi **fare olaylarını yok sayan** bir tıklama geçir katmanına dönüştürmek,
- Ekranın tamamını **canlı olarak** yakalayıp çizim katmanıyla birleştirmek.

Bunlar tarayıcı sekmesinin yetkisi dışındadır; OS seviyesinde bir pencere ve ana süreç gerekir. Electron, bu masaüstü yeteneklerini sağlar. Çizim motoru yine Canvas 2D'dir; fark, tuvalin diğer uygulamaların üzerinde duran şeffaf bir pencerede yaşamasıdır.

## PNG dışa aktarma

`PNG` düğmesine basıldığında:

1. Ana süreç kaplamayı kısa süreliğine gizler ve `desktopCapturer` ile ana ekranın taze bir görüntüsünü alır.
2. Renderer bu görüntüyü çizim tuvaliyle birleştirir.
3. PNG, yerel kaydetme penceresiyle diske yazılır.

Ekran görüntüsü alınamazsa uygulama hata vermez; **yalnızca çizim katmanını** şeffaf bir PNG olarak kaydeder ve bunu bir bildirimle söyler. Masaüstü yakalaması, o anda ekranda görünen diğer uygulamaları da içerir.

## Windows kurulum dosyası

```bash
npm run build
```

Çıktı `dist/Fatih-Kalem-1.5.0-kurulum.exe` olarak oluşur. Yönetici izni istemez; kullanıcı hesabına kurulur ve masaüstüne kısayol ekler. Taşınabilir (portable) sürüm bırakıldı: her açılışta bütün dosyaları yeniden çıkardığı için yaklaşık 18 saniyede açılıyordu.

Dosya imzasızdır; Windows SmartScreen uyarı gösterebilir.

## Linux paketi (Pardus, Debian, Ubuntu)

Paket Linux üzerinde derlenir (Windows'ta WSL yeterlidir):

```bash
npm run build:linux
sudo apt install ./dist/fatih-kalem_1.5.0_amd64.deb
```

`sudo` parolası yalnızca kurulumda istenir; paket bütün kullanıcıların ortak klasörlerine yazılır. Programı açarken parola gerekmez.

Program X11 ile çalışır. Wayland oturumunda kendiliğinden XWayland kullanır; orada PNG ve ekran görüntüsü alttaki uygulamaları göstermeyebilir.

## Dosyalar

| Dosya | Açıklama |
| --- | --- |
| `main.js` | Pencere, global kısayollar, desktopCapturer, kaydetme diyaloğu, IPC |
| `preload.js` | `contextIsolation` altında küçük ve dar bir köprü API'si |
| `renderer/index.html` | Arayüz ve erişilebilir işaretleme |
| `renderer/styles.css` | Şeffaf kaplama, menü çubuğu, paneller, perde |
| `renderer/app.js` | Canvas çizimi, geçmiş, perde, PNG birleştirme |
| `package.json` | Electron ve electron-builder yapılandırması |
| `README.md` | Bu belge |

## Sınırlamalar

- Çizimler kendiliğinden saklanmaz. Saklamak için projeyi (`.fkproj`) veya PNG kaydedin.
- Pencere yeniden boyutlandırılamaz. Ekran çözünürlüğü veya ölçek değişirse çizim geçmişi sıfırlanabilir.
- PNG yakalaması yalnızca **ana ekranı** alır; çoklu monitörde diğer ekranlar dışa aktarılmaz.
- Bazı uygulamalar `Ctrl+Alt+K` gibi global kısayolları kendisi için ayırmış olabilir. Kayıt başarısız olursa uygulama konsola uyarı yazar.
- Yüksek DPI ekranlarda tuval en fazla 2× cihaz pikseliyle çalışır.
- Uygulama imzasızdır; kurumsal ortamlarda yönetici onayı gerekebilir.

## Güvenlik notları

- `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`.
- Renderer'a yalnızca `preload.js` içindeki dar köprü açılır.
- IPC çağrıları yalnızca uygulamanın kendi `webContents`'inden kabul edilir.
- Gelen PNG verisi imza ve boyut açısından doğrulanır; dosya adı temizlenir.
- Renderer'da satır içi script yoktur; CSP tanımlıdır.
