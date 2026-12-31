# Ahmad Al Khaidar Portfolio

Portofolio React 18, React Router, dan Tailwind CSS untuk [ahmadalkhaidar.github.io](https://ahmadalkhaidar.github.io). Konten utama berasal dari data repository; tidak ada backend untuk formulir kontak.

## Pengembangan

Gunakan Node.js 22 dan Yarn Classic 1.22 (sesuai `yarn.lock`).

```sh
yarn install --frozen-lockfile
yarn start
```

## Pemeriksaan

```sh
yarn lint
yarn test --watchAll=false --runInBand
yarn build
```

Gunakan `yarn preview` setelah build untuk memeriksa output produksi di `http://127.0.0.1:4173`, termasuk fallback 404 ala GitHub Pages.

CSS Tailwind dikompilasi langsung oleh Create React App dari `src/css/tailwind.css`. `src/css/App.css` menyimpan token visual, layout, focus state, dan aturan reduced motion. Tidak perlu menyalin CSS hasil generate ke source.

## GitHub Pages

Workflow `.github/workflows/pages.yml` menjalankan lint, tes, dan build untuk PR/push ke `main`. Deploy hanya berjalan dari `main` setelah semua pemeriksaan lulus. Pilih **Settings → Pages → Source → GitHub Actions** di repository. Ikuti [panduan resmi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Output statis berada di `build/`. `homepage` tetap menunjuk ke root domain pengguna, bukan subfolder nama repository. HashRouter mempertahankan tautan seperti `/#/projects/1` agar refresh bekerja pada hosting statis. `public/404.html` mengarahkan URL lama seperti `/projects/1` ke hash route yang sama.

Perintah lama `yarn deploy` tetap tersedia untuk publikasi ke branch `gh-pages` bila metode tersebut yang dipilih; jangan gunakan dua metode deploy sekaligus.

Metadata Open Graph tersedia pada HTML awal untuk beranda. Judul dan deskripsi diperbarui di browser saat berpindah halaman. Pratinjau sosial khusus setiap proyek dan pengindeksan setiap hash route memerlukan prerender/SSG; itu belum diterapkan.

## Konten dan aset

- Profil, pendidikan, keterampilan, dan seluruh deskripsi/tautan proyek tetap bersumber dari `src/data/`.
- Foto asli dan screenshot asli tetap disimpan. Foto tampilan serta thumbnail proyek memakai turunan yang lebih kecil; viewer galeri menggunakan screenshot asli.
- Untuk membangun ulang turunan gambar di Windows: `powershell -File scripts/optimize-images.ps1`. Aset hasilnya disimpan di repository sehingga build Linux tidak memerlukan System.Drawing.
- Formulir kontak membuka aplikasi email melalui `mailto:`; pengunjung menyelesaikan pengiriman di aplikasi tersebut.

### Proyek portofolio

Urutan tampilan ditentukan oleh `portfolioOrder` di `src/data/projects.js`. ID proyek tetap menjadi identitas URL dan related links; perubahan urutan tidak memerlukan penomoran ulang. SPA Arkonin memakai ID 11 dan tampil pada posisi keempat.

Konten SPA Arkonin membedakan fitur yang tersedia dari rencana integrasi nilai proyek dengan RKAT dan pengajuan. Peran pengembang serta tanggal proyek tidak ditampilkan sampai datanya tersedia.

Untuk membangun ulang thumbnail Arkonin saja, jalankan `powershell -File scripts/optimize-images.ps1 -ProjectImages arkonin_spa.png`. Menjalankan script tanpa parameter tetap membangun ulang seluruh turunan gambar.

### Logo dan favicon

Identitas visual memakai mark **A dengan kursor** (`A▮`): monogram A geometris warna bone dan blok kursor oranye di atas bidang ink `#17191b`. Sumber vektor ada di `public/favicon.svg` dan `public/logo.svg`; lockup horizontal tersedia di `public/logo-full.svg` (latar terang) dan `public/logo-full-dark.svg` (latar gelap). Header dan footer memakai SVG inline di `src/components/shared/Logo.jsx` sehingga mark otomatis menyesuaikan tema lewat token CSS.

Palet situs memakai kertas hangat, ink, dan aksen oranye dengan garis rambut serta kartu datar; token warna, fokus, dan reduced motion tetap di `src/css/App.css`. Tipografi memakai General Sans variabel dan stack monospace sistem untuk label teknis.

Favicon diekspor dari geometri SVG yang sama (tanpa ketergantungan font) ke `favicon.ico` 16/32/48 piksel, PNG 16/32/192/512 piksel, dan Apple Touch Icon 180 piksel. Untuk membangun ulang hasil ekspor di Windows, jalankan `powershell -File scripts/generate-favicons.ps1`. File hasil ekspor disimpan di repository; build produksi tidak memerlukan alat konversi gambar.

Referensi ikon menggunakan versi `?v=a2` untuk menyegarkan cache favicon lama. Naikkan versi tersebut pada `public/index.html` dan `public/manifest.json` saat desain ikon berubah.

## Temuan audit dan perbaikan

- Navigasi terduplikasi, listener scroll berulang, dan context proyek yang dimutasi saat render diganti dengan satu sumber navigasi, listener dengan cleanup, serta props proyek langsung.
- Filter pencarian/kategori kini digabung, pagination direset saat filter berubah, dan hasil kosong dijelaskan.
- Heading, landmark, label form, tautan sosial, fokus keyboard, tombol galeri, dan preferensi reduced motion diperbaiki.
- Tipografi menggunakan satu font variabel WOFF2, spasi dan warna memakai token bersama, serta grid responsif menyusut tanpa ukuran tetap yang memaksa overflow.
- Metadata template diganti menggunakan konten pemilik portofolio. Aset favicon kini lokal.
- Kode template yang tidak pernah dirender (modal, metrik contoh, dan data proyek contoh) serta CSS hasil generate yang kedaluwarsa dihapus. Tidak ada bagian halaman aktif yang dihapus.
- Tes banner lama mengharapkan nama pemilik template; tes diperbarui ke identitas asli dan ditambah regresi navigasi serta filter proyek.

Toolchain Create React App yang ada dipertahankan agar perubahan tidak sekaligus menjadi migrasi framework/dependensi.

## Hasil verifikasi lokal

- **Lint:** lulus dengan `--max-warnings=0`.
- **Tes:** 9 tes pada 4 suite lulus, termasuk urutan sebelas proyek, pencarian/filter SPA, metadata Arkonin, dan judul banner baru.
- **Build:** produksi berhasil; path aset dan berkas deploy tersedia.
- **Browser:** Home, Projects, detail SPA Arkonin, About, dan Contact diperiksa pada desktop, tablet 768 px, serta mobile 390 px dan 320 px dalam tema terang dan gelap. Menu mobile terbuka tanpa overflow horizontal; `scrollWidth` sama dengan lebar viewport pada 390/320 px.
- **Output produksi:** `yarn preview` di `127.0.0.1:4173` memuat beranda dan detail `/#/projects/11` tanpa error konsol.
- **Konten:** fakta, ID, dan tautan proyek tetap bersumber dari `src/data/`; bio About diringkas menjadi dua paragraf tanpa menghilangkan peran yang pernah dijalani.

Build/lint masih menampilkan pemberitahuan database Browserslist lama dari dependensi yang sudah ada. Deploy GitHub Pages belum dijalankan dari workspace ini; pengaturan Pages di akun GitHub belum diverifikasi.
