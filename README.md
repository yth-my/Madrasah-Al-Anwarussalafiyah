# Madrasah Al Anwarussalafiyah

Halaman web profil **Madrasah Al Anwarussalafiyah**, lembaga pendidikan Islam salafiyah.

🌐 **Live:** https://yth-my.github.io/Madrasah-Al-Anwarussalafiyah/

## Isi halaman

- **Profil madrasah** — visi, misi, dan kegiatan santri
- **Pengurus & jajaran guru** — susunan pengurus dan guru (Kepala Madrasah Ustdh. Zainul Millah dan guru pengajar dari jadwal resmi)
- **Pelajaran per tahap** — pelajaran yang santri pelajari di tiap tahap, berurutan Kelas 1 (1A dan 1B sama) sampai Kelas 5, tanpa jadwal per hari (sumber: Jadwal Pelajaran.pdf di Drive madrasah)
- **Jumlah siswa** — 246 siswa tahun pelajaran 2026–2027 (Kelas 1A 45, 1B 42, Kelas 2 39, Kelas 3 47, Kelas 4 41, Kelas 5 32); hanya jumlahnya yang ditampilkan, tanpa daftar nama
- **Juara kelas** — template juara 1, 2, 3 per kelas (1A, 1B, 2, 3, 4, 5), nama diisi pengelola saat pengumuman
- **Info PPDB** — syarat pendaftaran santri baru
- **Formulir pendaftaran online** — karena GitHub Pages statis, isi formulir diteruskan sebagai pesan WhatsApp ke pengelola (atau disalin untuk dikirim manual)
- **Login wali santri** — wali masuk dengan NIS + PIN dari madrasah untuk mengecek iuran bulanan dan pembayaran lain; backend Apps Script + spreadsheet tidak publik (lihat catatan pengelola)
- **Kontak**

## Catatan pengelola

- Sumber halaman: folder `docs/` dipisah per menu — `index.html` (Beranda), `profil.html`, `pengurus.html`, `jadwal.html`, `siswa.html`, `ppdb.html`, `login-wali.html`, `kontak.html`, dengan `style.css` dan `logo.svg` bersama (tanpa server).
- Nomor WhatsApp pengelola diisi pada variabel `WA_PENGELOLA` di dalam `docs/ppdb.html` (format `62...`) agar tombol "Kirim via WhatsApp" langsung menuju nomor tersebut.
- Alamat, kepala madrasah, guru, jadwal, dan biaya PPDB mengikuti file Drive madrasah (Jadwal Pelajaran.pdf, Formulir Pendaftaran, Kartu Syahriah). Nomor WhatsApp/email dan susunan pengurus lain masih placeholder.
- Repo ini adalah satu-satunya rumah halaman madrasah (ruang Muse sudah dihapus atas arahan pengelola, fokus di GitHub).
- GitHub Pages: Settings → Pages → Source: Deploy from a branch → Branch `main`, folder `/docs`.
- Login wali: buat spreadsheet data wali & pembayaran di akun pengelola (jangan publik), pasang Code Login Wali di Apps Script-nya, deploy sebagai Aplikasi web, lalu isi URL `/exec` ke variabel `URL_LOGIN_WALI` di `docs/login-wali.html`. Data siswa/pembayaran asli tidak pernah dimuat di repo publik ini.
