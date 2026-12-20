import {
  Maximize2,
  Minimize2,
  Monitor,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../config';
import type { SceneId } from '../types';

interface TopBarProps {
  activeScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onResetAll: () => void;
}

const NAV_ITEMS: { id: SceneId; label: string; shortcut: string }[] = [
  { id: 'scene1', label: '1. Görünmeyen Fatura', shortcut: '1' },
  { id: 'scene2', label: '2. Önce Altyapı', shortcut: '2' },
  { id: 'scene3', label: '3. Taksi Kuralı', shortcut: '3' },
  { id: 'secret', label: 'Ek: Gizli Eşleştirme', shortcut: '4' },
  { id: 'closing', label: 'Kapanış', shortcut: '5' },
];

export function TopBar({
  activeScene,
  onSelectScene,
  presentationMode,
  onTogglePresentationMode,
  isFullscreen,
  onToggleFullscreen,
  onResetAll,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-[1860px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Proje kimliği */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0072B2] text-white shadow-sm">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                {PROJECT_CONFIG.projectName}
              </span>
              <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 sm:inline-block">
                {PROJECT_CONFIG.locationLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {PROJECT_CONFIG.coordinationCenterName}
            </p>
          </div>
        </div>

        {/* Sahne geçiş sekmeleri */}
        <nav
          aria-label="Demo sahneleri"
          className="flex flex-wrap items-center gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeScene === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScene(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0072B2] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{item.label}</span>
                <kbd
                  className={`hidden rounded px-1.5 py-0.5 text-[11px] font-bold sm:inline-block ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-slate-500 border border-slate-300'
                  }`}
                >
                  {item.shortcut}
                </kbd>
              </button>
            );
          })}
        </nav>

        {/* Sunum modu, tam ekran ve sıfırlama */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePresentationMode}
            title="1920×1080 sunum yazı boyutunu aç/kapat"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              presentationMode
                ? 'border-[#0072B2] bg-sky-50 text-[#0072B2]'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">Sunum Modu</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title="Tam ekranı aç/kapat"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">
              {isFullscreen ? 'Çık' : 'Tam Ekran'}
            </span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            title="Tüm demoyu sıfırla (R)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Sıfırla</span>
            <kbd className="rounded border border-slate-300 bg-slate-50 px-1 text-[11px] font-bold text-slate-500">
              R
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
