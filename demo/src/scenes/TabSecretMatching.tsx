import { useMemo } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { SampleBadge } from '../components/SampleBadge';
import { COLOR_PALETTE, PROJECT_CONFIG } from '../config';
import psiRaw from '../data/psiStreets.json';
import type { PsiData } from '../types';

const psiData = psiRaw as PsiData;

interface TabSecretMatchingProps {
  secretMode: boolean;
  onChangeSecretMode: (secret: boolean) => void;
}

export function TabSecretMatching({
  secretMode,
  onChangeSecretMode,
}: TabSecretMatchingProps) {
  const commonStreets = useMemo(() => {
    const setB = new Set(psiData.institutionB.streets);
    return psiData.institutionA.streets.filter((street) => setB.has(street));
  }, []);

  const commonSet = useMemo(() => new Set(commonStreets), [commonStreets]);

  return (
    <div className="flex flex-col gap-4">
      {/* Üst Başlık ve Görünüm Anahtarı */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
              Ek Sekme • Soru-Cevap İçin (Mevcut Caddelerde Plan Eşleştirme)
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Gizli Eşleştirme
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              Kurumlar yatırım planlarının tamamını rakiplerine açmadan yalnızca
              aynı yıl çakışan sokakları{' '}
              <strong>{PROJECT_CONFIG.coordinationCenterName}</strong>{' '}
              aracılığıyla görebilir.
            </p>
          </div>
          <SampleBadge />
        </div>

        {/* Görünüm seçici: Normal paylaşım vs Gizli eşleştirme */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeSecretMode(false)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                !secretMode
                  ? 'bg-[#D55E00] text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Normal paylaşım
            </button>
            <button
              type="button"
              onClick={() => onChangeSecretMode(true)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                secretMode
                  ? 'bg-[#0072B2] text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              Gizli eşleştirme
            </button>
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-extrabold ${
              secretMode
                ? 'border-[#009E73] bg-emerald-50 text-emerald-950'
                : 'border-orange-300 bg-orange-50 text-[#9a3412]'
            }`}
          >
            <ShieldCheck className="h-5 w-5 text-[#009E73]" aria-hidden="true" />
            <span>Ortak kazı fırsatı: {commonStreets.length} sokak</span>
          </div>
        </div>

        {/* Zorunlu açık simülasyon notu */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-950">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            Bu ekran mantığı gösteren bir simülasyondur, gerçek şifreleme yapmaz.
          </span>
        </div>
      </section>

      {/* İki Kurumun Gelecek Yıl Sokak Listeleri + Ortak Kesişim Özeti */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Kurum A */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLOR_PALETTE.water }}
              />
              <h2 className="text-sm font-extrabold text-slate-900">
                {psiData.institutionA.name}
              </h2>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              {psiData.institutionA.streets.length} sokak
            </span>
          </div>

          <ul className="space-y-2">
            {psiData.institutionA.streets.map((street, idx) => {
              const isCommon = commonSet.has(street);
              const isLocked = secretMode && !isCommon;

              return (
                <li
                  key={`a-${street}`}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    isCommon
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : isLocked
                        ? 'border-slate-200 bg-slate-100 text-slate-500'
                        : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isLocked ? (
                      <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    ) : isCommon ? (
                      <CheckCircle2
                        className="h-4 w-4 text-[#009E73]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-slate-400" />
                    )}
                    <span>
                      {isLocked ? `Kilitli sokak #${idx + 1}` : street}
                    </span>
                  </div>

                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isCommon
                        ? 'bg-[#009E73] text-white'
                        : isLocked
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-orange-100 text-[#9a3412]'
                    }`}
                  >
                    {isCommon ? 'Ortak' : isLocked ? 'Gizli' : 'Açıkta'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Orta Kesişim Sonucu */}
        <section className="flex flex-col justify-between rounded-2xl border-2 border-[#0072B2] bg-sky-50/60 p-5 shadow-sm lg:col-span-4">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
                Eşleştirme Sonucu
              </span>
              <SampleBadge />
            </div>

            <div className="rounded-xl border border-sky-200 bg-white p-4 text-center shadow-sm">
              <div className="text-xs font-semibold text-slate-500">
                Tespit Edilen Çakışma
              </div>
              <div className="mt-1 text-3xl font-extrabold tabular-nums text-[#009E73]">
                Ortak kazı fırsatı: {commonStreets.length} sokak
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                {secretMode
                  ? 'Yalnızca ortak 3 sokak açıldı; diğer 12 sokak kaydı gizli kaldı.'
                  : 'Normal paylaşımda her iki kurumun tüm 18 sokak kaydı açıkça görünür.'}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-xs font-bold uppercase text-slate-600">
                Birlikte Kazılabilecek Ortak Sokaklar
              </div>
              {commonStreets.map((street) => (
                <div
                  key={`common-${street}`}
                  className="flex items-center justify-between rounded-xl border border-emerald-300 bg-white px-3.5 py-2.5 text-sm font-bold text-emerald-950 shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#009E73]"
                      aria-hidden="true"
                    />
                    {street}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                    Tek ortak kazı
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
            <div className="font-bold text-slate-900">
              {secretMode
                ? 'Gizli eşleştirme avantajı'
                : 'Normal paylaşım sorunu'}
            </div>
            <p className="mt-1">
              {secretMode
                ? 'İki kurum yalnızca ortak kazı yapılabilecek 3 sokağı öğrenir; çakışmayan yatırım planları gizli kalır.'
                : 'Kurumlar tüm yıllık yatırım planlarını paylaşmak istemediği için koordinasyon çoğu zaman gerçekleşmez.'}
            </p>
          </div>
        </section>

        {/* Kurum B */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLOR_PALETTE.electricity }}
              />
              <h2 className="text-sm font-extrabold text-slate-900">
                {psiData.institutionB.name}
              </h2>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              {psiData.institutionB.streets.length} sokak
            </span>
          </div>

          <ul className="space-y-2">
            {psiData.institutionB.streets.map((street, idx) => {
              const isCommon = commonSet.has(street);
              const isLocked = secretMode && !isCommon;

              return (
                <li
                  key={`b-${street}`}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                    isCommon
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : isLocked
                        ? 'border-slate-200 bg-slate-100 text-slate-500'
                        : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isLocked ? (
                      <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    ) : isCommon ? (
                      <CheckCircle2
                        className="h-4 w-4 text-[#009E73]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-slate-400" />
                    )}
                    <span>
                      {isLocked ? `Kilitli sokak #${idx + 1}` : street}
                    </span>
                  </div>

                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isCommon
                        ? 'bg-[#009E73] text-white'
                        : isLocked
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-orange-100 text-[#9a3412]'
                    }`}
                  >
                    {isCommon ? 'Ortak' : isLocked ? 'Gizli' : 'Açıkta'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
