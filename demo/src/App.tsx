import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { ClosingScreen } from './scenes/ClosingScreen';
import { Scene1HiddenInvoice } from './scenes/Scene1HiddenInvoice';
import { Scene2InfraFirst } from './scenes/Scene2InfraFirst';
import { Scene3TaxiRule } from './scenes/Scene3TaxiRule';
import { TabSecretMatching } from './scenes/TabSecretMatching';
import {
  DEFAULT_COMPARISON_CONFIG,
  DEFAULT_HIDDEN_INVOICE_INPUTS,
  DEFAULT_HOUSING_CAP_INPUTS,
  DEFAULT_TAXI_PARTICIPANTS,
  DEFAULT_TAXI_SEGMENTS,
  SCENE2_STEPS,
} from './config';
import parcelsRaw from './data/parcels.json';
import { calculateComparison } from './lib/comparison';
import { calculateTaxiRule } from './lib/taxiRule';
import type {
  HiddenInvoiceInputs,
  HousingCapInputs,
  ParcelData,
  SceneId,
  TaxiParticipant,
  TrenchSegment,
  UtilityId,
  UtilityStatus,
} from './types';

const SCENE_ORDER: SceneId[] = ['scene1', 'scene2', 'scene3', 'secret', 'closing'];

const parcels = parcelsRaw as ParcelData[];
const buildableParcelCount = parcels.filter((p) => p.buildable).length;

function createInitialUtilityStatuses(): Record<UtilityId, UtilityStatus> {
  return {
    su: 'bekliyor',
    dogalgaz: 'bekliyor',
    elektrik: 'bekliyor',
    internet: 'bekliyor',
  };
}

export default function App() {
  const [activeScene, setActiveScene] = useState<SceneId>('scene1');
  const [scene2Step, setScene2Step] = useState<number>(1);
  const [presentationMode, setPresentationMode] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [resetNotice, setResetNotice] = useState<boolean>(false);

  // Sahne 1 durumu
  const [invoiceInputs, setInvoiceInputs] = useState<HiddenInvoiceInputs>(() => ({
    ...DEFAULT_HIDDEN_INVOICE_INPUTS,
  }));
  const [fourUtilitiesMode, setFourUtilitiesMode] = useState<boolean>(false);

  // Sahne 2 durumu
  const [housingInputs, setHousingInputs] = useState<HousingCapInputs>(() => ({
    ...DEFAULT_HOUSING_CAP_INPUTS,
    buildableParcelCount,
  }));
  const [utilityStatuses, setUtilityStatuses] = useState<
    Record<UtilityId, UtilityStatus>
  >(createInitialUtilityStatuses);
  const [trenchScanned, setTrenchScanned] = useState<boolean>(false);
  const [permitGranted, setPermitGranted] = useState<boolean>(false);

  // Sahne 3 durumu
  const [taxiSegments, setTaxiSegments] = useState<TrenchSegment[]>(() =>
    DEFAULT_TAXI_SEGMENTS.map((s) => ({ ...s })),
  );
  const [taxiParticipants, setTaxiParticipants] = useState<TaxiParticipant[]>(
    () => DEFAULT_TAXI_PARTICIPANTS.map((p) => ({ ...p })),
  );

  // Ek sekme durumu
  const [secretMode, setSecretMode] = useState<boolean>(false);

  const comparisonResult = useMemo(
    () =>
      calculateComparison({
        ...DEFAULT_COMPARISON_CONFIG,
        buildingCount: buildableParcelCount,
      }),
    [],
  );

  const taxiResult = useMemo(
    () => calculateTaxiRule(taxiSegments, taxiParticipants),
    [taxiSegments, taxiParticipants],
  );

  const handleChangeUtilityStatus = useCallback(
    (id: UtilityId, status: UtilityStatus) => {
      setUtilityStatuses((prev) => {
        const next = { ...prev, [id]: status };
        if (status !== 'test_edildi') {
          setPermitGranted(false);
        }
        return next;
      });
    },
    [],
  );

  const handleMarkAllUtilitiesTested = useCallback(() => {
    setUtilityStatuses({
      su: 'test_edildi',
      dogalgaz: 'test_edildi',
      elektrik: 'test_edildi',
      internet: 'test_edildi',
    });
  }, []);

  const handleChangeSegmentCost = useCallback(
    (segmentId: string, newCost: number) => {
      setTaxiSegments((prev) =>
        prev.map((seg) =>
          seg.id === segmentId ? { ...seg, costThousandTL: newCost } : seg,
        ),
      );
    },
    [],
  );

  const handleChangeParticipantEnd = useCallback(
    (participantId: string, endSegmentIndex: number) => {
      setTaxiParticipants((prev) =>
        prev.map((p) =>
          p.id === participantId ? { ...p, endSegmentIndex } : p,
        ),
      );
    },
    [],
  );

  const handleResetScene3 = useCallback(() => {
    setTaxiSegments(DEFAULT_TAXI_SEGMENTS.map((s) => ({ ...s })));
    setTaxiParticipants(DEFAULT_TAXI_PARTICIPANTS.map((p) => ({ ...p })));
  }, []);

  // Tüm uygulama durumunu deterministik başlangıç değerlerine sıfırla (R tuşu)
  const handleResetAll = useCallback(() => {
    setActiveScene('scene1');
    setScene2Step(1);
    setInvoiceInputs({ ...DEFAULT_HIDDEN_INVOICE_INPUTS });
    setFourUtilitiesMode(false);
    setHousingInputs({
      ...DEFAULT_HOUSING_CAP_INPUTS,
      buildableParcelCount,
    });
    setUtilityStatuses(createInitialUtilityStatuses());
    setTrenchScanned(false);
    setPermitGranted(false);
    setTaxiSegments(DEFAULT_TAXI_SEGMENTS.map((s) => ({ ...s })));
    setTaxiParticipants(DEFAULT_TAXI_PARTICIPANTS.map((p) => ({ ...p })));
    setSecretMode(false);

    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 1800);
  }, []);

  // İleri / geri adım ve sahne geçişi
  const handleNext = useCallback(() => {
    if (activeScene === 'scene2' && scene2Step < SCENE2_STEPS.length) {
      setScene2Step((prev) => prev + 1);
      return;
    }
    const idx = SCENE_ORDER.indexOf(activeScene);
    if (idx >= 0 && idx < SCENE_ORDER.length - 1) {
      const nextScene = SCENE_ORDER[idx + 1];
      setActiveScene(nextScene);
      if (nextScene === 'scene2') {
        setScene2Step(1);
      }
    }
  }, [activeScene, scene2Step]);

  const handlePrev = useCallback(() => {
    if (activeScene === 'scene2' && scene2Step > 1) {
      setScene2Step((prev) => prev - 1);
      return;
    }
    const idx = SCENE_ORDER.indexOf(activeScene);
    if (idx > 0) {
      const prevScene = SCENE_ORDER[idx - 1];
      setActiveScene(prevScene);
      if (prevScene === 'scene2') {
        setScene2Step(SCENE2_STEPS.length);
      }
    }
  }, [activeScene, scene2Step]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Bazı tarayıcı ortamlarında tam ekran izni verilmeyebilir
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, []);

  // Klavye kısayolları: → sonraki adım, ← önceki adım, 1-5 sahne seçimi, R sıfırla
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === '1') {
        setActiveScene('scene1');
      } else if (event.key === '2') {
        setActiveScene('scene2');
      } else if (event.key === '3') {
        setActiveScene('scene3');
      } else if (event.key === '4') {
        setActiveScene('secret');
      } else if (event.key === '5') {
        setActiveScene('closing');
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        handleResetAll();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleResetAll]);

  return (
    <div
      className={`flex min-h-screen flex-col bg-slate-50 text-slate-900 ${
        presentationMode ? 'presentation-mode' : ''
      }`}
    >
      <TopBar
        activeScene={activeScene}
        onSelectScene={setActiveScene}
        presentationMode={presentationMode}
        onTogglePresentationMode={() => setPresentationMode((prev) => !prev)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onResetAll={handleResetAll}
      />

      {resetNotice && (
        <div
          role="status"
          className="fixed top-20 right-6 z-50 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          Demo başlangıç durumuna sıfırlandı.
        </div>
      )}

      <main className="mx-auto flex w-full max-w-[1860px] flex-1 flex-col px-4 py-4 lg:px-6">
        {activeScene === 'scene1' && (
          <Scene1HiddenInvoice
            inputs={invoiceInputs}
            fourUtilitiesMode={fourUtilitiesMode}
            onChangeInputs={setInvoiceInputs}
            onToggleFourUtilities={() => setFourUtilitiesMode((prev) => !prev)}
            onResetInputs={() => {
              setInvoiceInputs({ ...DEFAULT_HIDDEN_INVOICE_INPUTS });
              setFourUtilitiesMode(false);
            }}
          />
        )}

        {activeScene === 'scene2' && (
          <Scene2InfraFirst
            step={scene2Step}
            onSelectStep={setScene2Step}
            housingInputs={housingInputs}
            onChangeHousingInputs={setHousingInputs}
            utilityStatuses={utilityStatuses}
            onChangeUtilityStatus={handleChangeUtilityStatus}
            onMarkAllUtilitiesTested={handleMarkAllUtilitiesTested}
            trenchScanned={trenchScanned}
            onScanTrench={() => setTrenchScanned(true)}
            permitGranted={permitGranted}
            onGrantPermit={() => setPermitGranted(true)}
            comparisonResult={comparisonResult}
          />
        )}

        {activeScene === 'scene3' && (
          <Scene3TaxiRule
            segments={taxiSegments}
            participants={taxiParticipants}
            result={taxiResult}
            onChangeSegmentCost={handleChangeSegmentCost}
            onChangeParticipantEnd={handleChangeParticipantEnd}
            onResetScene3={handleResetScene3}
          />
        )}

        {activeScene === 'secret' && (
          <TabSecretMatching
            secretMode={secretMode}
            onChangeSecretMode={setSecretMode}
          />
        )}

        {activeScene === 'closing' && (
          <ClosingScreen
            comparisonResult={comparisonResult}
            taxiResult={taxiResult}
            onResetAll={handleResetAll}
          />
        )}

        {/* Ortak alt navigasyon çubuğu */}
        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Kısayollar:</span>
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
              ← / →
            </kbd>
            <span>Adım geçişi</span>
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
              1–5
            </kbd>
            <span>Sahne seçimi</span>
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
              R
            </kbd>
            <span>Sıfırla</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeScene === 'scene1'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Önceki
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeScene === 'closing'}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0072B2] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#005a8d] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sonraki
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
