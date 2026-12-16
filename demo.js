/* ===========================================================
   MODE LATIHAN (DEMO) — masuk ke sistem asli dengan soal contoh
   + panduan interaktif (coach marks). Opsional, tidak menyimpan apa pun.
   =========================================================== */
(function () {
    const DEMO_PAKET = {
        id: 'demo',
        mapel: 'Latihan Menggunakan CBT',
        waktu: 15,
        soal: [
            {
                tipe: 'pg',
                pertanyaan: 'Hasil dari \\(\\frac{1}{2} + \\frac{1}{4}\\) adalah ...',
                opsi: ['\\(\\frac{2}{6}\\)', '\\(\\frac{2}{4}\\)', '\\(\\frac{3}{4}\\)', '\\(\\frac{1}{8}\\)'],
                kunci: 'C'
            },
            {
                tipe: 'pgk',
                pertanyaan: 'Pilih semua bilangan prima berikut. Jawaban boleh lebih dari satu.',
                opsi: ['2', '4', '7', '9'],
                kunci: ['0', '2']
            },
            {
                tipe: 'pgk-kategori',
                stimulus: {
                    tampil: true,
                    konten: '<h3>Teks pendukung</h3><p>Sebagian soal punya bacaan, tabel, atau gambar. Isinya muncul di panel ini, dan kamu bisa menggulirnya sambil menjawab soal di sebelah kanan.</p><p>Di layar HP, panel ini berada di atas soal.</p>'
                },
                pertanyaan: 'Tentukan setiap pernyataan berikut benar atau salah.',
                label_pgk: ['Benar', 'Salah'],
                opsi: [
                    'Jakarta adalah ibu kota Indonesia.',
                    'Satu minggu terdiri dari 5 hari.',
                    'Air membeku pada suhu 0 derajat Celsius.'
                ],
                kunci: { '0': 'L1', '1': 'L2', '2': 'L1' }
            },
            {
                tipe: 'isian',
                pertanyaan: 'Hasil dari 7 × 8 = [isian:1]',
                opsi: [JSON.stringify({ tipe: 'angka', kunci: '56' })],
                kunci: null
            }
        ]
    };

    const lastIdx = DEMO_PAKET.soal.length - 1;

    function visible(sel) {
        const list = document.querySelectorAll(sel);
        for (let i = 0; i < list.length; i++) if (list[i].offsetParent !== null) return list[i];
        return null;
    }

    const STEPS = [
        {
            center: true,
            title: 'Selamat datang di ruang latihan',
            text: 'Ini tampilan ruang ujian yang sesungguhnya, berisi 4 soal contoh. Coba sendiri setiap bagiannya. Jawabanmu tidak disimpan dan tidak dinilai.',
            next: 'Mulai keliling'
        },
        {
            sel: () => visible('.badge-nomor'),
            title: 'Nomor soal',
            text: 'Menunjukkan kamu sedang berada di soal nomor berapa.'
        },
        {
            sel: () => document.getElementById('timer-display'),
            title: 'Sisa waktu',
            text: 'Hitung mundur waktu ujian. Di ujian asli, jawaban terkirim otomatis saat waktu habis.'
        },
        {
            sel: () => visible('.font-resizer'),
            title: 'Ukuran huruf',
            text: 'Teks terasa kecil? Atur sendiri sesuai kenyamananmu.',
            task: {
                hint: 'Coba klik huruf A yang paling besar atau paling kecil',
                click: '.font-resizer span',
                done: () => document.documentElement.style.getPropertyValue('--base-size') !== '16px'
            }
        },
        {
            sel: () => document.querySelector('#panel-soal .pilihan-wrapper'),
            enter: () => { if (app.currentIndex !== 0) app.renderSoal(0); },
            title: 'Menjawab soal',
            text: 'Klik salah satu pilihan jawaban. Jawaban di ujian asli tersimpan otomatis.',
            task: {
                hint: 'Coba pilih satu jawaban',
                click: '.opsi-item',
                done: () => app.answers[0] !== undefined
            }
        },
        {
            sel: () => document.querySelector('#panel-soal .pilihan-wrapper'),
            title: 'Membatalkan jawaban',
            text: 'Salah pilih atau ingin mengosongkan jawaban? Klik pilihan yang sama sekali lagi.',
            task: {
                hint: 'Klik pilihan yang tadi kamu pilih',
                click: '.opsi-item',
                done: () => app.answers[0] === undefined
            }
        },
        {
            sel: () => visible('.ragu-checkbox'),
            title: 'Tandai ragu-ragu',
            text: 'Belum yakin dengan jawabanmu? Tandai supaya mudah dicari lagi sebelum mengumpulkan.',
            task: {
                hint: 'Coba centang Ragu-ragu',
                click: '.ragu-checkbox',
                done: () => !!app.ragu[app.currentIndex]
            }
        },
        {
            sel: () => document.querySelector('.ujian-footer'),
            title: 'Pindah soal',
            text: 'Gunakan tombol Sebelumnya dan Selanjutnya untuk berpindah antar soal.',
            task: {
                hint: 'Coba tekan Selanjutnya',
                click: '.btn-nav.next, .btn-mobile-icon.next',
                done: () => app.currentIndex > 0
            }
        },
        {
            sel: () => visible('.btn-list-icon'),
            enter: () => closeSidebar(),
            title: 'Daftar soal',
            text: 'Buka daftar untuk melihat semua nomor soal sekaligus.',
            task: {
                hint: 'Coba buka Daftar soal',
                click: '.btn-list-icon',
                done: () => document.getElementById('sidebar-list').classList.contains('active')
            }
        },
        {
            sel: () => document.getElementById('sidebar-list'),
            enter: () => openSidebar(),
            settle: 300,
            title: 'Warna nomor soal',
            text: 'Hijau berarti sudah dijawab, kuning berarti ragu-ragu, putih berarti belum dijawab. Klik nomor untuk langsung melompat ke soal itu.',
            task: {
                hint: 'Coba klik salah satu nomor',
                click: '.grid-item',
                done: () => true
            },
            leave: () => closeSidebar()
        },
        {
            sel: () => visible('#btn-next-desktop, #btn-next-mobile'),
            enter: () => { app.renderSoal(lastIdx); },
            title: 'Mengumpulkan jawaban',
            text: 'Di soal terakhir, tombol berubah menjadi Selesai. Tekan untuk mengakhiri ujian dan melihat ringkasan skor. Di sini kamu boleh mencobanya, atau menjelajah dulu.',
            next: 'Mengerti'
        }
    ];

    let coach = null;
    let ci = 0;
    let poll = null;
    let advancing = false;

    function closeSidebar() {
        const sb = document.getElementById('sidebar-list');
        const ov = document.getElementById('overlay');
        if (sb) sb.classList.remove('active');
        if (ov) ov.classList.remove('active');
    }

    function openSidebar() {
        const sb = document.getElementById('sidebar-list');
        const ov = document.getElementById('overlay');
        if (sb) sb.classList.add('active');
        if (ov) ov.classList.add('active');
    }

    function buildCoach() {
        coach = document.createElement('div');
        coach.id = 'coach';
        coach.hidden = true;
        coach.innerHTML = `
            <div class="coach-block" id="coach-block"></div>
            <div class="coach-spot" id="coach-spot"></div>
            <div class="coach-card" id="coach-card" role="dialog" aria-live="polite" aria-labelledby="coach-title">
                <div class="coach-meta"><span id="coach-count"></span></div>
                <h3 id="coach-title"></h3>
                <p id="coach-text"></p>
                <div class="coach-task" id="coach-task"></div>
                <div class="coach-actions">
                    <button type="button" class="coach-btn coach-ghost" id="coach-skip">Lewati panduan</button>
                    <span class="coach-spacer"></span>
                    <button type="button" class="coach-btn coach-outline" id="coach-prev">Kembali</button>
                    <button type="button" class="coach-btn coach-primary" id="coach-next">Lanjut</button>
                </div>
            </div>`;
        document.body.appendChild(coach);
        coach.querySelector('#coach-skip').onclick = endCoach;
        coach.querySelector('#coach-prev').onclick = () => goStep(ci - 1);
        coach.querySelector('#coach-next').onclick = () => (ci === STEPS.length - 1) ? endCoach() : goStep(ci + 1);

        // Deteksi aksi yang dicoba siswa pada elemen asli
        document.addEventListener('click', function (e) {
            if (!coach || coach.hidden || advancing) return;
            const s = STEPS[ci];
            if (!s.task || !e.target.closest) return;
            if (!e.target.closest(s.task.click)) return;
            setTimeout(function () {
                if (coach.hidden || advancing || STEPS[ci] !== s) return;
                if (s.task.done()) {
                    advancing = true;
                    const t = coach.querySelector('#coach-task');
                    t.className = 'coach-task done';
                    t.innerHTML = '<i class="fa-solid fa-circle-check"></i> Berhasil';
                    setTimeout(function () {
                        advancing = false;
                        if (!coach.hidden && STEPS[ci] === s) goStep(ci + 1);
                    }, 900);
                }
            }, 120);
        }, true);

        window.addEventListener('resize', position);
        document.addEventListener('keydown', function (e) {
            if (coach.hidden) return;
            if (e.key === 'Escape') endCoach();
        });
    }

    function goStep(i) {
        if (i < 0) i = 0;
        if (i >= STEPS.length) return endCoach();
        const prev = STEPS[ci];
        if (prev && prev.leave && i !== ci) prev.leave();
        ci = i;
        advancing = false;
        const s = STEPS[ci];
        if (s.enter) s.enter();

        coach.querySelector('#coach-count').textContent = 'Langkah ' + (ci + 1) + ' dari ' + STEPS.length;
        coach.querySelector('#coach-title').textContent = s.title;
        coach.querySelector('#coach-text').textContent = s.text;
        const t = coach.querySelector('#coach-task');
        if (s.task) {
            t.className = 'coach-task';
            t.innerHTML = '<i class="fa-solid fa-hand-pointer"></i> ' + s.task.hint;
            t.style.display = '';
        } else {
            t.style.display = 'none';
        }
        const last = ci === STEPS.length - 1;
        coach.querySelector('#coach-next').textContent = s.next || (s.task ? 'Lewati langkah' : 'Lanjut');
        coach.querySelector('#coach-prev').style.visibility = ci === 0 ? 'hidden' : 'visible';
        coach.querySelector('#coach-skip').style.display = last ? 'none' : '';

        const target = s.sel ? s.sel() : null;
        if (target && target.scrollIntoView) target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        // Sembunyikan sorotan sampai animasi (mis. sidebar meluncur) selesai, agar posisinya tidak melompat
        const settle = s.settle || 0;
        const spotEl = coach.querySelector('#coach-spot');
        if (settle) spotEl.style.visibility = 'hidden';
        setTimeout(function () {
            spotEl.style.visibility = 'visible';
            position();
        }, settle || 30);
        if (!poll) poll = setInterval(position, 300);
    }

    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

    function position() {
        if (!coach || coach.hidden) return;
        const s = STEPS[ci];
        const card = coach.querySelector('#coach-card');
        const spot = coach.querySelector('#coach-spot');
        const block = coach.querySelector('#coach-block');
        const vw = window.innerWidth, vh = window.innerHeight;
        const cw = Math.min(344, vw - 24);
        card.style.width = cw + 'px';
        const ch = card.offsetHeight;
        const target = (!s.center && s.sel) ? s.sel() : null;

        if (!target) {
            block.style.display = 'block';
            spot.style.display = 'none';
            card.style.left = Math.round((vw - cw) / 2) + 'px';
            card.style.top = Math.round(Math.max(12, (vh - ch) / 2)) + 'px';
            return;
        }
        block.style.display = 'none';
        const r = target.getBoundingClientRect();
        const pad = 6;
        spot.style.display = 'block';
        spot.style.left = (r.left - pad) + 'px';
        spot.style.top = (r.top - pad) + 'px';
        spot.style.width = (r.width + pad * 2) + 'px';
        spot.style.height = (r.height + pad * 2) + 'px';

        const gap = 16;
        let left, top;
        if (r.bottom + gap + ch <= vh - 12) {
            top = r.bottom + gap; left = clamp(r.left + r.width / 2 - cw / 2, 12, vw - cw - 12);
        } else if (r.top - gap - ch >= 12) {
            top = r.top - gap - ch; left = clamp(r.left + r.width / 2 - cw / 2, 12, vw - cw - 12);
        } else if (r.left - gap - cw >= 12) {
            left = r.left - gap - cw; top = clamp(r.top, 12, vh - ch - 12);
        } else if (r.right + gap + cw <= vw - 12) {
            left = r.right + gap; top = clamp(r.top, 12, vh - ch - 12);
        } else {
            left = (vw - cw) / 2; top = vh - ch - 12;
        }
        card.style.left = Math.round(left) + 'px';
        card.style.top = Math.round(top) + 'px';
    }

    function startCoach() {
        if (!coach) buildCoach();
        coach.hidden = false;
        goStep(0);
    }

    function endCoach() {
        if (!coach) return;
        const prev = STEPS[ci];
        if (prev && prev.leave) prev.leave();
        coach.hidden = true;
        if (poll) { clearInterval(poll); poll = null; }
    }

    /* ---------- Mode latihan ---------- */
    function buildPill() {
        const pill = document.createElement('div');
        pill.className = 'demo-pill';
        pill.innerHTML = `
            <span class="demo-pill-text"><i class="fa-solid fa-flask"></i> Mode latihan</span>
            <button type="button" id="demo-guide" class="demo-pill-btn">Panduan</button>
            <button type="button" id="demo-exit" class="demo-pill-btn">Keluar</button>`;
        document.body.appendChild(pill);
        pill.querySelector('#demo-guide').onclick = startCoach;
        pill.querySelector('#demo-exit').onclick = exitAsk;
    }

    function leaveDemo() {
        location.href = location.pathname; // tanpa ?demo agar tidak langsung masuk latihan lagi
    }

    function exitAsk() {
        endCoach();
        Swal.fire({
            title: 'Keluar dari latihan?',
            text: 'Kamu akan kembali ke halaman masuk.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#059669',
            confirmButtonText: 'Keluar',
            cancelButtonText: 'Lanjut berlatih'
        }).then(function (res) { if (res.isConfirmed) leaveDemo(); });
    }

    function finish() {
        endCoach();
        Swal.fire({
            title: 'Akhiri latihan?',
            text: 'Kamu akan melihat ringkasan skor latihan.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#059669',
            confirmButtonText: 'Ya, akhiri',
            cancelButtonText: 'Lanjut berlatih'
        }).then(function (res) {
            if (!res.isConfirmed) return;
            const hasil = app.calculateResult();
            const label = { BENAR: 'Benar', SALAH: 'Salah', KOSONG: 'Kosong' };
            const rows = hasil.detail.map(function (d, i) {
                return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee"><span>Soal ' + (i + 1) + '</span><b>' + (label[d] || d) + '</b></div>';
            }).join('');
            Swal.fire({
                title: 'Latihan selesai',
                html: '<div style="font-size:2.5rem;font-weight:600;color:#059669;font-variant-numeric:tabular-nums">' + Math.round(hasil.skor) + '</div>' +
                    '<p style="margin:4px 0 12px;color:#525252">Ini skor latihan. Tidak ada data yang dikirim.</p>' +
                    '<div style="text-align:left;font-size:0.95rem">' + rows + '</div>',
                confirmButtonColor: '#059669',
                confirmButtonText: 'Kembali ke halaman masuk',
                showCancelButton: true,
                cancelButtonText: 'Coba lagi'
            }).then(function (r2) {
                if (r2.isConfirmed) leaveDemo();
                else startDemo(true);
            });
        });
    }

    function startDemo(restart) {
        if (!window.app || !app.renderSoal) {
            Swal.fire('Mohon tunggu', 'Sistem masih dimuat. Coba lagi sebentar.', 'info');
            return;
        }
        app.demoMode = true;
        app.currentPaket = JSON.parse(JSON.stringify(DEMO_PAKET));
        app.userData = { nama: 'Peserta Demo', email: 'demo@latihan', isAdmin: true };
        app.sessionId = null;
        app.answers = {};
        app.ragu = {};
        app.lastStimulusContent = null;
        app.isSubmitting = false;
        app.confirmSubmit = finish;
        app.logout = exitAsk;

        document.getElementById('disp-nama').innerText = 'Peserta Demo';
        document.getElementById('disp-mapel').innerText = DEMO_PAKET.mapel;
        const hint = document.querySelector('.autosave-hint');
        if (hint) hint.innerHTML = '<i class="fa-solid fa-flask"></i> Latihan, tidak disimpan';

        app.deadline = getServerTime() + DEMO_PAKET.waktu * 60 * 1000;
        app.renderSoal(0);
        app.updateGrid();
        app.startTimer();
        app.setFont(2);
        app.switchView('view-ujian');

        if (!document.querySelector('.demo-pill')) buildPill();
        setTimeout(startCoach, restart ? 200 : 450);
    }

    window.startDemo = startDemo;

    // Buka langsung lewat alamat ?demo (dan /demo yang mengarah ke sini)
    if (/[?&]demo(=|&|$)/.test(location.search)) {
        let tries = 0;
        const wait = setInterval(function () {
            tries++;
            if (window.app && app.renderSoal) {
                clearInterval(wait);
                if (localStorage.getItem('cbt_active_session')) return; // jangan ganggu ujian asli yang sedang berjalan
                startDemo();
            } else if (tries > 100) {
                clearInterval(wait);
            }
        }, 150);
    }
})();
