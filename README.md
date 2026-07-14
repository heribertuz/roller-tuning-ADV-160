# 🏍️ ADV 160 Roller Tuning Calculator

Aplikasi web lengkap untuk kalkulasi setting roller Honda ADV 160 agar tarikan responsif dan bertenaga!

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Web-orange)

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Cara Menggunakan](#cara-menggunakan)
- [Panduan Lengkap](#panduan-lengkap)
- [Preset Setting](#preset-setting)
- [Teknologi](#teknologi)
- [Instalasi](#instalasi)
- [FAQ](#faq)
- [Kontribusi](#kontribusi)

---

## ✨ Fitur Utama

### 📊 Kalkulator Performa
- Hitung gear ratio berdasarkan berat roller
- Estimasi akselerasi (0-60 km/h)
- Prediksi kecepatan maksimal
- Analisis respons gas
- Rekomendasi setting otomatis

### ⚙️ Preset Setting Siap Pakai
- **Standar Bawaan** - Setting pabrik untuk penggunaan sehari-hari
- **Performa Standar** - Akselerasi lebih cepat & bertenaga
- **Racing Agresif** - Setting untuk balap, akselerasi maksimal
- **Naik Kota** - Responsif ringan untuk perjalanan pendek
- **Jarak Jauh** - Stabil & ekonomis untuk perjalanan jauh

### 💾 Manajemen Konfigurasi
- Simpan konfigurasi favorit Anda
- Muat konfigurasi tersimpan kapan saja
- Hapus konfigurasi yang tidak digunakan
- Data tersimpan di Local Storage (tidak hilang)

### 📈 Fitur Perbandingan
- Bandingkan setting Anda dengan preset lain
- Lihat perbedaan performa antar setting
- Buat keputusan setting yang tepat

### 📖 Panduan Lengkap
- Penjelasan tentang roller dan fungsinya
- Tabel panduan pemilihan berat roller
- Keuntungan & kerugian setiap setting
- Tips & trik optimalisasi performa

### 🎨 Interface Modern
- Design responsif (mobile, tablet, desktop)
- Dark mode gradient background
- Animasi smooth dan intuitif
- UX yang user-friendly

---

## 🚀 Cara Menggunakan

### 1. Buka Aplikasi
- Buka file `index.html` di browser Anda
- Atau akses melalui web hosting jika sudah di-deploy

### 2. Masukkan Parameter
```
Berat Roller (gram)      : Masukkan berat roller yang akan digunakan
Perubahan CC (opsional)  : Jika motor sudah boring/modifikasi
Target RPM Maksimal      : Sesuaikan dengan kebutuhan
Diameter Variator (mm)   : Ukuran variator motor Anda
```

### 3. Klik "🚀 Hitung Performa"
- Aplikasi akan menghitung gear ratio, akselerasi, dan kecepatan maksimal
- Lihat hasilnya di bagian Results
- Baca rekomendasi yang diberikan

### 4. Simpan Konfigurasi (Opsional)
- Klik "💾 Simpan Konfigurasi"
- Berikan nama untuk setting ini
- Konfigurasi akan tersimpan di perangkat Anda

### 5. Bandingkan Setting (Opsional)
- Klik "📊 Bandingkan Setting"
- Lihat perbandingan dengan preset lain
- Ambil keputusan yang terbaik

---

## 📚 Panduan Lengkap

### Apa itu Roller?

Roller adalah komponen penting dalam sistem CVT (Continuously Variable Transmission) pada motor matic. Roller bekerja di dalam pulley/variator untuk mengatur rasio gigi secara otomatis sesuai kondisi berkendara.

**Fungsi Roller:**
- Mengatur torsi (gaya) dan kecepatan
- Mempengaruhi akselerasi motor
- Mengontrol kecepatan maksimal
- Mempengaruhi efisiensi bahan bakar

### Panduan Memilih Berat Roller

| Berat (gram) | Karakter | Kegunaan | Akselerasi | Top Speed |
|---|---|---|---|---|
| 5.0-5.5g | Sangat Responsif | Kota, akselerasi maksimal | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| 5.5-6.5g | Seimbang | Standar pabrik, sehari-hari | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| 6.5-7.5g | Responsif Bertenaga | Performa, akselerasi bagus | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| 7.5-8.5g | Bertenaga | Racing, akselerasi agresif | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 8.5-10g | Sangat Agresif | Balap, performa ekstrem | ⭐⭐ | ⭐⭐⭐⭐⭐ |

### Keuntungan & Kerugian

#### ✅ Roller Ringan (5.0-6.0g)
**Keuntungan:**
- Akselerasi sangat responsif & cepat
- Hemat bahan bakar
- Cocok untuk naik kota
- Tarikan ringan dari RPM rendah
- Mesin tidak terlalu panas

**Kerugian:**
- Kecepatan maksimal terbatas
- Kurang bertenaga di RPM tinggi
- Tidak cocok jarak jauh
- Top speed lebih rendah

#### ✅ Roller Berat (7.5-10g)
**Keuntungan:**
- Akselerasi sangat agresif & bertenaga
- Kecepatan maksimal tinggi
- Tarikan konsisten di semua RPM
- Cocok untuk balap & sport riding

**Kerugian:**
- Konsumsi BBM lebih tinggi
- Akselerasi awal lebih berat
- Mesin lebih panas
- Keausan mesin lebih cepat
- Perlu perawatan lebih intensif

---

## ⚙️ Preset Setting

### 🔧 Standar Bawaan
- **Roller:** 6.0g
- **RPM Limit:** 8500
- **Karakter:** Seimbang
- **Cocok untuk:** Penggunaan sehari-hari, hemat BBM, nyaman

### ⚡ Performa Standar
- **Roller:** 7.5g
- **RPM Limit:** 9500
- **Karakter:** Responsif & Bertenaga
- **Cocok untuk:** Pengendara yang menginginkan lebih cepat

### 🏁 Racing Agresif
- **Roller:** 8.5g
- **RPM Limit:** 10000
- **Karakter:** Sangat Agresif
- **Cocok untuk:** Balap, akselerasi maksimal (BBM tinggi)

### 🏙️ Naik Kota
- **Roller:** 5.5g
- **RPM Limit:** 8000
- **Karakter:** Responsif Ringan
- **Cocok untuk:** Perjalanan pendek di kota, akselerasi cepat

### 🛣️ Jarak Jauh
- **Roller:** 6.5g
- **RPM Limit:** 8200
- **Karakter:** Stabil & Ekonomis
- **Cocok untuk:** Perjalanan jarak jauh, irit BBM, nyaman

---

## 💻 Teknologi

### Stack yang Digunakan
- **HTML5** - Struktur semantik modern
- **CSS3** - Styling responsif dan animasi
- **Vanilla JavaScript** - Logic kalkulasi dan interaktivitas
- **LocalStorage API** - Penyimpanan data lokal

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

### Fitur Browser
- LocalStorage untuk penyimpanan data
- Responsive design untuk semua ukuran layar
- Modern CSS Grid & Flexbox

---

## 📦 Instalasi

### Opsi 1: Langsung Buka File
1. Download atau clone repository ini
2. Buka `index.html` di browser Anda
3. Selesai! Aplikasi siap digunakan

### Opsi 2: Deploy ke GitHub Pages
1. Fork repository ini
2. Rename menjadi `<username>.github.io`
3. Atau push ke branch `gh-pages`
4. Akses via `https://<username>.github.io/roller-tuning-ADV-160`

### Opsi 3: Deploy ke Web Hosting
1. Upload file ke server web hosting Anda
2. Akses melalui URL domain Anda

---

## ❓ FAQ

### Q: Roller berapa gram yang terbaik untuk ADV 160?
**A:** Tergantung kebutuhan Anda:
- **Kota:** 5.5-6.0g (responsif)
- **Standar:** 6.0-6.5g (seimbang)
- **Performa:** 7.0-7.5g (bertenaga)
- **Balap:** 8.0-9.0g (agresif)

### Q: Apakah data saya aman?
**A:** Ya! Data disimpan di Local Storage perangkat Anda sendiri, tidak dikirim ke server manapun.

### Q: Bisakah saya export data?
**A:** Data Anda tersimpan di Local Storage. Untuk backup, Anda bisa mencatat manual atau gunakan browser console untuk export.

### Q: Berapa harga roller berkualitas?
**A:** Roller berkualitas (Malossi, Polini, DID) dijual Rp 100.000 - Rp 500.000 tergantung berat dan kualitas.

### Q: Gimana cara mengganti roller?
**A:** 
1. Buka cover variator (beberapa menit)
2. Lepas roller lama
3. Pasang roller baru dengan berat yang sama untuk semua sisi
4. Pastikan variator bersih
5. Tutup kembali

### Q: Apakah perlu service setelah ganti roller?
**A:** Tidak harus, tapi disarankan:
- Bersihkan variator
- Ganti oli transmisi
- Check seluruh komponen CVT

### Q: Berapa lama efek ganti roller terasa?
**A:** Langsung terasa saat pertama kali jalan. Performa maksimal setelah 100-200 km.

---

## 🎯 Tips & Trik

1. **Gradual Testing**
   - Ubah roller sedikit demi sedikit
   - Rasakan perbedaannya sebelum lanjut

2. **Kombinasi Setting**
   - Roller + Karburator + Knalpot = hasil maksimal
   - Jangan ubah semuanya sekaligus

3. **Kualitas Penting**
   - Gunakan roller berkualitas tinggi
   - Roller murah kemungkinan berat tidak akurat

4. **Perawatan Rutin**
   - Bersihkan variator berkala
   - Ganti oli transmisi setiap 5000 km
   - Cek roller tidak aus

5. **Jangan Overdo**
   - Roller terlalu berat = mesin cepat aus
   - Variator jadi panas
   - Konsumsi BBM sangat tinggi

6. **Test Drive**
   - Coba di berbagai kondisi jalan
   - Rasakan akselerasi, kecepatan, dan ekonomisnya
   - Baru finalisasi setting

---

## 📊 Spesifikasi ADV 160 Standar

| Aspek | Nilai |
|---|---|
| Tipe Mesin | Single Cylinder, 4-Stroke, Air Cooled |
| Kapasitas | 160 cc |
| Daya Maksimal | 9.7 HP @ 8500 RPM |
| Torsi Maksimal | 14 Nm @ 6500 RPM |
| Sistem Transmisi | Automatic CVT |
| Berat Roller Standar | 5.5-6.5 gram |
| Roller Count | 2 pcs |
| Diameter Variator | 102 mm (standar) |
| RPM Max | 8500 RPM (standar) |
| Top Speed | 130-140 km/h |
| Konsumsi Bahan Bakar | 40-50 km/liter |

---

## 🤝 Kontribusi

Kami terbuka untuk kontribusi! Jika Anda punya saran, laporan bug, atau fitur baru:

1. Fork repository ini
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

---

## 📝 Lisensi

Project ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detail.

---

## ⭐ Dukung Proyek Ini

Jika aplikasi ini membantu Anda, berikan ⭐ star pada repository ini!

---

## 📞 Kontak & Support

- **Issues:** Buat issue di GitHub untuk laporan bug atau feature request
- **Discussions:** Join discussions untuk pertanyaan umum
- **Email:** Kontak email bisa dilihat di profil GitHub

---

## 🚀 Roadmap

### v1.0 (Current)
- ✅ Kalkulator performa dasar
- ✅ Preset setting
- ✅ Simpan/load konfigurasi
- ✅ Panduan lengkap

### v1.1 (Planned)
- 📋 Support motor matic lain (beat, scoopy, dll)
- 📊 Grafik performa interaktif
- 📱 Progressive Web App (PWA)
- 🌙 Dark mode toggle

### v2.0 (Future)
- 💾 Cloud sync (Firebase/Database)
- 👥 Community sharing presets
- 📈 Advanced analytics
- 🎮 Simulation mode

---

## 🎓 Resources & Referensi

- [Honda ADV 160 Spesifikasi Resmi](https://www.honda.co.id/)
- [CVT System Explanation](https://en.wikipedia.org/wiki/Continuously_variable_transmission)
- [Roller Tuning Guide](https://www.scootertuning.net/)

---

## 📄 Changelog

### v1.0 - 2024
- Release awal
- Fitur kalkulator utama
- Preset settings
- Panduan lengkap
- UI responsif

---

## 🙏 Terima Kasih

Terima kasih telah menggunakan ADV 160 Roller Tuning Calculator! 

**Selamat berkendara dan nikmati performa maksimal motor Anda! 🏍️🚀**

---

**Dibuat dengan ❤️ untuk rider Indonesia**

*Last Updated: 2024*
