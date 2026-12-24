KWITANSIPRO ANDROID - SOURCE PACKAGE

Isi paket:
- src/index.html : HTML aplikasi hasil perbaikan kontras
- Tailwind CSS dikompilasi saat build, bukan mengambil CDN saat aplikasi berjalan
- Lucide, html2canvas, dan jsPDF disalin dari node_modules ke www/vendor saat build
- capacitor.config.json : identitas aplikasi Android
- .github/workflows/build-apk.yml : workflow build APK melalui GitHub Actions

CARA BUILD MELALUI GITHUB
1. Upload seluruh isi folder ini ke repository GitHub baru/kosong.
2. Pastikan file workflow berada di .github/workflows/build-apk.yml.
3. Buka tab Actions.
4. Pilih workflow Build KwitansiPro APK, lalu Run workflow.
5. Jika sukses, unduh artifact KwitansiPro-debug-apk yang berisi app-debug.apk.

CATATAN PENTING
- Build pertama membutuhkan internet di GitHub Actions untuk mengunduh dependency npm dan Android Gradle.
- Setelah dependency dan aset masuk ke APK, library antarmuka tidak perlu diunduh dari CDN saat aplikasi berjalan.
- Font eksternal Google Fonts dilepas agar tidak menjadi ketergantungan internet; font sistem fallback dipakai jika font khusus tidak tersedia.
- Fitur share native belum ditambahkan sebagai plugin Android khusus. Kode yang ada tetap memakai mekanisme share/browser/WhatsApp fallback yang tersedia.
- APK belum dianggap teruji sampai dipasang di perangkat Android dan setiap fitur diuji langsung.
