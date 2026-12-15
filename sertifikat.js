// =========================================================================
// GENERATOR SERTIFIKAT LBB IMMANUEL — TOSKA GEOMETRIK 16:9 (DIRECT PDF)
// =========================================================================
(function () {
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function formatTanggalIndo(dateObj) {
        return dateObj.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    function buatKodeSingkat(seed) {
        let hash = 0;
        const s = String(seed || 'LBB');
        for (let i = 0; i < s.length; i++) {
            hash = ((hash << 5) - hash) + s.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash).toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
    }

    function loadScriptOnce(src, checkFn) {
        if (checkFn()) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const existing = document.querySelector(`script[src="${src}"]`);
            if (existing) {
                existing.addEventListener('load', resolve);
                existing.addEventListener('error', reject);
                return;
            }
            const s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = () => reject(new Error('Gagal memuat library: ' + src));
            document.head.appendChild(s);
        });
    }

    function ensureCertFonts() {
        const href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Poppins:wght@300;400;500;600;700&family=Spline+Sans+Mono:wght@400;500;600&display=swap';
        if (!document.querySelector('link[data-lbb-cert-fonts]')) {
            const l = document.createElement('link');
            l.rel = 'stylesheet';
            l.href = href;
            l.setAttribute('data-lbb-cert-fonts', '1');
            document.head.appendChild(l);
        }
        return document.fonts ? document.fonts.ready : Promise.resolve();
    }

    function ensureCertStyles() {
        if (document.getElementById('lbb-cert-style')) return;
        const style = document.createElement('style');
        style.id = 'lbb-cert-style';
        style.textContent = `
          #lbb-cert-render-host {
            position: fixed; left: -99999px; top: 0; width: 1280px; height: 720px;
            overflow: hidden; z-index: -1; pointer-events: none;
            --toska-950: #002020; --toska-900: #003737; --toska-800: #004F4F;
            --toska-700: #006767; --toska-600: #008282; --toska-500: #2FA09F;
            --toska-400: #51BBBA; --toska-200: #8CF3F3; --toska-100: #D1F8F7;
            --surface: #F3FAF9; --ink-dark: #171D1C; --ink-muted: #3D4949;
            --gold-600: #9E7332; --gold-500: #C69749; --gold-300: #E5C88B;
            font-family: 'Poppins', sans-serif; color: #171D1C;
          }
          #lbb-cert-render-host * { box-sizing: border-box; margin: 0; padding: 0; }
          #lbb-cert-render-host .certificate-canvas {
            position: relative; width: 1280px; height: 720px;
            background: linear-gradient(135deg, #002020 0%, #006767 48%, #008282 100%);
            padding: 24px; display: flex; align-items: center; justify-content: center; overflow: hidden;
          }
          #lbb-cert-render-host .outer-geo { position: absolute; inset: 0; pointer-events: none; }
          #lbb-cert-render-host .certificate-sheet {
            position: relative; width: 100%; height: 100%;
            background: radial-gradient(ellipse at 50% 48%, #FFFFFF 0%, #F3FAF9 58%, #E2F4F3 100%);
            border-radius: 6px; overflow: hidden; display: flex; flex-direction: column;
            justify-content: space-between; padding: 36px 92px 34px 92px;
            box-shadow: 0 26px 60px rgba(0, 20, 20, 0.5), 0 0 0 2px rgba(229, 200, 139, 0.6);
          }
          #lbb-cert-render-host .sheet-geo-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
          #lbb-cert-render-host .inner-border-outer { position: absolute; inset: 14px; border: 2px solid #008282; pointer-events: none; z-index: 1; }
          #lbb-cert-render-host .inner-border-inner { position: absolute; inset: 22px; border: 1.2px solid rgba(198, 151, 73, 0.72); pointer-events: none; z-index: 1; }
          #lbb-cert-render-host .cert-header { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 6px; }
          #lbb-cert-render-host .logo-slot {
            display: flex; align-items: center; justify-content: center; gap: 16px;
            background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(0, 130, 130, 0.22);
            padding: 8px 24px 8px 12px; border-radius: 14px; box-shadow: 0 6px 18px rgba(0, 79, 79, 0.08);
          }
          #lbb-cert-render-host .logo-img { width: 64px; height: 64px; border-radius: 11px; object-fit: cover; border: 1.5px solid rgba(0, 130, 130, 0.28); }
          #lbb-cert-render-host .org-title-wrap { display: flex; flex-direction: column; align-items: flex-start; }
          #lbb-cert-render-host .org-name { font-size: 16px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #003737; line-height: 1.2; }
          #lbb-cert-render-host .org-tagline { font-size: 10px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: #008282; }
          #lbb-cert-render-host .cert-body { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; text-align: center; }
          #lbb-cert-render-host .cert-title {
            font-family: 'Playfair Display', serif; font-size: 60px; font-weight: 800; letter-spacing: 0.16em;
            line-height: 1.02; color: #003737; text-transform: uppercase; text-shadow: 0 2px 0 rgba(255, 255, 255, 0.8);
          }
          #lbb-cert-render-host .cert-subtitle {
            margin-top: 8px; display: inline-flex; align-items: center; gap: 10px;
            background: linear-gradient(90deg, #003737, #008282, #003737);
            color: #FFFFFF; padding: 7px 34px; border-radius: 999px;
            font-size: 11.5px; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase;
            box-shadow: 0 6px 16px rgba(0, 79, 79, 0.22);
          }
          #lbb-cert-render-host .geo-divider { margin: 16px 0 14px 0; display: flex; align-items: center; gap: 12px; width: 480px; }
          #lbb-cert-render-host .geo-line { flex: 1; height: 1.5px; background: linear-gradient(90deg, transparent, #2FA09F, #C69749); }
          #lbb-cert-render-host .geo-line.right { background: linear-gradient(90deg, #C69749, #2FA09F, transparent); }
          #lbb-cert-render-host .presented-to { font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #006767; margin-bottom: 4px; }
          #lbb-cert-render-host .recipient-name {
            font-family: 'Playfair Display', serif; font-style: italic; font-size: 46px; font-weight: 700;
            line-height: 1.15; color: #003737; padding: 0 42px 8px 42px;
            border-bottom: 2px solid #008282; position: relative;
          }
          #lbb-cert-render-host .citation-text { margin-top: 16px; max-width: 780px; font-size: 13.5px; line-height: 1.68; color: #3D4949; }
          #lbb-cert-render-host .citation-highlight { display: block; margin: 4px 0; font-size: 17px; font-weight: 600; color: #003737; }
          #lbb-cert-render-host .cert-footer { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 280px 1fr; align-items: center; gap: 20px; padding: 6px 24px 0 24px; }
          #lbb-cert-render-host .footer-meta { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; background: rgba(255, 255, 255, 0.82); border-left: 3px solid #008282; padding: 8px 14px; border-radius: 0 6px 6px 0; }
          #lbb-cert-render-host .meta-row { display: flex; align-items: center; gap: 8px; font-size: 11px; color: #3D4949; }
          #lbb-cert-render-host .meta-key { font-weight: 600; color: #004F4F; text-transform: uppercase; letter-spacing: 0.08em; font-size: 10px; }
          #lbb-cert-render-host .meta-val { font-family: 'Spline Sans Mono', monospace; font-size: 11px; color: #171D1C; }
          #lbb-cert-render-host .signatory-card {
            display: flex; flex-direction: column; align-items: center; text-align: center; padding: 10px 18px;
            background: rgba(255, 255, 255, 0.88); border: 1px solid rgba(0, 130, 130, 0.25);
            border-top: 3px solid #006767; border-radius: 6px; box-shadow: 0 4px 14px rgba(0, 79, 79, 0.08);
          }
          #lbb-cert-render-host .sig-label { font-size: 9.5px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #9E7332; margin-bottom: 3px; }
          #lbb-cert-render-host .sig-name { font-size: 15px; font-weight: 700; color: #003737; letter-spacing: 0.02em; }
          #lbb-cert-render-host .sig-role { font-size: 11px; font-weight: 500; color: #008282; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 1px; }
          #lbb-cert-render-host .footer-seal {
            display: flex; align-items: center; justify-content: flex-end; gap: 12px; justify-self: end;
            background: rgba(255, 255, 255, 0.86); border-right: 3px solid #008282;
            padding: 7px 14px 7px 16px; border-radius: 6px 0 0 6px; margin-right: 28px; box-shadow: 0 4px 12px rgba(0, 79, 79, 0.06);
          }
          #lbb-cert-render-host .seal-caption { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
          #lbb-cert-render-host .seal-title { font-family: 'Spline Sans Mono', monospace; font-size: 10px; font-weight: 600; letter-spacing: 0.12em; color: #004F4F; text-transform: uppercase; }
          #lbb-cert-render-host .seal-sub { font-size: 10px; color: #3D4949; }
        `;
        document.head.appendChild(style);
    }

    window.bukaSertifikatCBT = async function (opts) {
        if (window.Swal) {
            Swal.fire({
                title: 'Menyiapkan Sertifikat PDF...',
                text: 'Mohon tunggu sebentar, sedang merender desain 16:9 resolusi tinggi.',
                allowOutsideClick: false,
                didOpen: () => Swal.showLoading()
            });
        }

        try {
            await Promise.all([
                loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => typeof window.html2canvas === 'function'),
                loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => !!(window.jspdf && window.jspdf.jsPDF)),
                ensureCertFonts()
            ]);
            ensureCertStyles();

            const nama = escapeHtml(opts.nama || 'Peserta');
            const paketJudul = escapeHtml(opts.paketJudul || 'Try Out LBB Immanuel');
            const paketId = String(opts.paketId || 'TO').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 18) || 'TO';
            const isJuara = opts.mode === 'juara' && Number(opts.rank) >= 1 && Number(opts.rank) <= 5;
            const rank = Number(opts.rank) || 0;

            const now = new Date();
            const tahun = now.getFullYear();
            const tanggalTerbit = formatTanggalIndo(now);
            const noSertifikat = isJuara
                ? `LBB-IMM/${tahun}/${paketId}/TOP${rank}`
                : `LBB-IMM/${tahun}/${paketId}/${buatKodeSingkat(opts.sessionId || nama)}`;

            const subtitleText = isJuara ? `Peraih Peringkat ${rank}` : 'Penghargaan &amp; Apresiasi';
            const subtitleStyle = isJuara ? 'background: linear-gradient(90deg, #7C5318, #C69749, #7C5318);' : '';
            const citationHtml = isJuara
                ? `Atas prestasi gemilang sebagai <strong>Peraih Peringkat ${rank}</strong> dalam kegiatan
                   <span class="citation-highlight">${paketJudul}</span>
                   yang diselenggarakan oleh <strong>LBB Immanuel</strong>.`
                : `Atas partisipasi aktif dan dedikasi sebagai <strong>Peserta</strong> dalam kegiatan
                   <span class="citation-highlight">${paketJudul}</span>
                   yang diselenggarakan oleh <strong>LBB Immanuel</strong>.`;

            const logoUrl = new URL('logo-immanuel.jpg', window.location.href).href;

            let host = document.getElementById('lbb-cert-render-host');
            if (host) host.remove();
            host = document.createElement('div');
            host.id = 'lbb-cert-render-host';
            host.innerHTML = `
  <div class="certificate-canvas">
    <svg class="outer-geo" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="outer-hex" width="52" height="52" patternUnits="userSpaceOnUse">
          <polygon points="26,2 48,14 48,38 26,50 4,38 4,14" stroke="#8CF3F3" stroke-opacity="0.24" stroke-width="0.9" fill="none" />
          <polygon points="26,11 39,18 39,34 26,41 13,34 13,18" stroke="#E5C88B" stroke-opacity="0.18" stroke-width="0.7" fill="none" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill="url(#outer-hex)" />
      <polygon points="0,0 240,0 0,240" fill="#002020" fill-opacity="0.6" />
      <polygon points="1280,0 1040,0 1280,240" fill="#002020" fill-opacity="0.6" />
      <polygon points="0,720 240,720 0,480" fill="#002020" fill-opacity="0.6" />
      <polygon points="1280,720 1040,720 1280,480" fill="#002020" fill-opacity="0.6" />
    </svg>

    <div class="certificate-sheet">
      <svg class="sheet-geo-bg" viewBox="0 0 1232 672" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="inner-geo-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 0L44 22L22 44L0 22Z" stroke="#008282" stroke-opacity="0.11" stroke-width="0.85" />
            <polygon points="22,12 32,22 22,32 12,22" stroke="#C69749" stroke-opacity="0.11" stroke-width="0.6" fill="none" />
          </pattern>
        </defs>
        <rect width="1232" height="672" fill="url(#inner-geo-grid)" />
        <g transform="translate(616, 336)" opacity="0.13" stroke="#006767">
          <polygon points="0,-240 208,-120 208,120 0,240 -208,120 -208,-120" stroke-width="1.4" />
          <polygon points="0,-240 208,-120 208,120 0,240 -208,120 -208,-120" transform="rotate(30)" stroke-width="1.1" stroke="#C69749" />
          <polygon points="0,-185 160,-92 160,92 0,185 -160,92 -160,-92" stroke-width="1.2" />
          <polygon points="0,-185 160,-92 160,92 0,185 -160,92 -160,-92" transform="rotate(30)" stroke-width="1" />
          <circle cx="0" cy="0" r="212" stroke-width="1" stroke-dasharray="5 5" />
          <circle cx="0" cy="0" r="145" stroke-width="1.2" />
          <circle cx="0" cy="0" r="95" stroke-width="0.9" stroke="#C69749" />
        </g>
        <polygon points="180,0 1052,0 990,26 242,26" fill="#006767" fill-opacity="0.12" />
        <polygon points="180,672 1052,672 990,646 242,646" fill="#006767" fill-opacity="0.12" />
        <g opacity="0.85">
          <polygon points="0,256 32,336 0,416" fill="#004F4F" />
          <polygon points="0,286 20,336 0,386" fill="#2FA09F" />
          <polygon points="32,336 48,318 48,354" fill="#C69749" fill-opacity="0.7" />
        </g>
        <g transform="translate(1232,0) scale(-1,1)" opacity="0.85">
          <polygon points="0,256 32,336 0,416" fill="#004F4F" />
          <polygon points="0,286 20,336 0,386" fill="#2FA09F" />
          <polygon points="32,336 48,318 48,354" fill="#C69749" fill-opacity="0.7" />
        </g>
        <g>
          <polygon points="0,0 245,0 135,92 0,185" fill="#004F4F" />
          <polygon points="0,0 148,0 72,72 0,120" fill="#003737" />
          <polygon points="148,0 245,0 185,56 135,92" fill="#008282" />
          <polygon points="0,120 72,72 135,92 0,185" fill="#2FA09F" />
          <polygon points="135,92 185,56 204,114" fill="#51BBBA" fill-opacity="0.88" />
          <polygon points="72,72 135,92 92,140" fill="#006767" fill-opacity="0.8" />
          <polyline points="248,12 142,98 12,190" stroke="#C69749" stroke-width="1.8" fill="none" />
          <polygon points="142,93 148,98 142,103 136,98" fill="#E5C88B" />
        </g>
        <g transform="translate(1232,0) scale(-1,1)">
          <polygon points="0,0 245,0 135,92 0,185" fill="#004F4F" />
          <polygon points="0,0 148,0 72,72 0,120" fill="#003737" />
          <polygon points="148,0 245,0 185,56 135,92" fill="#008282" />
          <polygon points="0,120 72,72 135,92 0,185" fill="#2FA09F" />
          <polygon points="135,92 185,56 204,114" fill="#51BBBA" fill-opacity="0.88" />
          <polygon points="72,72 135,92 92,140" fill="#006767" fill-opacity="0.8" />
          <polyline points="248,12 142,98 12,190" stroke="#C69749" stroke-width="1.8" fill="none" />
          <polygon points="142,93 148,98 142,103 136,98" fill="#E5C88B" />
        </g>
        <g transform="translate(0,672) scale(1,-1)">
          <polygon points="0,0 245,0 135,92 0,185" fill="#004F4F" />
          <polygon points="0,0 148,0 72,72 0,120" fill="#003737" />
          <polygon points="148,0 245,0 185,56 135,92" fill="#008282" />
          <polygon points="0,120 72,72 135,92 0,185" fill="#2FA09F" />
          <polygon points="135,92 185,56 204,114" fill="#51BBBA" fill-opacity="0.88" />
          <polygon points="72,72 135,92 92,140" fill="#006767" fill-opacity="0.8" />
          <polyline points="248,12 142,98 12,190" stroke="#C69749" stroke-width="1.8" fill="none" />
          <polygon points="142,93 148,98 142,103 136,98" fill="#E5C88B" />
        </g>
        <g transform="translate(1232,672) scale(-1,-1)">
          <polygon points="0,0 245,0 135,92 0,185" fill="#004F4F" />
          <polygon points="0,0 148,0 72,72 0,120" fill="#003737" />
          <polygon points="148,0 245,0 185,56 135,92" fill="#008282" />
          <polygon points="0,120 72,72 135,92 0,185" fill="#2FA09F" />
          <polygon points="135,92 185,56 204,114" fill="#51BBBA" fill-opacity="0.88" />
          <polygon points="72,72 135,92 92,140" fill="#006767" fill-opacity="0.8" />
          <polyline points="248,12 142,98 12,190" stroke="#C69749" stroke-width="1.8" fill="none" />
          <polygon points="142,93 148,98 142,103 136,98" fill="#E5C88B" />
        </g>
        <polygon points="526,0 706,0 616,24" fill="#008282" />
        <polygon points="558,0 674,0 616,14" fill="#C69749" />
        <polygon points="526,672 706,672 616,648" fill="#008282" />
        <polygon points="558,672 674,672 616,658" fill="#C69749" />
      </svg>

      <div class="inner-border-outer"></div>
      <div class="inner-border-inner"></div>

      <header class="cert-header">
        <div class="logo-slot">
          <img class="logo-img" src="${logoUrl}" alt="Logo LBB Immanuel" crossorigin="anonymous" />
          <div class="org-title-wrap">
            <span class="org-name">LBB Immanuel</span>
            <span class="org-tagline">Lembaga Bimbingan Belajar</span>
          </div>
        </div>
      </header>

      <main class="cert-body">
        <h1 class="cert-title">Sertifikat</h1>
        <div class="cert-subtitle" style="${subtitleStyle}">${subtitleText}</div>

        <div class="geo-divider">
          <div class="geo-line"></div>
          <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
            <polygon points="14,0 21,8 14,16 7,8" fill="#008282" />
            <polygon points="14,3 17,8 14,13 11,8" fill="#E5C88B" />
            <polygon points="0,8 5,5 5,11" fill="#2FA09F" />
            <polygon points="28,8 23,5 23,11" fill="#2FA09F" />
          </svg>
          <div class="geo-line right"></div>
        </div>

        <p class="presented-to">Diberikan dengan bangga kepada</p>
        <h2 class="recipient-name">${nama}</h2>

        <p class="citation-text">${citationHtml}</p>
      </main>

      <footer class="cert-footer">
        <div class="footer-meta">
          <div class="meta-row">
            <span class="meta-key">No. Sertifikat</span>
            <span class="meta-val">${noSertifikat}</span>
          </div>
          <div class="meta-row">
            <span class="meta-key">Diterbitkan</span>
            <span class="meta-val">${tanggalTerbit}</span>
          </div>
        </div>

        <div class="signatory-card">
          <span class="sig-label">Diberikan Oleh</span>
          <div class="sig-name">Go Andy Purnomo</div>
          <div class="sig-role">Founder LBB Immanuel</div>
        </div>

        <div class="footer-seal">
          <div class="seal-caption">
            <span class="seal-title">Terverifikasi</span>
            <span class="seal-sub">Dokumen Resmi</span>
          </div>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <polygon points="22,2 27,8 35,7 36,15 42,22 36,29 35,37 27,36 22,42 17,36 9,37 8,29 2,22 8,15 9,7 17,8" fill="#006767" stroke="#C69749" stroke-width="1.3" />
            <polygon points="22,8 34,15 34,29 22,36 10,29 10,15" fill="#003737" stroke="#8CF3F3" stroke-width="0.9" />
            <path d="M17 22L20.5 25.5L27.5 18" stroke="#E5C88B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </footer>
    </div>
  </div>`;
            document.body.appendChild(host);

            // Tunggu gambar logo selesai termuat
            const imgEl = host.querySelector('.logo-img');
            if (imgEl && !imgEl.complete) {
                await new Promise(resolve => {
                    imgEl.onload = resolve;
                    imgEl.onerror = resolve;
                });
            }

            const canvas = await window.html2canvas(host.querySelector('.certificate-canvas'), {
                width: 1280,
                height: 720,
                scale: 2,
                useCORS: true,
                backgroundColor: '#004F4F'
            });

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [1280, 720],
                hotfixes: ['px_scaling']
            });

            const imgData = canvas.toDataURL('image/jpeg', 0.96);
            doc.addImage(imgData, 'JPEG', 0, 0, 1280, 720);

            const safeNama = String(opts.nama || 'Peserta').trim().replace(/[^a-zA-Z0-9]+/g, '_');
            const fileName = isJuara
                ? `Sertifikat_Peringkat_${rank}_${safeNama}.pdf`
                : `Sertifikat_Peserta_${safeNama}.pdf`;

            doc.save(fileName);
            host.remove();
            if (window.Swal) Swal.close();
        } catch (err) {
            console.error('Gagal merender sertifikat:', err);
            const host = document.getElementById('lbb-cert-render-host');
            if (host) host.remove();
            if (window.Swal) {
                Swal.fire('Gagal Membuat Sertifikat', err.message || 'Terjadi kesalahan saat merender PDF.', 'error');
            }
        }
    };
})();
