# Rencana Redesign Admin — CBT Legacy

> **Catatan Eksekusi (Hemat Token):** Kerjakan secara bertahap **1 fase / 1 file per sesi chat baru** agar konteks tidak membengkak. Jangan baca file di luar target fase yang sedang dikerjakan.

---

## 1. Diagnosis & Akar Masalah

Saat ini tidak ada satu sistem desain "admin", melainkan **tiga produk berbeda** yang kebetulan berada dalam satu folder:

| Halaman | Font | Token Utama | Shell / Navigasi |
| :--- | :--- | :--- | :--- |
| `index`, `kelas`, `tryout`, `stat`, `database`, `settings`, `bot` | Plus Jakarta Sans | `--primary: #059669`, `--radius: 16px` | `.sidebar` + `.top-navbar` (copy-paste 9 nav-item) |
| `admin-agent.html` | Inter | `--primary: #111111` (hitam-putih + dark mode) | Sidebar sendiri (riwayat chat); nav admin dipaksa lewat modal `#adminHubModal` berisi emoji |
| `login.html` | Open Sans | Biru `#0b57d0`, radius `28px` | Tanpa shell (gaya Google Material) |

* **Catatan `admin/style.css` (39 KB):** Ini adalah stylesheet ujian siswa (orphan), bukan admin, dan tidak dipakai halaman admin mana pun. Saat ini semua styling admin 100% inline di `<style>` per halaman.

### Masalah Utama yang Dirasakan
1. **Chat desainnya beda sendiri:** `admin-agent.html` punya 1.600 baris CSS sendiri dengan nama variabel berbeda (`--bg`, `--card`, `--text`), font berbeda, dan navigasi lewat modal.
2. **Pemborosan desain (visual noise):**
   * `index.html` menumpuk 4 pola kartu (stat card → action card → event card → changelog card dengan sub-card `border-left: 4px`).
   * Hanya `settings` & `database` yang punya hero-banner gradient hijau→navy dengan ikon dekoratif `10rem`.
   * Semua tombol/kartu punya `translateY(-2px)` + shadow berwarna sehingga tidak ada hierarki visual.
3. **Akses fungsi terasa susah:**
   * **Manajemen Event Pendaftaran** (fungsi operasional penting) dikubur di Dashboard, di bawah kartu marketing "Changelog".
   * `admin-database` dan `admin-stat` mengunci konten di balik dropdown "pilih paket dulu" dengan tampilan ID database mentah (`judul (key)`).

### Bukti Teknis (Wajib Diperbaiki)
* **Kontras gagal WCAG AA:** `#059669` di atas putih = `3.8:1` (butuh `4.5:1`); `#ffffff` di atas `#10b981` = `2.5:1`; `#98999d` di agent = `2.8:1`.
* **Aksesibilitas keyboard & zoom:** `outline: none` global pada selector `*` (tidak ada focus ring), dan `maximum-scale=1.0, user-scalable=no` di semua halaman (memblokir zoom, melanggar WCAG 1.4.4).
* **Sisa migrasi warna:** `box-shadow: rgba(37, 99, 235, 0.2)` (biru) masih menempel di semua `.btn-primary` yang sekarang hijau.
* **Duplikasi struktural:** `firebaseConfig` 9×, markup sidebar 7×, `toggleSidebar()` 7×, heading skip (`h1` → `h3`) di 3 halaman.
* **Tiga sistem ikon campur aduk:** Font Awesome, emoji, dan inline SVG.

---

## 2. Roadmap Redesign (5 Fase)

### Fase 0 — Fondasi: `admin/admin.css` (Dampak Terbesar, Risiko Rendah)
Buat satu stylesheet bersama (`<link rel="stylesheet" href="admin.css">`) untuk semua halaman statis admin:
- [x] **Token warna teruji AA:**
  * `--primary-600: #047857` (putih di atasnya = `5.5:1` ✓) untuk fill tombol & nav aktif.
  * `#059669` khusus untuk ikon, border, atau teks besar.
  * `--danger-600: #b91c1c` untuk teks error.
  * `--text-muted: #475569` (menggantikan `#64748b` yang jatuh ke `4.4:1` di atas `#f4f7fe`).
- [x] **Skala tipografi:** `12px / 14px / 16px / 20px / 24px / 30px` (floor minimum `12px`, hapus `10px` dan `11.5px`).
- [x] **Radius seragam:** Hanya `8px / 12px / 16px` (hapus `28px`, `18/14/11/9px`, `20/26/30px`).
- [x] **Komponen dasar:** `.btn` (`primary`, `secondary`, `ghost`, `danger`), `.card`, `.field`, `.table`, `.badge`, `.switch`, `.tabs`, `.modal`.
- [x] **Shadow netral:** Gunakan satu shadow netral (hapus *colored glow* dan sisa shadow biru).
- [ ] Hapus blok CSS duplikat (`:root`, `.sidebar`, `.nav-item`, `.top-navbar`, `.container`, `.btn`, `.form-control`, `@media mobile`) di 7 file admin secara bertahap. *(Selesai di `index`, `admin-bot`, `admin-settings`, `login`; tersisa `tryout`, `database`, `stat`, `kelas`, `agent`)*

### Fase 1 — Aksesibilitas Dasar
- [x] Ganti `outline: none` global dengan `:focus-visible { outline: 2px solid var(--primary-600); outline-offset: 2px; }`. *(Selesai di `admin.css`, `index`, `admin-bot`, `admin-settings`, `login`)*
- [ ] Hapus `maximum-scale=1.0, user-scalable=no` di semua `<meta name="viewport">`. *(Selesai di `index`, `admin-bot`, `admin-settings`, `login`)*
- [ ] Perbaiki heading skip:
  * [x] `index.html` (`h1` → `h3` changelog)
  * [ ] `admin-kelas.html` (`h1` → `h3` "Buat Kelas Baru")
  * [ ] `admin-tryout.html` (`h2` → `h4` "Visibilitas Ujian")
- [x] Ubah modal event di `index.html` (saat ini inline `display:none` tanpa Escape/focus trap/`aria-modal`) menjadi `<dialog>` atau komponen modal bersama. *(Ditambahkan `role="dialog" aria-modal="true"` + handler `Escape` di `admin-shell.js`)*

### Fase 2 — Arsitektur Informasi (IA) & Navigasi
Buat `admin/admin-shell.js` untuk merender sidebar/topbar, active state, Escape handler, dan ARIA secara terpusat:
- [x] **Kelompokkan sidebar:**
  * **Operasional:** Dashboard, Try Out, Kelas, Data Siswa
  * **Analitik:** Statistik & Peringkat
  * **Asisten:** AI Agent, WhatsApp Bot
  * **Sistem:** Event Pendaftaran, Pengaturan
- [ ] **Pindahkan Manajemen Event Pendaftaran** keluar dari Dashboard menjadi menu sendiri (atau section pertama di atas quick actions). Dashboard fokus pada ringkasan & tugas hari ini.
- [ ] **Pisahkan Konfigurasi Sistem dari Pengaturan Akun:** Pindahkan API key AI (Gemini/OpenRouter/DeepSeek) ke halaman Konfigurasi Sistem. *(Catatan keamanan terpisah: kunci saat ini tersimpan di `localStorage` + RTDB `whatsapp_bot/settings`).*
- [ ] **Global Context Selector:** Angkat "Pilih Paket" ke topbar (persisten di `sessionStorage`) untuk `admin-database` & `admin-stat`, dan tampilkan judul paket saja (tanpa `key` mentah).
- [ ] Tambahkan **Breadcrumb** di `admin-tryout.html` (`Daftar Try Out / Nama Paket / Tab`).
- [x] Tambahkan **Command Palette (`Ctrl/Cmd + K`)** untuk lompat cepat antar halaman/fungsi.

### Fase 3 — Satukan `admin-agent.html` ke Shell Bersama
Strategi khusus untuk file besar (`5.331` baris) — **JANGAN rewrite dari nol**:
- [ ] Tambahkan **mapping layer** di `admin.css`:
  ```css
  body.agent-app {
    --bg: var(--surface);
    --card: var(--surface-raised);
    --border: var(--border);
    --text: var(--text);
  }
  ```
- [ ] Ganti sidebar agent dengan sidebar admin bersama; pindahkan `.history` (riwayat chat) ke kolom panel kedua. Hapus `#adminHubModal`.
- [ ] Naikkan floor ukuran teks: deskripsi model `11.5px` → `13px`, `composer-note` `10.5px` → `12px`, `badge-rec` `10px` → `11px`.
- [ ] Pertahankan dark mode sebagai opsi, tetapi pastikan mode terangnya memakai hijau brand (bukan `--primary: #111111`).

### Fase 4 — Kurangi Kebisingan Visual (De-Slop)
- [ ] Hapus hero-banner gradient hijau→navy + ikon `10rem` di `settings` & `database`; ganti dengan page header standar (judul + deskripsi + slot aksi).
- [ ] Hapus/pindahkan kartu "Changelog CBT Legacy" dari Dashboard operasional.
- [ ] Hapus `border-left: 4px` accent (`index`, `settings`) dan `border-top: 5px` di card rounded (`index.html`, `style.css`, `register.css`); ganti dengan background tint atau divider.
- [ ] Hapus hover `translateY` pada semua kartu (simpan untuk tombol saja).
- [ ] Hapus animasi dekoratif (`welcomeFloat`, `pwa-badge-pulse`, `.dot` di bot, gradient text di `register-blogger`).
- [ ] Standarkan ikon menggunakan **Font Awesome** saja (hapus emoji di modal dan inline SVG di agent kecuali logo).

### Fase 5 — Komponen Data & State
- [ ] Tambahkan padding `16px` pada `.table-wrapper` (perbaiki *cramped-padding*).
- [ ] Perbaiki `.data-table` di `admin-database` (9 kolom + `white-space: nowrap` bikin scroll horizontal berlebih): rapikan ukuran font minimum dan tambahkan *sticky header*.
- [ ] Standarkan loading state: **skeleton** untuk load awal, **spinner** khusus untuk aksi tombol.

---

## 3. Daftar File & Tingkat Risiko

| File | Fase | Risiko | Status |
| :--- | :---: | :---: | :---: |
| `admin/admin.css` *(baru)* | 0 | Rendah | ✅ |
| `admin/admin-shell.js` *(baru)* | 0, 2 | Sedang | ✅ |
| `admin/index.html` | 0–4 | Sedang | ✅ |
| `admin/admin-agent.html` | 0, 3 | Tinggi (5.331 baris) | ⬜ |
| `admin/admin-tryout.html` | 0, 1, 4 | Sedang | ⬜ |
| `admin/admin-database.html` | 0, 2, 5 | Sedang | ⬜ |
| `admin/admin-stat.html` | 0, 2, 5 | Sedang | ⬜ |
| `admin/admin-kelas.html` | 0, 1, 4 | Rendah | ⬜ |
| `admin/admin-settings.html` | 0, 1, 4 | Rendah | ✅ |
| `admin/admin-bot.html` | 0, 1, 4 | Rendah | ✅ |
| `admin/login.html` | 0, 1 | Rendah | ✅ |
| `admin/style.css` *(orphan)* | — | Hapus setelah verifikasi | ⬜ |

---

## 4. Batasan (Jangan Dilakukan Sekarang)
* **Jangan redesign ulang `admin-agent.html` dari nol.** Gunakan mapping layer + panel riwayat terpisah.
* **Jangan ubah `admin/style.css`** untuk keperluan admin karena itu stylesheet ujian siswa (jalur terpisah).