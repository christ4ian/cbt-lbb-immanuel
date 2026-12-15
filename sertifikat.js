// =========================================================================
// GENERATOR SERTIFIKAT LBB IMMANUEL — TOSKA GEOMETRIK 16:9 (PESERTA & TOP 5)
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

    window.bukaSertifikatCBT = function (opts) {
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

        const subtitleText = isJuara
            ? `Peraih Peringkat ${rank}`
            : 'Penghargaan &amp; Apresiasi';

        const subtitleStyle = isJuara
            ? 'background: linear-gradient(90deg, #7C5318, #C69749, #7C5318);'
            : '';

        const citationHtml = isJuara
            ? `Atas prestasi gemilang sebagai <strong>Peraih Peringkat ${rank}</strong> dalam kegiatan
               <span class="citation-highlight">${paketJudul}</span>
               yang diselenggarakan oleh <strong>LBB Immanuel</strong>.`
            : `Atas partisipasi aktif dan dedikasi sebagai <strong>Peserta</strong> dalam kegiatan
               <span class="citation-highlight">${paketJudul}</span>
               yang diselenggarakan oleh <strong>LBB Immanuel</strong>.`;

        const logoUrl = new URL('logo-immanuel.jpg', window.location.href).href;

        const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1280, initial-scale=1.0" />
  <title>Sertifikat ${isJuara ? 'Peringkat ' + rank : 'Peserta'} — ${nama}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Poppins:wght@300;400;500;600;700&family=Spline+Sans+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --toska-950: #002020; --toska-900: #003737; --toska-800: #004F4F;
      --toska-700: #006767; --toska-600: #008282; --toska-500: #2FA09F;
      --toska-400: #51BBBA; --toska-200: #8CF3F3; --toska-100: #D1F8F7;
      --surface: #F3FAF9; --ink-dark: #171D1C; --ink-muted: #3D4949;
      --gold-600: #9E7332; --gold-500: #C69749; --gold-300: #E5C88B;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @page { size: 1280px 720px; margin: 0; }
    body {
      background: #0F172A;
      font-family: 'Poppins', sans-serif;
      color: var(--ink-dark);
      -webkit-font-smoothing: antialiased;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      gap: 16px;
    }
    .print-toolbar {
      width: 1280px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #1E293B;
      color: #F8FAFC;
      padding: 12px 20px;
      border-radius: 12px;
      border: 1px solid #334155;
    }
    .print-toolbar button {
      background: #008282;
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 600;
      font-family: inherit;
      font-size: 14px;
      cursor: pointer;
    }
    .print-toolbar button:hover { background: #006767; }
    @media print {
      body { padding: 0; margin: 0; background: var(--toska-800); display: block; }
      .print-toolbar { display: none !important; }
    }
    .certificate-canvas {
      position: relative; width: 1280px; height: 720px;
      background: linear-gradient(135deg, var(--toska-950) 0%, var(--toska-700) 48%, var(--toska-600) 100%);
      padding: 24px; display: flex; align-items: center; justify-content: center; overflow: hidden;
    }
    .outer-geo { position: absolute; inset: 0; pointer-events: none; }
    .certificate-sheet {
      position: relative; width: 100%; height: 100%;
      background: radial-gradient(ellipse at 50% 48%, #FFFFFF 0%, var(--surface) 58%, #E2F4F3 100%);
      border-radius: 6px; overflow: hidden; display: flex; flex-direction: column;
      justify-content: space-between; padding: 36px 92px 34px 92px;
      box-shadow: 0 26px 60px rgba(0, 20, 20, 0.5), 0 0 0 2px rgba(229, 200, 139, 0.6);
    }
    .sheet-geo-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
    .inner-border-outer { position: absolute; inset: 14px; border: 2px solid var(--toska-600); pointer-events: none; z-index: 1; }
    .inner-border-inner { position: absolute; inset: 22px; border: 1.2px solid rgba(198, 151, 73, 0.72); pointer-events: none; z-index: 1; }
    .cert-header { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .logo-slot {
      display: flex; align-items: center; justify-content: center; gap: 16px;
      background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 130, 130, 0.22);
      padding: 8px 24px 8px 12px; border-radius: 14px; box-shadow: 0 6px 18px rgba(0, 79, 79, 0.08);
    }
    .logo-img { width: 64px; height: 64px; border-radius: 11px; object-fit: cover; border: 1.5px solid rgba(0, 130, 130, 0.28); }
    .org-title-wrap { display: flex; flex-direction: column; align-items: flex-start; }
    .org-name { font-size: 16px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--toska-900); line-height: 1.2; }
    .org-tagline { font-size: 10px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: var(--toska-600); }
    .cert-body { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .cert-title {
      font-family: 'Playfair Display', serif; font-size: 60px; font-weight: 800; letter-spacing: 0.16em;
      line-height: 1.02; color: var(--toska-900); text-transform: uppercase; text-shadow: 0 2px 0 rgba(255, 255, 255, 0.8);
    }
    .cert-subtitle {
      margin-top: 8px; display: inline-flex; align-items: center; gap: 10px;
      background: linear-gradient(90deg, var(--toska-900), var(--toska-600), var(--toska-900));
      color: #FFFFFF; padding: 6px 32px;
      clip-path: polygon(12px 0%, calc(100% - 12px) 0%, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0% 50%);
      font-size: 11.5px; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase;
      box-shadow: 0 6px 16px rgba(0, 79, 79, 0.22);
    }
    .geo-divider { margin: 16px 0 14px 0; display: flex; align-items: center; gap: 12px; width: 480px; }
    .geo-line { flex: 1; height: 1.5px; background: linear-gradient(90deg, transparent, var(--toska-500), var(--gold-500)); }
    .geo-line.right { background: linear-gradient(90deg, var(--gold-500), var(--toska-500), transparent); }
    .presented-to { font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--toska-700); margin-bottom: 4px; }
    .recipient-name {
      font-family: 'Playfair Display', serif; font-style: italic; font-size: 46px; font-weight: 700;
      line-height: 1.15; color: var(--toska-900); padding: 0 42px 8px 42px;
      border-bottom: 2px solid var(--toska-600); position: relative;
    }
    .recipient-name::after { content: ""; position: absolute; left: 20%; right: 20%; bottom: -5px; height: 1.5px; background: var(--gold-500); }
    .citation-text { margin-top: 16px; max-width: 780px; font-size: 13.5px; line-height: 1.68; color: var(--ink-muted); }
    .citation-highlight { display: block; margin: 4px 0; font-size: 17px; font-weight: 600; color: var(--toska-900); }
    .cert-footer { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 280px 1fr; align-items: center; gap: 20px; padding: 6px 24px 0 24px; }
    .footer-meta { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; background: rgba(255, 255, 255, 0.78); border-left: 3px solid var(--toska-600); padding: 8px 14px; border-radius: 0 6px 6px 0; }
    .meta-row { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--ink-muted); }
    .meta-key { font-weight: 600; color: var(--toska-800); text-transform: uppercase; letter-spacing: 0.08em; font-size: 10px; }
    .meta-val { font-family: 'Spline Sans Mono', monospace; font-size: 11px; color: var(--ink-dark); }
    .signatory-card {
      display: flex; flex-direction: column; align-items: center; text-align: center; padding: 10px 18px;
      background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(0, 130, 130, 0.25);
      border-top: 3px solid var(--toska-700); border-radius: 6px; box-shadow: 0 4px 14px rgba(0, 79, 79, 0.08);
    }
    .sig-label { font-size: 9.5px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-600); margin-bottom: 3px; }
    .sig-name { font-size: 15px; font-weight: 700; color: var(--toska-900); letter-spacing: 0.02em; }
    .sig-role { font-size: 11px; font-weight: 500; color: var(--toska-600); letter-spacing: 0.08em; text-transform: uppercase; margin-top: 1px; }
    .footer-seal {
      display: flex; align-items: center; justify-content: flex-end; gap: 12px; justify-self: end;
      background: rgba(255, 255, 255, 0.84); border-right: 3px solid var(--toska-600);
      padding: 7px 14px 7px 16px; border-radius: 6px 0 0 6px; margin-right: 28px; box-shadow: 0 4px 12px rgba(0, 79, 79, 0.06);
    }
    .seal-caption { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
    .seal-title { font-family: 'Spline Sans Mono', monospace; font-size: 10px; font-weight: 600; letter-spacing: 0.12em; color: var(--toska-800); text-transform: uppercase; }
    .seal-sub { font-size: 10px; color: var(--ink-muted); }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <div><strong>Sertifikat LBB Immanuel</strong> — Pilih "Simpan sebagai PDF" (Landscape, tanpa margin) saat mencetak.</div>
    <button onclick="window.print()">Unduh / Cetak PDF (16:9)</button>
  </div>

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
          <img class="logo-img" src="${logoUrl}" alt="Logo LBB Immanuel" />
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
  </div>
</body>
</html>`;

        const win = window.open('', '_blank', 'width=1320,height=820');
        if (!win) {
            if (window.Swal) {
                Swal.fire('Popup Diblokir', 'Izinkan popup di browser Anda untuk membuka & mencetak sertifikat.', 'warning');
            } else {
                alert('Izinkan popup di browser Anda untuk membuka sertifikat.');
            }
            return;
        }
        win.document.open();
        win.document.write(html);
        win.document.close();
    };
})();
