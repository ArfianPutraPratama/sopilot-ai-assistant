# SOPilot AI Assistant

SOPilot AI adalah asisten pengetahuan perusahaan dan Standard Operating Procedure (SOP) yang cerdas. Proyek ini dibangun sebagai bagian dari program **IBM SkillsBuild AI Capstone 2025** dan memanfaatkan model Google Gemini 2.5 Flash untuk memberikan jawaban yang cepat, semantik, dan sadar konteks kepada karyawan mengenai prosedur perusahaan, kebijakan HR, keamanan IT, dan banyak lagi.

## 🚀 Fitur Utama
- **Pencarian SOP Semantik:** Ajukan pertanyaan menggunakan bahasa sehari-hari dan dapatkan jawaban akurat berdasarkan kebijakan perusahaan.
- **Chat AI Dinamis:** Terintegrasi langsung dengan API Gemini 2.5 Flash untuk penalaran cerdas dan respons berformat Markdown yang rapi.
- **Antarmuka Minimalis & Profesional:** UI yang bersih, cepat, dan responsif, dibangun dengan HTML, CSS, dan Vanilla JS tanpa *framework* berat.
- **Pemrosesan Sisi Klien:** Aplikasi *front-end* ringan tanpa memerlukan pengaturan *backend* yang rumit.

## 🛠️ Teknologi yang Digunakan
- **HTML5 & CSS3:** Menggunakan CSS Variables, Flexbox/Grid, dan desain monokrom/minimalis.
- **JavaScript (Vanilla):** Fetch API untuk interaksi asinkron.
- **Google Gemini 2.5 Flash API:** Sebagai Large Language Model (LLM) utama.
- **Marked.js:** Untuk melakukan *parsing* respons Markdown dari AI menjadi HTML yang rapi.

## ⚙️ Cara Instalasi & Penggunaan

1. **Clone Repositori Ini:**
   ```bash
   git clone https://github.com/ArfianPutraPratama/sopilot-ai-assistant.git
   cd sopilot-ai-assistant
   ```

2. **Konfigurasi API Key:**
   - Dapatkan Gemini API Key dari [Google AI Studio](https://aistudio.google.com/).
   - Buka file `script.js` menggunakan *code editor* pilihan Anda.
   - Cari variabel `GEMINI_API_KEY` (sekitar baris 235).
   - Ganti *value*-nya dengan API Key Anda yang sebenarnya:
     ```javascript
     const GEMINI_API_KEY = "API_KEY_ANDA_DI_SINI";
     ```
   *(Catatan: Menyimpan API Key di kode client-side dilakukan khusus untuk tujuan demonstrasi/Capstone ini. Untuk produksi nyata, pastikan memanggil API melalui server/backend yang aman).*

3. **Jalankan Aplikasi:**
   - Karena ini adalah aplikasi *front-end* statis, Anda bisa langsung membuka file `index.html` menggunakan browser apa saja.
   - Atau, gunakan ekstensi seperti **Live Server** di VS Code, atau jalankan local server sederhana:
     ```bash
     # Jika menggunakan Python:
     python -m http.server 8000
     ```
   - Lalu buka browser dan kunjungi `http://localhost:8000`.

4. **Deploy ke CasaOS / Portainer (Docker Container):**
   - Proyek ini sudah dilengkapi dengan `Dockerfile` dan `docker-compose.yml` sehingga siap di-deploy ke server rumahan / home server seperti **CasaOS** atau dikelola melalui **Portainer**.
   - **Deploy menggunakan Docker Compose:**
     ```bash
     docker compose up -d --build
     ```
   - Aplikasi akan otomatis berjalan pada port **8085** (`http://ip-server-anda:8085`).
   - Di **Portainer**:
     1. Buka menu **Stacks** ➔ **Add stack**.
     2. Pilih **Repository**, masukkan URL GitHub proyek ini.
     3. Tentukan `docker-compose.yml` sebagai Compose path, lalu klik **Deploy the stack**.
   - Di **CasaOS**:
     1. Buka **App Store** ➔ **Custom Install** (atau tombol `+`).
     2. Import file `docker-compose.yml` atau arahkan ke image/repository GitHub.

## 📌 Latar Belakang Proyek
Proyek ini dikembangkan untuk memecahkan masalah umum di dunia korporat di mana karyawan sering kesulitan mencari dan memahami SOP internal. SOPilot AI bertujuan untuk mengurangi waktu pencarian informasi secara drastis, meningkatkan kepatuhan karyawan, dan mendemonstrasikan implementasi AI yang bermanfaat secara nyata di lingkungan kerja.

