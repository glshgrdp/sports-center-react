# Sports Center React

Bu proje, daha önce HTML/CSS/JS ile yapılan **Sport Center** sayfasının **React** ile component yapısına uygun şekilde yeniden geliştirilmiş halidir.

## 🎯 Proje Amacı (Kriterler)

- Haftada yapılan **Sport Center** projesi React Library ile yapılmıştır.
- Her **section** ayrı bir **Component** olarak ele alınmıştır.
- Her **Section Component**’in içi en az **3 küçük component** ile bölünmüştür.
- Sayfanın **işlevselliği** ve **tasarım (design)** özellikleri korunmuştur.

## 🧱 Component Yapısı (Örnek)

Projedeki section’lar ayrı bileşenlere ayrılmıştır:

- Navbar
- Hero
- Stats
- Classes
- Trainers
- Purchase
- Review
- Contact
- Footer

Örnek olarak **Purchase** section’ı şu şekilde parçalara ayrılabilir:

- `Purchase.jsx` (Section)
  - `PurchaseGrid.jsx`
  - `PurchaseCard.jsx`
  - `Toast.jsx` (Add to cart bildirimi gibi)

Aynı mantık diğer section’larda da uygulanmıştır.

## ⚙️ Kurulum ve Çalıştırma

Projeyi çalıştırmak için:

```bash
npm install
npm run dev

Tarayıcıda şu adrese gir:

http://localhost:5173

🖼️ Görseller (Images)

Görseller public/ klasöründe durur.
Örn: hero-man.jpg, purchase1.jpg gibi.

Not: Vite + React’te public içindeki dosyalar /dosya-adi.jpg şeklinde çağrılır.

✅ Kullanılan Teknolojiler

React

Vite

CSS (custom)

JavaScript (ES6)

📌 Notlar

Component isimleri okunabilir olacak şekilde düzenlenmiştir.

CSS dosyaları proje genel tasarımını bozmayacak şekilde eklenmiştir.

Section’ların responsive davranışı (mobil uyum) korunmaya çalışılmıştır.

✨ Geliştirici

Bu proje Sports Center ödev projesine göre eğitim amaçlı geliştirilmiştir.