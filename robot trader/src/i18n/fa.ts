/**
 * Persian (fa-IR) locale layer for the terminal UI.
 *
 * Conventions enforced here:
 * - User-facing copy is Persian. Identifiers, symbol codes, API endpoints and
 *   model names stay Latin and are marked `translate="no"` at the call site.
 * - Numbers use Latin digits with fa-IR grouping (`fa-IR-u-nu-latn`) so that
 *   price/quantity columns stay aligned inside the monospace face and never
 *   flip sign or percent position inside an RTL paragraph.
 * - Dates use the Persian (Jalali) calendar via `fa-IR-u-ca-persian`.
 * - Domain enums (actions, regimes, statuses) are mapped once, so a term can
 *   never drift between two screens.
 */

export const FA_LOCALE = 'fa-IR-u-nu-latn';
export const FA_DATE_LOCALE = 'fa-IR-u-nu-latn-u-ca-persian';

const numberFormatters = new Map<string, Intl.NumberFormat>();

function numberFormatter(options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = JSON.stringify(options);
  const cached = numberFormatters.get(key);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat(FA_LOCALE, options);
  numberFormatters.set(key, formatter);
  return formatter;
}

export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}): string {
  if (!Number.isFinite(value)) return '—';
  return numberFormatter(options).format(value);
}

/** Compact price formatter: whole units for large prices, cents for small ones. */
export function formatPrice(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return numberFormatter({ maximumFractionDigits: Math.abs(value) >= 1000 ? 0 : 2 }).format(value);
}

/** Quantity formatter for lots, sizes and volumes. */
export function formatQuantity(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return numberFormatter({ maximumFractionDigits: 0 }).format(value);
}

export function formatPercent(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) return '—';
  const formatter = numberFormatter({
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
  return `${formatter.format(value)}%`;
}

export function formatSignedPercent(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) return '—';
  // ASCII hyphen: U+2212 is a neutral character and the bidi algorithm can
  // detach it from the number inside an RTL paragraph.
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${formatPercent(Math.abs(value), fractionDigits)}`;
}

export function formatSignedNumber(value: number, fractionDigits = 0): string {
  if (!Number.isFinite(value)) return '—';
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${formatNumber(Math.abs(value), {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })}`;
}

const dateTimeFormatter = new Intl.DateTimeFormat(FA_DATE_LOCALE, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const timeFormatter = new Intl.DateTimeFormat(FA_DATE_LOCALE, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat(FA_DATE_LOCALE, { dateStyle: 'medium' });

export function formatDateTime(timestamp: number): string {
  if (!Number.isFinite(timestamp)) return '—';
  return dateTimeFormatter.format(new Date(timestamp));
}

export function formatTime(timestamp: number): string {
  if (!Number.isFinite(timestamp)) return '—';
  return timeFormatter.format(new Date(timestamp));
}

export function formatDate(timestamp: number): string {
  if (!Number.isFinite(timestamp)) return '—';
  return dateFormatter.format(new Date(timestamp));
}

/** Renders an `HH:MM:SS` uptime string without locale ambiguity. */
export function formatDuration(uptime: string): string {
  return uptime;
}

export type ActionKey = 'BUY' | 'SELL' | 'HOLD';

export const ACTION_LABEL: Record<ActionKey, string> = {
  BUY: 'خرید',
  SELL: 'فروش',
  HOLD: 'نگهداری',
};

export const REGIME_LABEL: Record<string, string> = {
  TRENDING_UP: 'روند صعودی',
  TRENDING_DOWN: 'روند نزولی',
  RANGING: 'بازار خنثی',
  HIGH_VOLATILITY: 'نوسان شدید',
  UNKNOWN: 'نامشخص',
};

export const RESULT_LABEL: Record<string, string> = {
  WIN: 'برد',
  LOSS: 'باخت',
};

export const ORDER_STATUS_LABEL: Record<string, string> = {
  OPEN: 'باز',
  CLOSED: 'بسته',
  CANCELLED: 'لغو شده',
  FILLED: 'انجام‌شده',
  PARTIAL: 'نیمه‌انجام‌شده',
  REJECTED: 'رد شده',
  PENDING: 'در انتظار',
};

export const CONNECTION_LABEL: Record<string, string> = {
  CONNECTED: 'متصل',
  DISCONNECTED: 'قطع‌شده',
  RECONNECTING: 'اتصال مجدد',
};

export const FEED_LABEL: Record<string, string> = {
  api: 'داده زنده',
  twin: 'شبیه‌سازی',
  unknown: 'نامشخص',
};

export const SYMBOL_TYPE_LABEL: Record<string, string> = {
  FUTURES: 'آتی',
  SPOT: 'نقدی',
  CERTIFICATE: 'گواهی سپرده',
  FUND: 'صندوق',
};

export const TIMEFRAME_LABEL: Record<string, string> = {
  '1m': '1 دقیقه',
  '15m': '15 دقیقه',
  '1h': '1 ساعت',
  '1d': '1 روز',
};

export const SENTIMENT_LABEL: Record<string, string> = {
  FEAR: 'ترس',
  GREED: 'طمع',
  NEUTRAL: 'خنثی',
};

export const SYSTEM_STATUS_LABEL: Record<string, string> = {
  OPERATIONAL: 'عملیاتی',
  WARNING: 'هشدار',
  CRITICAL: 'بحرانی',
  KILL_SWITCH_ACTIVE: 'توقف اضطراری',
};

export const ARBITRAGE_TYPE_LABEL: Record<string, string> = {
  CASH_AND_CARRY: 'نقدی و تحویل فوری',
  INTER_MARKET: 'بین‌بازاری',
  BASIS: 'اختلاف مبنا',
  BUBBLE: 'حباب قیمتی',
};
