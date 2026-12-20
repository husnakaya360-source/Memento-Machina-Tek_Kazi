import { CheckCircle2, RotateCcw, Users } from 'lucide-react';
import { SampleBadge } from '../components/SampleBadge';
import {
  DEFAULT_TAXI_PARTICIPANTS,
  DEFAULT_TAXI_SEGMENTS,
} from '../config';
import { formatNumberTR, formatThousandTL } from '../lib/format';
import type {
  TaxiParticipant,
  TaxiRuleResult,
  TrenchSegment,
} from '../types';

interface Scene3TaxiRuleProps {
  segments: TrenchSegment[];
  participants: TaxiParticipant[];
  result: TaxiRuleResult;
  onChangeSegmentCost: (segmentId: string, newCost: number) => void;
  onChangeParticipantEnd: (participantId: string, endSegmentIndex: number) => void;
  onResetScene3: () => void;
}

export function Scene3TaxiRule({
  segments,
  participants,
  result,
  onChangeSegmentCost,
  onChangeParticipantEnd,
  onResetScene3,
}: Scene3TaxiRuleProps) {
  const totalMeters = segments[segments.length - 1]?.endM ?? 400;

  const isDefault =
    segments.every(
      (s, i) => s.costThousandTL === DEFAULT_TAXI_SEGMENTS[i]?.costThousandTL,
    ) &&
    participants.every(
      (p, i) =>
        p.endSegmentIndex === DEFAULT_TAXI_PARTICIPANTS[i]?.endSegmentIndex,
    );

  return (
    <div className="flex flex-col gap-4">
      {/* Başlık ve Taksi Benzetmesi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
              Sahne 3 • Mevcut Caddelerde Adil Maliyet Paylaşımı
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Para: Taksi Kuralı
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {!isDefault && (
              <button
                type="button"
                onClick={onResetScene3}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Varsayılan örneğe dön
              </button>
            )}
            <SampleBadge />
          </div>
        </div>

        {/* Zorunlu benzetme metni */}
        <blockquote className="mt-3 rounded-xl border-l-4 border-[#0072B2] bg-sky-50/80 px-4 py-3 text-sm font-semibold text-slate-800">
          &ldquo;Üç arkadaş aynı taksiye biniyor, her biri farklı durakta
          iniyor. Her bölümün ücretini, o bölümde takside olanlar eşit
          böler.&rdquo;
        </blockquote>
      </section>

      {/* Görsel Cadde Şeridi + Kurum Yolculuk Çizgileri */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Parçalara Bölünmüş Cadde Şeridi (Bin TL)
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Her parçanın üstünde: maliyet ÷ kullanan kurum sayısı
          </span>
        </div>

        {/* Üstte segment kutuları */}
        <div className="flex w-full overflow-hidden rounded-xl border-2 border-slate-300 bg-slate-100">
          {result.segmentBreakdowns.map((item, idx) => {
            const lengthM = item.segment.endM - item.segment.startM;
            const widthPct = (lengthM / totalMeters) * 100;
            const hasUsers = item.userCount > 0;

            return (
              <div
                key={item.segment.id}
                style={{ width: `${widthPct}%` }}
                className={`flex flex-col justify-between p-3 text-center ${
                  idx > 0 ? 'border-l-2 border-dashed border-slate-400' : ''
                } ${hasUsers ? 'bg-slate-50' : 'bg-slate-200/70 opacity-70'}`}
              >
                <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Parça {idx + 1}: {item.segment.label}
                </div>

                {/* Maliyet ÷ kullanan kurum sayısı */}
                <div className="mt-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 shadow-sm">
                  {hasUsers ? (
                    <>
                      <div className="text-sm font-extrabold tabular-nums text-slate-900">
                        {formatNumberTR(item.segment.costThousandTL)} ÷{' '}
                        {item.userCount} ={' '}
                        <span className="text-[#0072B2]">
                          {formatNumberTR(item.sharePerUser, 1)}
                        </span>
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {item.userCount} kurum paylaşıyor (bin TL)
                      </div>
                    </>
                  ) : (
                    <div className="text-xs font-bold text-slate-500">
                      Kullanan kurum yok (0 pay)
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mesafe ekseni (Duraklar) */}
        <div className="mt-2 flex w-full items-center text-[11px] font-bold text-slate-500">
          <span className="w-0">0 m</span>
          {segments.map((seg) => {
            const widthPct = ((seg.endM - seg.startM) / totalMeters) * 100;
            return (
              <div
                key={`axis-${seg.id}`}
                style={{ width: `${widthPct}%` }}
                className="text-right pr-1 tabular-nums"
              >
                Durak: {seg.endM} m
              </div>
            );
          })}
        </div>

        {/* Kurum yolculuk şeritleri (taksiden farklı duraklarda inen yolcular gibi) */}
        <div className="mt-4 space-y-3">
          {result.participantResults.map((pr) => {
            const endM =
              segments[pr.participant.endSegmentIndex]?.endM ?? 0;
            const barWidthPct = (endM / totalMeters) * 100;

            return (
              <div
                key={pr.participant.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: pr.participant.color }}
                    />
                    <span>{pr.participant.name}</span>
                    <span className="rounded bg-white px-2 py-0.5 font-semibold text-slate-600 border border-slate-200">
                      {pr.usedMetersLabel}
                    </span>
                  </div>
                  <div className="font-bold tabular-nums text-slate-700">
                    Payı:{' '}
                    <span style={{ color: pr.participant.color }}>
                      {formatThousandTL(pr.sharedCost)}
                    </span>{' '}
                    <span className="text-slate-400">
                      (Tek başına: {formatThousandTL(pr.soloCost)})
                    </span>
                  </div>
                </div>

                {/* Cadde boyu çizgisi */}
                <div className="relative h-7 w-full rounded-lg bg-slate-200/80">
                  {/* Segment ayırıcı dikey kesik çizgiler */}
                  {segments.slice(0, -1).map((seg) => {
                    const leftPct = (seg.endM / totalMeters) * 100;
                    return (
                      <div
                        key={`div-${pr.participant.id}-${seg.id}`}
                        style={{ left: `${leftPct}%` }}
                        className="pointer-events-none absolute top-0 bottom-0 border-l border-dashed border-slate-400"
                      />
                    );
                  })}

                  {/* Kurumun kullandığı uzunluk boyunca kendi renginde şerit */}
                  <div
                    style={{
                      width: `${barWidthPct}%`,
                      backgroundColor: pr.participant.color,
                    }}
                    className="relative flex h-full items-center justify-between rounded-lg px-3 text-xs font-bold text-white shadow-sm transition-all duration-200"
                  >
                    <span className="truncate">{pr.participant.shortName}</span>
                    <span className="rounded bg-black/20 px-1.5 py-0.5 text-[11px] tabular-nums">
                      İniş: {endM} m
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Kontrol satırı: Payların toplamı = hendek maliyeti ✓ */}
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-sm font-bold ${
            result.isBalanced
              ? 'border-[#009E73] bg-emerald-50 text-emerald-950'
              : 'border-red-400 bg-red-50 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2
              className="h-5 w-5 text-[#009E73]"
              aria-hidden="true"
            />
            <span>
              Payların toplamı = hendek maliyeti ✓
              {result.unusedSegmentCount > 0 && (
                <span className="ml-2 text-xs font-semibold text-slate-600">
                  (Aktif kullanılan parçalar toplamı)
                </span>
              )}
            </span>
          </div>
          <span className="tabular-nums text-base">
            {formatThousandTL(result.totalSharedCost)} ={' '}
            {formatThousandTL(result.activeTrenchCost)}
          </span>
        </div>
      </section>

      {/* Alt 2 sütun: Solda Karşılaştırma Tablosu, Sağda Anlık Düzenleme Kontrolleri */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* TABLO */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Kurum Bazlı Maliyet ve Tasarruf Tablosu (Bin TL)
            </h2>
            <SampleBadge />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs font-bold uppercase text-slate-500">
                  <th className="py-2.5 pr-3">Kurum</th>
                  <th className="py-2.5 px-3 text-right">Tek başına</th>
                  <th className="py-2.5 px-3 text-right">Ortak kazıda payı</th>
                  <th className="py-2.5 pl-3 text-right">Tasarruf</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {result.participantResults.map((pr) => (
                  <tr key={pr.participant.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-3 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: pr.participant.color }}
                        />
                        <span>{pr.participant.name}</span>
                      </div>
                      <div className="pl-5 text-xs font-medium text-slate-500">
                        {pr.usedMetersLabel}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-semibold tabular-nums text-slate-600">
                      {formatNumberTR(pr.soloCost, 1)}
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold tabular-nums text-[#0072B2]">
                      {formatNumberTR(pr.sharedCost, 1)}
                    </td>
                    <td className="py-3 pl-3 text-right font-extrabold tabular-nums text-[#009E73]">
                      {formatNumberTR(pr.savings, 1)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-300 bg-slate-50 font-extrabold text-slate-900">
                  <td className="py-3 pr-3">Toplam (Bin TL)</td>
                  <td className="py-3 px-3 text-right tabular-nums">
                    {formatNumberTR(result.totalSoloCost, 1)}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums text-[#0072B2]">
                    {formatNumberTR(result.totalSharedCost, 1)}
                  </td>
                  <td className="py-3 pl-3 text-right tabular-nums text-[#009E73]">
                    {formatNumberTR(result.totalSavings, 1)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs font-semibold text-slate-500">
                Ayrı kazılsaydı
              </div>
              <div className="mt-1 text-lg font-extrabold tabular-nums text-slate-800">
                {formatThousandTL(result.totalSoloCost)}
              </div>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-3">
              <div className="text-xs font-semibold text-[#0072B2]">
                Ortak kazı toplamı
              </div>
              <div className="mt-1 text-lg font-extrabold tabular-nums text-[#0072B2]">
                {formatThousandTL(result.totalSharedCost)}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="text-xs font-semibold text-[#009E73]">
                Toplam tasarruf
              </div>
              <div className="mt-1 text-lg font-extrabold tabular-nums text-[#009E73]">
                {formatThousandTL(result.totalSavings)}
              </div>
            </div>
          </div>
        </section>

        {/* ANLIK DÜZENLEME KONTROLLERİ */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h2 className="mb-3 text-base font-bold text-slate-900">
            Canlı Deneme: Parça Maliyetleri ve Kurum Durakları
          </h2>

          {/* Parça maliyetleri */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Parça Maliyetleri (Bin TL)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {segments.map((seg) => (
                <label
                  key={seg.id}
                  className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs"
                >
                  <span className="font-bold text-slate-700">{seg.label}</span>
                  <input
                    type="number"
                    min={0}
                    max={2000}
                    step={10}
                    aria-label={`${seg.label} parça maliyeti (bin TL)`}
                    value={seg.costThousandTL}
                    onChange={(e) =>
                      onChangeSegmentCost(
                        seg.id,
                        Math.max(0, Number(e.target.value) || 0),
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-bold tabular-nums text-slate-900 focus:border-[#0072B2] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Kurum bitiş durakları */}
          <div className="mt-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Kurumların Bitiş Noktası (İniş Durağı)
            </div>
            {participants.map((p) => (
              <div
                key={`ctrl-${p.id}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  <span>{p.shortName}</span>
                </div>

                <div className="flex items-center gap-1">
                  {segments.map((seg, idx) => {
                    const active = p.endSegmentIndex === idx;
                    return (
                      <button
                        key={`${p.id}-stop-${seg.id}`}
                        type="button"
                        onClick={() => onChangeParticipantEnd(p.id, idx)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#0072B2] bg-[#0072B2] text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        0–{seg.endM} m
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
