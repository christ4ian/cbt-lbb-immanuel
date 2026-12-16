---
description: Jalankan audit atau review UX menyeluruh menggunakan skill UX yang terpasang di project ini
---

Gunakan workflow ini untuk memulai evaluasi, audit, atau perbaikan UX pada halaman/fitur yang sedang dikerjakan.

1. **Tentukan cakupan** dari permintaan user (atau tanyakan jika belum jelas):
   - **Review PR / Perubahan UI** → ikuti `.agent/skills/ux-review/SKILL.md`
   - **Audit Alur & Jumlah Klik (Happy Path)** → ikuti `.agent/skills/happy-path-audit/SKILL.md`
   - **Audit Error, Loading, Empty & Edge Cases** → ikuti `.agent/skills/unhappy-paths/SKILL.md`
   - **Audit Aksesibilitas (WCAG 2.2 AA)** → ikuti `.agent/skills/accessibility-audit/SKILL.md`
   - **Polish Visual / Hapus Kesan AI-Generated** → ikuti `.agent/skills/unslop/SKILL.md`
   - **Rencana Usability Testing** → ikuti `.agent/skills/usability-test-plan/SKILL.md`
   - **Riset / Interview Pengguna** → ikuti `.agent/skills/user-interviews/SKILL.md`

2. **Jika user meminta audit UX menyeluruh** (tanpa memilih satu spesifik), jalankan secara berurutan pada target file/fitur:
   1. `happy-path-audit` (hitung klik, field, dan efisiensi alur)
   2. `unhappy-paths` (cek state error, loading, empty, dan dead end)
   3. `accessibility-audit` (cek kontras, semantik, keyboard navigation)
   4. `unslop` (jika butuh perbaikan visual/layout)

3. Laporkan temuan beserta rekomendasi perbaikan konkret (dengan `file:line`) dan tawarkan untuk langsung menerapkan perbaikannya.
