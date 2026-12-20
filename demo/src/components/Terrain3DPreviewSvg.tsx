import { COLOR_PALETTE, PROJECT_CONFIG } from '../config';

/**
 * Sahne 2 — Adım 1: "Bölgenin 3B modeli (temsili)" izometrik arazi önizlemesi.
 * Three.js gibi ağır bir 3B motoru kurmadan eğim, kot ve dere yatağı topografyasını gösterir.
 */
export function Terrain3DPreviewSvg() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-900">
          Bölgenin 3B modeli (temsili)
        </span>
        <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600">
          300 m × 250 m
        </span>
      </div>

      <svg
        viewBox="0 0 460 205"
        className="w-full h-auto rounded-lg border border-slate-200 bg-gradient-to-b from-sky-50 to-slate-100"
        role="img"
        aria-label="Bölgenin temsili 3B arazi ve kot modeli"
      >
        {/* İzometrik arazi üst yüzeyi */}
        <polygon
          points="70,74 265,30 415,82 220,148"
          fill="#d9ead3"
          stroke="#0072B2"
          strokeWidth="2.5"
        />

        {/* Doğu kenardaki düşük kotlu dere yatağı bandı */}
        <polygon
          points="305,44 415,82 342,107 242,66"
          fill="#fde6d8"
          fillOpacity="0.9"
        />
        <path
          d="M 326 52 Q 340 72 325 84 T 308 118"
          fill="none"
          stroke="#0284c7"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Temsili eşyükselti (izohips) eğrileri */}
        <path
          d="M 110 82 Q 185 62 248 64"
          fill="none"
          stroke="#009E73"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <path
          d="M 145 102 Q 225 78 290 80"
          fill="none"
          stroke="#009E73"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <path
          d="M 184 124 Q 262 98 326 98"
          fill="none"
          stroke="#E69F00"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />

        {/* Arazi blok derinliği (sol ve sağ yan duvarlar) */}
        <polygon
          points="70,74 220,148 220,174 70,100"
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth="1.2"
        />
        <polygon
          points="220,148 415,82 415,108 220,174"
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="1.2"
        />

        {/* Kot etiketleri */}
        <g>
          <circle cx="132" cy="70" r="4" fill={COLOR_PALETTE.soilSuitable} />
          <text x="140" y="68" fontSize="10.5" fontWeight="700" fill="#0f172a">
            +842 m (Batı yüksek kot)
          </text>
        </g>
        <g>
          <circle cx="332" cy="84" r="4" fill={COLOR_PALETTE.soilUnsuitable} />
          <text x="342" y="88" fontSize="10.5" fontWeight="700" fill="#9a3412">
            +826 m (Dere)
          </text>
        </g>

        {/* Alt bilgi */}
        <text x="16" y="193" fontSize="10" fontWeight="600" fill="#475569">
          {PROJECT_CONFIG.locationLabel} — Eğim analizi ve yüzey drenaj yönü (temsili)
        </text>
      </svg>
    </div>
  );
}
