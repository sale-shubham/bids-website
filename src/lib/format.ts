// Money is stored as integer paise; show it as rupees, e.g. 125050 -> "₹1,250.50".
export function formatINR(paise: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(paise / 100);
}

/** "Ends in 2d 4h" / "Ends in 3h 12m" / "Ends in 8m" / "Ended". Computed server-side. */
export function endsInText(endTime: string, now: number): string {
  const ms = new Date(endTime).getTime() - now;
  if (Number.isNaN(ms)) return '';
  if (ms <= 0) return 'Ended';
  const mins = Math.floor(ms / 60_000);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  const rem = mins % 60;
  if (days > 0) return `Ends in ${days}d ${hours}h`;
  if (hours > 0) return `Ends in ${hours}h ${rem}m`;
  return `Ends in ${Math.max(rem, 1)}m`;
}

/** 1500 bps -> "15%". */
export function formatBps(bps: number): string {
  const pct = bps / 100;
  return `${Number.isInteger(pct) ? pct : pct.toFixed(2).replace(/0+$/, '')}%`;
}
