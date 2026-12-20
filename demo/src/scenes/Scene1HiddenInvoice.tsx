import { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Cloud,
  Fuel,
  Layers,
  Play,
  Receipt,
  RotateCcw,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { SampleBadge } from '../components/SampleBadge';
import {
  DEFAULT_HIDDEN_INVOICE_INPUTS,
  SEPARATE_UTILITIES_COUNT,
} from '../config';
import { formatCurrencyTL, formatNumberTR } from '../lib/format';
import { calculateHiddenInvoice } from '../lib/hiddenInvoice';
import type { HiddenInvoiceInputs } from '../types';

interface Scene1HiddenInvoiceProps {
  inputs: HiddenInvoiceInputs;
  fourUtilitiesMode: boolean;
  onChangeInputs: (next: HiddenInvoiceInputs) => void;
  onToggleFourUtilities: () => void;
  onResetInputs: () => void;
}

/**
 * 0..1 arası genel animasyon ilerlemesinden belirli bir fatura satırı için
 * kademeli (tek tek dolan) 0..1 oran üretir.
 */
function lineProgress(overall: number, lineIndex: number, totalLines: number): number {
  const start = lineIndex / (totalLines + 0.8);
  const span = 1.6 / (totalLines + 0.8);
  const raw = (overall - start) / span;
  const clamped = Math.max(0, Math.min(1, raw));
  // Yumuşak bitiş (ease-out cubic)
  return 1 - Math.pow(1 - clamped, 3);
}

export function Scene1HiddenInvoice({
  inputs,
  fourUtilitiesMode,
  onChangeInputs,
  onToggleFourUtilities,
  onResetInputs,
}: Scene1HiddenInvoiceProps) {
  const [showAssumptions, setShowAssumptions] = useState<boolean>(false);
  const [animProgress, setAnimProgress] = useState<number>(0);
  const [replayKey, setReplayKey] = useState<number>(0);

  const excavationCount = fourUtilitiesMode ? SEPARATE_UTILITIES_COUNT : 1;

  const result = useMemo(
    () => calculateHiddenInvoice(inputs, excavationCount),
    [inputs, excavationCount],
  );

  // Fatura satırlarını sırayla dolduran deterministik sayaç animasyonu (~1,7 sn)
  useEffect(() => {
    setAnimProgress(0);
    const durationMs = 1700;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      setAnimProgress(ratio);
      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [fourUtilitiesMode, replayKey]);

  const pVisible = lineProgress(animProgress, 0, 6);
  const pHours = lineProgress(animProgress, 1, 6);
  const pTimeVal = lineProgress(animProgress, 2, 6);
  const pFuelL = lineProgress(animProgress, 3, 6);
  const pFuelCost = lineProgress(animProgress, 4, 6);
  const pCo2 = lineProgress(animProgress, 5, 6);

  const hiddenToVisibleRatio =
    result.visibleCostTL > 0
      ? result.hiddenTotalTL / result.visibleCostTL
      : 0;

  const updateField = <K extends keyof HiddenInvoiceInputs>(
    key: K,
    value: HiddenInvoiceInputs[K],
  ) => {
    onChangeInputs({ ...inputs, [key]: value });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Üst Örnek Kazı Kartı ve "4 kurum ayrı ayrı kazarsa" Eylem Çubuğu */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
              Sahne 1 • Sorunun Gerçek Boyutu
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Görünmeyen Fatura
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Bir cadde kazıldığında belediyenin bütçede gördüğü asfalt bedeli
              buzdağının yalnızca ucudur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SampleBadge />
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Sayacı oynat
            </button>
            <button
              type="button"
              onClick={() => setShowAssumptions((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                showAssumptions
                  ? 'border-[#0072B2] bg-sky-50 text-[#0072B2]'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Varsayımlar
            </button>
          </div>
        </div>

        {/* Örnek Kazı Özet Kartı */}
        <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-slate-500">Cadde</div>
            <div className="mt-0.5 text-sm font-extrabold text-slate-900">
              {inputs.streetName}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-slate-500">
              Kazıyı yapan kurum
            </div>
            <div className="mt-0.5 text-sm font-extrabold text-slate-900">
              {fourUtilitiesMode
                ? '4 kurum ayrı ayrı (Su, Doğalgaz, Elektrik, İnternet)'
                : inputs.institutionName}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs font-semibold text-slate-500">
              Toplam süre
            </div>
            <div className="mt-0.5 text-sm font-extrabold tabular-nums text-[#D55E00]">
              {result.totalDays} gün{' '}
              {fourUtilitiesMode && (
                <span className="text-xs font-semibold text-slate-500">
                  (4 × {inputs.days} gün)
                </span>
              )}
            </div>
          </div>

          <div className="flex md:col-span-4 md:justify-end">
            <button
              type="button"
              onClick={onToggleFourUtilities}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-all md:w-auto ${
                fourUtilitiesMode
                  ? 'border-2 border-[#0072B2] bg-white text-[#0072B2] hover:bg-sky-50'
                  : 'bg-[#D55E00] text-white hover:bg-[#b54f00]'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              {fourUtilitiesMode
                ? 'Tek kurum kazısına dön'
                : 'Bu caddeyi 4 kurum ayrı ayrı kazarsa'}
            </button>
          </div>
        </div>

        {/* Açılır / Kapanır Varsayımlar Paneli */}
        {showAssumptions && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wide text-[#0072B2]">
                Hesaplama Varsayımları (Tüm Girdiler Canlı Güncellenir)
              </div>
              <button
                type="button"
                onClick={onResetInputs}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 underline hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Varsayılanlara dön
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Kazı süresi (gün)
                </span>
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={inputs.days}
                  onChange={(e) =>
                    updateField('days', Math.max(1, Number(e.target.value) || 0))
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Görünen maliyet (TL)
                </span>
                <input
                  type="number"
                  min={0}
                  step={25000}
                  value={inputs.visibleCostTL}
                  onChange={(e) =>
                    updateField(
                      'visibleCostTL',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Günlük araç sayısı
                </span>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={inputs.dailyVehicles}
                  onChange={(e) =>
                    updateField(
                      'dailyVehicles',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Ek gecikme (dk/araç)
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={inputs.extraDelayMinutes}
                  onChange={(e) =>
                    updateField(
                      'extraDelayMinutes',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  1 araç-saat değeri (TL)
                </span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={inputs.valueOfHourTL}
                  onChange={(e) =>
                    updateField(
                      'valueOfHourTL',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Ek yakıt (L/araç)
                </span>
                <input
                  type="number"
                  min={0}
                  step={0.02}
                  value={inputs.extraFuelPerVehicleL}
                  onChange={(e) =>
                    updateField(
                      'extraFuelPerVehicleL',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  Yakıt fiyatı (TL/L)
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={inputs.fuelPricePerL_TL}
                  onChange={(e) =>
                    updateField(
                      'fuelPricePerL_TL',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-700">
                  CO₂ katsayısı (kg/L)
                </span>
                <input
                  type="number"
                  min={0}
                  step={0.05}
                  value={inputs.co2KgPerL}
                  onChange={(e) =>
                    updateField(
                      'co2KgPerL',
                      Math.max(0, Number(e.target.value) || 0),
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold tabular-nums"
                />
              </label>
            </div>
          </div>
        )}
      </section>

      {/* İki Sütunlu Fatura: Solda Görünen Fatura, Sağda Görünmeyen Fatura */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SOLDA: GÖRÜNEN FATURA */}
        <section className="flex flex-col justify-between rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-slate-600" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Görünen Fatura
                </h2>
              </div>
              <SampleBadge />
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Sadece doğrudan kazı işçiliği, dolgu ve asfalt yama onarımının
              bütçeye yansıyan tutarı:
            </p>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-600">
                <span>
                  Kazı ve asfalt onarımı ({result.excavationCount} kazı)
                </span>
                <span className="tabular-nums text-xs text-slate-500">
                  {result.totalDays} gün
                </span>
              </div>
              <div className="mt-3 text-4xl font-extrabold tabular-nums text-slate-900">
                {formatCurrencyTL(result.visibleCostTL * pVisible)}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-slate-700">
            <div className="font-bold text-[#0072B2]">
              Görünmeyen fatura, görünen faturanın yaklaşık{' '}
              <span className="text-base tabular-nums">
                {hiddenToVisibleRatio.toFixed(1).replace('.', ',')} katı
              </span>
              .
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {fourUtilitiesMode
                ? '4 kurum aynı caddeyi farklı aylarda ayrı ayrı kazdığında hem asfalt hem trafik faturası dörde katlanır.'
                : 'Aynı caddeyi su, doğalgaz, elektrik ve internet ayrı ayrı kazdığında bu tablo 4 kez tekrarlanır.'}
            </p>
          </div>
        </section>

        {/* SAĞDA: GÖRÜNMEYEN FATURA (Fatura satırları tek tek dolar) */}
        <section className="flex flex-col justify-between rounded-2xl border-2 border-[#D55E00] bg-white p-6 shadow-sm lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-orange-200 pb-3">
              <div className="flex items-center gap-2">
                <Receipt
                  className="h-5 w-5 text-[#D55E00]"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-extrabold text-[#9a3412]">
                  Görünmeyen Fatura (Şehre ve Vatandaşa Yansıyan)
                </h2>
              </div>
              <SampleBadge />
            </div>

            {/* 5 zorunlu fatura satırı */}
            <div className="mt-4 divide-y divide-dashed divide-slate-300 font-mono text-sm">
              {/* Satır 1: Trafikte kaybedilen araç-saat */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 py-3 transition-opacity duration-300 ${
                  pHours > 0.02 ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans">
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#0072B2]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-bold text-slate-900">
                      Trafikte kaybedilen araç-saat
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatNumberTR(inputs.dailyVehicles)} araç ×{' '}
                      {inputs.extraDelayMinutes} dk ÷ 60 × {result.totalDays} gün
                    </div>
                  </div>
                </div>
                <div className="text-lg font-extrabold tabular-nums text-slate-900">
                  {formatNumberTR(Math.round(result.lostVehicleHours * pHours))}{' '}
                  <span className="text-xs font-semibold text-slate-500">
                    araç-saat
                  </span>
                </div>
              </div>

              {/* Satır 2: Kaybedilen zamanın değeri */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 py-3 transition-opacity duration-300 ${
                  pTimeVal > 0.02 ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans">
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#D55E00]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-bold text-slate-900">
                      Kaybedilen zamanın değeri
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatNumberTR(Math.round(result.lostVehicleHours))}{' '}
                      araç-saat × {formatCurrencyTL(inputs.valueOfHourTL)}
                    </div>
                  </div>
                </div>
                <div className="text-lg font-extrabold tabular-nums text-[#D55E00]">
                  {formatCurrencyTL(result.lostTimeValueTL * pTimeVal)}
                </div>
              </div>

              {/* Satır 3: Ek yakıt (litre) */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 py-3 transition-opacity duration-300 ${
                  pFuelL > 0.02 ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans">
                  <Fuel
                    className="h-4 w-4 shrink-0 text-[#E69F00]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-bold text-slate-900">
                      Ek yakıt tüketimi
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatNumberTR(inputs.dailyVehicles)} araç ×{' '}
                      {inputs.extraFuelPerVehicleL.toLocaleString('tr-TR')} L ×{' '}
                      {result.totalDays} gün
                    </div>
                  </div>
                </div>
                <div className="text-lg font-extrabold tabular-nums text-slate-900">
                  {formatNumberTR(Math.round(result.extraFuelLiters * pFuelL))}{' '}
                  <span className="text-xs font-semibold text-slate-500">
                    litre
                  </span>
                </div>
              </div>

              {/* Satır 4: Ek yakıt maliyeti */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 py-3 transition-opacity duration-300 ${
                  pFuelCost > 0.02 ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans">
                  <Fuel
                    className="h-4 w-4 shrink-0 text-[#D55E00]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-bold text-slate-900">
                      Ek yakıt maliyeti
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatNumberTR(Math.round(result.extraFuelLiters))} L ×{' '}
                      {formatCurrencyTL(inputs.fuelPricePerL_TL)}
                    </div>
                  </div>
                </div>
                <div className="text-lg font-extrabold tabular-nums text-[#D55E00]">
                  {formatCurrencyTL(result.extraFuelCostTL * pFuelCost)}
                </div>
              </div>

              {/* Satır 5: Ek CO₂ (kg) */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 py-3 transition-opacity duration-300 ${
                  pCo2 > 0.02 ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans">
                  <Cloud
                    className="h-4 w-4 shrink-0 text-slate-600"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-bold text-slate-900">
                      Ek karbon salımı (CO₂)
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatNumberTR(Math.round(result.extraFuelLiters))} L ×{' '}
                      {inputs.co2KgPerL.toLocaleString('tr-TR')} kg/L
                    </div>
                  </div>
                </div>
                <div className="text-lg font-extrabold tabular-nums text-slate-900">
                  {formatNumberTR(Math.round(result.extraCo2Kg * pCo2))}{' '}
                  <span className="text-xs font-semibold text-slate-500">
                    kg CO₂
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Alt Toplam Şeridi */}
          <div className="mt-4 grid grid-cols-1 gap-3 border-t-2 border-orange-200 pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
              <div className="text-xs font-bold text-[#9a3412]">
                Görünmeyen fatura toplamı (Zaman + Yakıt)
              </div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#D55E00]">
                {formatCurrencyTL(
                  result.lostTimeValueTL * pTimeVal +
                    result.extraFuelCostTL * pFuelCost,
                )}
              </div>
            </div>

            <div className="rounded-xl bg-slate-900 px-4 py-3 text-white">
              <div className="text-xs font-bold text-slate-300">
                Şehre gerçek toplam fatura (Görünen + Görünmeyen)
              </div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums text-amber-300">
                {formatCurrencyTL(
                  result.visibleCostTL * pVisible +
                    result.lostTimeValueTL * pTimeVal +
                    result.extraFuelCostTL * pFuelCost,
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Varsayılan değer referansı (kod okuyucu için)
void DEFAULT_HIDDEN_INVOICE_INPUTS;
