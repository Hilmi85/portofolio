# Portofolio

Project website portofolio ini dibuat menggunakan React, Vite, dan Tailwind CSS.

## Catatan khusus: langkah menjalankan project

### Persiapan

- Pasang Node.js versi `20.19` atau lebih baru dalam seri 20.x, atau versi `22.12` ke atas.
- Buka Terminal, PowerShell, atau terminal di VS Code.
- Pastikan terminal berada di folder project ini, yaitu `C:\laragon\www\portofolio`.

> Laragon hanya menjadi lokasi folder project. Untuk menjalankannya, gunakan Node.js dan npm; tidak perlu menyalakan Apache atau membuka `index.html` secara langsung.

### Jalankan dalam mode pengembangan

1. Buka terminal di folder project. Jika terminal belum berada di folder tersebut, jalankan:

   ```powershell
   cd C:\laragon\www\portofolio
   ```

2. Pasang dependency project:

   ```powershell
   npm ci
   ```

3. Jalankan server pengembangan:

   ```powershell
   npm run dev
   ```

4. Buka alamat yang ditampilkan di terminal, biasanya <http://localhost:5173>.

5. Untuk menghentikan server, kembali ke terminal lalu tekan `Ctrl+C`.

Jalankan `npm ci` satu kali setelah mengambil atau menyalin project, lalu gunakan `npm run dev` setiap kali ingin mengerjakannya. Jika dependency berubah, jalankan ulang `npm ci`.

### Membuat dan melihat versi produksi

Untuk membuat file siap deploy, jalankan:

```powershell
npm run build
```

Hasil build disimpan di folder `dist`. Untuk melihat hasil build secara lokal, jalankan:

```powershell
npm run preview
```

Lalu buka alamat yang muncul di terminal (biasanya <http://localhost:4173>). Perintah preview ini untuk pengecekan lokal; proses deploy bergantung pada layanan hosting yang digunakan.

## Perintah yang tersedia

| Perintah      | Kegunaan                                                 |
| ------------- | -------------------------------------------------------- |
| `npm run dev` | Menjalankan project; buka alamat yang tampil di terminal |
