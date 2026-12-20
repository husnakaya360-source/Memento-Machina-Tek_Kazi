// Türkçe sayı, para ve birim biçimlendirme yardımcıları

export function formatNumberTR(value: number, maxFractionDigits = 0): string {
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: maxFractionDigits,
    minimumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyTL(value: number): string {
  return `${formatNumberTR(Math.round(value))} TL`;
}

export function formatThousandTL(value: number): string {
  const isInteger = Math.abs(value - Math.round(value)) < 1e-6;
  return `${formatNumberTR(value, isInteger ? 0 : 1)} bin TL`;
}
