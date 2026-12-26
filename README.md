# NewQuest Media

Situs statis NewQuest Media (Jekyll), deploy di Vercel.
Isinya cerita developer game lokal. Kirim cerita lewat DM Instagram
[@newquestmedia](https://ig.me/m/newquestmedia).

## Peta folder

```
.
├── _config.yml              Konfigurasi Jekyll
├── Gemfile                  Dependensi Jekyll buat build di Vercel
├── vercel.json              Perintah build Vercel (Jekyll -> _site)
├── _layouts/                Kerangka halaman (jangan diubah buat artikel baru)
│   ├── default.html         Kerangka utama: head, header, DM, footer
│   ├── artikel.html         Kerangka halaman artikel
│   └── halaman.html         Kerangka halaman info
├── _includes/               Potongan yang dipakai berulang
│   ├── head.html            Meta, favicon, font, dan CSS
│   ├── header.html          Header (cuma nama media)
│   ├── dm.html              Blok kirim cerita lewat DM + logo animasi
│   └── footer.html          Footer + tautan 9 halaman info
├── artikel/                 ISI ARTIKEL — nambah cerita di sini
│   ├── gingersun.html
│   └── template.html        Template, duplikat buat artikel baru
├── halaman/                 9 halaman info dari footer
│   ├── tentang.html
│   ├── redaksi.html
│   └── ...                  pedoman, syarat, privasi, hak cipta, dll.
├── assets/
│   ├── css/                 Style, kepisah per urusan
│   │   ├── base.css         Variabel warna, reset, gaya dasar
│   │   ├── layout.css       Header, blok DM, footer
│   │   ├── components.css   Kartu cerita, artikel, halaman info
│   │   └── responsive.css   Tampilan mobile + reduced motion
│   ├── js/
│   │   └── main.js          JavaScript (minim, cuma tombol ke atas)
│   └── images/
│       ├── brand/           Logo animasi GIF + versi statisnya
│       ├── icons/           Favicon dari Avatar IG
│       └── stories/         Cover artikel, satu folder per cerita
│           └── gingersun/cover.png
└── index.html               Beranda, daftar artikelnya otomatis
```

## Nambah artikel baru (3 langkah)

1. Duplikat `artikel/template.html`, ganti namanya jadi slug artikelnya,
   contoh `artikel/nama-studio.html`.
2. Isi bagian atas file itu (judul, label, deskripsi, tanggal, penulis,
   cover), hapus baris `published: false`, lalu ganti isi contohnya
   dengan isi artikel. Cover taruh di
   `assets/images/stories/nama-studio/cover.png`.
3. Commit dan push. Beranda menampilkan artikelnya otomatis, urut dari
   tanggal paling baru. `index.html` tidak perlu disentuh.

## Publish di Vercel

Alamatnya <https://newquestmedia.vercel.app/>. Vercel harus mem-build
Jekyll-nya dulu, bukan menyajikan file mentah. Itu sudah diatur di
`vercel.json`: framework Jekyll, install `bundle install`, build
`bundle exec jekyll build`, output `_site`. `Gemfile` di root yang
membuat Vercel mengenali Jekyll.

Kalau tampilannya polos tanpa CSS dan kelihatan kode `{% ... %}`, artinya
build Jekyll belum jalan. Cek di Vercel: **Project → Settings → Build and
Deployment**, Framework Preset harus **Jekyll**, Build Command
`bundle exec jekyll build`, Output Directory `_site`, lalu Redeploy.

Kalau nanti pakai domain sendiri, di `_config.yml` ganti `url` dengan
domainnya. `baseurl` tetap kosong karena situsnya di root domain.

## Preview lokal (opsional)

Kalau Ruby dan Jekyll sudah terpasang:

```bash
jekyll serve
```

Lalu buka <http://localhost:4000/>. Tanpa Jekyll juga tidak apa-apa,
cukup push dan cek hasil deploy Vercel-nya.

## Catatan

- Kontak resmi cuma DM Instagram @newquestmedia. Tidak ada email atau
  alamat kantor yang ditampilkan.
- Isi 9 halaman info di `halaman/` masih draft buat ditinjau Redaksi
  NewQuest.
- Logo animasi di blok DM adalah GIF asli dari Figma; kalau pengunjung
  mengaktifkan reduced motion, yang tampil versi statisnya.
