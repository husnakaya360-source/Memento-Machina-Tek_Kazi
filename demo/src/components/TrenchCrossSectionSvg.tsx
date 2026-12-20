import { COLOR_PALETTE } from '../config';

/**
 * Sahne 2 — Adım 4: "Kaldırım altı kesiti (temsili)" SVG diyagramı.
 * Hatların yan yana ve üst üste dizilişi ile gelecekteki hatlar için
 * önceden bırakılan boş yedek boruları gösterir.
 */
export function TrenchCrossSectionSvg() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900">
          Kaldırım altı kesiti (temsili)
        </h3>
        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200">
          Tek ortak hendek
        </span>
      </div>

      <svg
        viewBox="0 0 540 285"
        className="w-full h-auto rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label="Kaldırım altı ortak hendek kesiti: fiber, elektrik, doğalgaz, su, atık su ve gelecek için boş yedek borular"
      >
        {/* Yüzey üstü gökyüzü şeridi */}
        <rect x="0" y="0" width="540" height="44" fill="#f8fafc" />

        {/* Kaldırım (sol) ve Asfalt Yol (sağ) */}
        <rect x="0" y="44" width="355" height="20" fill="#cbd5e1" />
        <text
          x="175"
          y="58"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#1e293b"
        >
          KALDIRIM (Ortak Hendek Koridoru — 2,0 m)
        </text>

        <rect x="355" y="44" width="185" height="20" fill="#475569" />
        <line
          x1="370"
          y1="54"
          x2="525"
          y2="54"
          stroke="#f8fafc"
          strokeWidth="2"
          strokeDasharray="10 8"
        />
        <text
          x="448"
          y="36"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#334155"
        >
          ASFALT YOL (Bir daha kazılmaz)
        </text>

        {/* Zemin dolgu arka planı */}
        <rect x="0" y="64" width="540" height="221" fill="#f1ece1" />

        {/* Ortak hendek kesit kutusu */}
        <rect
          x="48"
          y="64"
          width="290"
          height="196"
          fill="#e7dfd0"
          stroke="#64748b"
          strokeWidth="2"
          strokeDasharray="6 4"
        />

        {/* Derinlik ölçüm ekseni (sol kenar) */}
        <line x1="28" y1="64" x2="28" y2="255" stroke="#475569" strokeWidth="1.5" />
        <text x="23" y="76" textAnchor="end" fontSize="10" fill="#475569">
          0
        </text>
        <text x="23" y="122" textAnchor="end" fontSize="10" fill="#475569">
          60 cm
        </text>
        <text x="23" y="176" textAnchor="end" fontSize="10" fill="#475569">
          120 cm
        </text>
        <text x="23" y="236" textAnchor="end" fontSize="10" fill="#475569">
          180 cm
        </text>

        {/* Uyarı şeridi (üst katman) */}
        <rect x="56" y="76" width="274" height="10" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
        <text x="193" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#854d0e">
          UYARI ŞERİDİ VE KORUMA BANDI
        </text>

        {/* 1. Sıra (üst, ~60 cm): Fiber + Elektrik + Boş yedek borular */}
        {/* İnternet / Fiber */}
        <g>
          <circle cx="96" cy="118" r="13" fill={COLOR_PALETTE.internet} stroke="#ffffff" strokeWidth="2" />
          <text x="96" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            F
          </text>
          <text x="96" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
            İnternet
          </text>
        </g>

        {/* Elektrik */}
        <g>
          <circle cx="166" cy="118" r="14" fill={COLOR_PALETTE.electricity} stroke="#ffffff" strokeWidth="2" />
          <text x="166" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            E
          </text>
          <text x="166" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
            Elektrik
          </text>
        </g>

        {/* Gelecek için boş yedek borular (2 adet) */}
        <g>
          <rect
            x="212"
            y="99"
            width="112"
            height="50"
            rx="6"
            fill="#ffffff"
            fillOpacity="0.85"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="244" cy="118" r="11" fill="#ffffff" stroke="#334155" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="290" cy="118" r="11" fill="#ffffff" stroke="#334155" strokeWidth="2" strokeDasharray="3 2" />
          <text x="268" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
            Boş yedek borular (2×)
          </text>
        </g>

        {/* 2. Sıra (orta, ~120 cm): Doğalgaz + İçme Suyu */}
        {/* Doğalgaz */}
        <g>
          <circle cx="116" cy="178" r="16" fill={COLOR_PALETTE.gas} stroke="#ffffff" strokeWidth="2" />
          <text x="116" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            DG
          </text>
          <text x="116" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
            Doğalgaz
          </text>
        </g>

        {/* İçme Suyu */}
        <g>
          <circle cx="236" cy="178" r="17" fill={COLOR_PALETTE.water} stroke="#ffffff" strokeWidth="2" />
          <text x="236" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            SU
          </text>
          <text x="236" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
            İçme Suyu
          </text>
        </g>

        {/* 3. Sıra (alt, ~180 cm): Atık Su Kanalı */}
        <g>
          <circle cx="178" cy="235" r="20" fill={COLOR_PALETTE.wastewater} stroke="#0f172a" strokeWidth="1.5" />
          <text x="178" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
            ATIK SU
          </text>
        </g>

        {/* Sağ tarafta açıklayıcı özet kutusu */}
        <g transform="translate(362, 78)">
          <rect width="166" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="12" y="22" fontSize="11" fontWeight="700" fill="#0f172a">
            Tasarım İlkeleri
          </text>
          <text x="12" y="44" fontSize="10" fill="#334155">
            • Güvenli yatay/düşey mesafe
          </text>
          <text x="12" y="64" fontSize="10" fill="#334155">
            • Atık su en altta (cazibeli)
          </text>
          <text x="12" y="84" fontSize="10" fill="#334155">
            • Her parsele önceden uç
          </text>
          <text x="12" y="104" fontSize="10" fill="#334155">
            • Yeni operatör için 2 boş boru
          </text>
          <rect x="12" y="122" width="142" height="42" rx="6" fill="#eff6ff" stroke="#93c5fd" />
          <text x="83" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0072B2">
            Gelecekte kazı gerekmez:
          </text>
          <text x="83" y="155" textAnchor="middle" fontSize="9.5" fill="#1e3a8a">
            Kablo boş borudan çekilir
          </text>
        </g>
      </svg>
    </div>
  );
}
