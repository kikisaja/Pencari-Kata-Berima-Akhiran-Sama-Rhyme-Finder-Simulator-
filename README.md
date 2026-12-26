# 🎵 Rhyme Finder Simulator (Pencari Kata Berima / Akhiran Sama)

Aplikasi pencari kata berima (*Rhyme Finder Simulator*) berbasis JavaScript murni untuk menyaring daftar kosakata berdasarkan kesamaan akhiran huruf (2 atau 3 huruf terakhir) secara interaktif dan *real-time*.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **String Slicing (`.slice(-n)`):**
   Memotong bagian akhir string kata berdasarkan panjang indeks negatif untuk mengambil komponen suku kata rima atau akhiran.
2. **Array Filtering Method (`.filter()`):**
   Menyaring elemen array kosakata utama berdasarkan kondisi kecocokan akhiran string secara efisien.
3. **Dynamic DOM Manipulation & String Formatting:**
   Memisahkan teks kata menjadi bagian dasar dan bagian akhiran rima untuk diberi penekanan visual warna secara programatik.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Input keyword rima, pilihan radio panjang akhiran, & grid hasil kata
├── style.css        # Desain Neobrutalism biru-pop, chip kata berima, & bayangan keras
└── script.js        # Logika array filter, string slicing, & DOM reaktif
