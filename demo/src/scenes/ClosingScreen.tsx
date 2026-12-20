import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { SampleBadge } from '../components/SampleBadge';
import { PROJECT_CONFIG } from '../config';
import { formatThousandTL } from '../lib/format';
import type { ComparisonResult, TaxiRuleResult } from '../types';

interface ClosingScreenProps {
  comparisonResult: ComparisonResult;
  taxiResult: TaxiRuleResult;
  onResetAll: () => void;
}

export function ClosingScreen({
  comparisonResult,
  taxiResult,
  onResetAll,
}: ClosingScreenProps) {
  return (
    <section className="flex flex-1 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-12">
      {/* Üst kimlik rozeti */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-bold text-[#0072B2]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>
            {PROJECT_CONFIG.projectName} • {PROJECT_CONFIG.locationLabel}
          </span>
        </div>
        <SampleBadge />
      </div>

      {/* Büyük ana başlık ve 3 özet sayı */}
      <div className="my-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Önce altyapı, sonra bina.
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 lg:text-lg">
          {PROJECT_CONFIG.coordinationCenterName} ile yeni mahallelerde tek
          seferlik ortak kazı, mevcut caddelerde adil maliyet paylaşımı.
        </p>

        {/* Sahne 2 ve 3'ten gelen 3 büyük özet metrik */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Metrik 1: Kazı sayısı (bugün -> model) */}
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-6 text-left shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
              5 Yıllık Kazı Sayısı (Sahne 2)
            </div>
            <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl font-extrabold text-[#D55E00] line-through decoration-2">
                {comparisonResult.today.excavations}
              </span>
              <ArrowRight
                className="h-6 w-6 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <span className="text-5xl font-extrabold text-[#009E73]">
                {comparisonResult.model.excavations}
              </span>
              <span className="text-base font-bold text-slate-700">kazı</span>
            </div>
            <p className="mt-3 text-xs font-medium text-slate-600">
              Bugünkü dağınık yöntemden tek ortak kazıya geçiş (
              {comparisonResult.savings.excavationsSaved} kazı daha az).
            </p>
          </div>

          {/* Metrik 2: Kapalı şerit-gün (bugün -> model) */}
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-6 text-left shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
              Kapalı Şerit-Gün (Sahne 2)
            </div>
            <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl font-extrabold text-[#D55E00] line-through decoration-2">
                {comparisonResult.today.laneDays}
              </span>
              <ArrowRight
                className="h-6 w-6 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <span className="text-5xl font-extrabold text-[#009E73]">
                {comparisonResult.model.laneDays}
              </span>
              <span className="text-base font-bold text-slate-700">
                şerit-gün
              </span>
            </div>
            <p className="mt-3 text-xs font-medium text-slate-600">
              Trafiğe kapalı yol süresinde{' '}
              {comparisonResult.savings.laneDaysSaved} şerit-gün kazanım.
            </p>
          </div>

          {/* Metrik 3: Taksi kuralı tasarrufu */}
          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 p-6 text-left shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#009E73]">
              Taksi Kuralı Tasarrufu (Sahne 3)
            </div>
            <div className="mt-3 flex items-baseline gap-2 tabular-nums">
              <span className="text-5xl font-extrabold text-[#009E73]">
                {formatThousandTL(taxiResult.totalSavings)}
              </span>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#009E73]"
                aria-hidden="true"
              />
              Ayrı kazı ({formatThousandTL(taxiResult.totalSoloCost)}) yerine
              ortak kazı ({formatThousandTL(taxiResult.totalSharedCost)}).
            </p>
          </div>
        </div>
      </div>

      {/* Alt satır ve sıfırlama */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="text-sm font-semibold text-slate-500">
          Tüm sayılar örnek senaryodur.
        </p>

        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Sunumu başa al (R)
        </button>
      </div>
    </section>
  );
}
