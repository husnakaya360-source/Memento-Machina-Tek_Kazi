import { Info } from 'lucide-react';

interface SampleBadgeProps {
  label?: string;
}

/**
 * Sayısal değer gösteren her panelde yer alan küçük "Örnek veri" rozeti.
 */
export function SampleBadge({ label = 'Örnek veri' }: SampleBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
      <Info className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      {label}
    </span>
  );
}
