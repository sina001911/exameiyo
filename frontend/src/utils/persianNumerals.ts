/**
 * Persian (فارسی) numeral conversion utilities.
 * Converts ASCII 0–9 digits to Eastern Arabic numerals (۰–۹) used in Persian/Arabic text.
 */

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** Convert a number to its Persian-digit representation (e.g. 123 → "۱۲۳"). */
export function toPersianDigits(n: number | string): string {
  return String(n).replace(/\d/g, d => PERSIAN_DIGITS[Number(d)]!)
}

/** Replace all digit sequences in arbitrary text with Persian digits. */
export function toPersianDigitsInText(text: string): string {
  return text.replace(/\d+/g, part => toPersianDigits(part))
}

/** Format duration in seconds as "م:ث" with Persian digits (e.g. 137s → "۲:۱۷"). */
export function formatDurationPersian(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${toPersianDigits(m)}:${toPersianDigits(String(s).padStart(2, '0'))}`
}

/** Format a score as numerator/denominator with Persian digits. */
export function formatScorePersian(numerator: number, denominator?: number): string {
  if (denominator !== undefined) {
    return `${toPersianDigits(numerator)}/${toPersianDigits(denominator)}`
  }
  return toPersianDigits(String(numerator))
}

/** Check if the current locale is an RTL script (Arabic or Persian). */
export function isRtlLocale(locale?: string): boolean {
  return (locale ?? '').startsWith('ar') || (locale ?? '').startsWith('fa')
}

/** Format a Date as Persian-style date string with Persian digits. */
export function formatDatePersian(date: Date): string {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  // Month names in Persian
  const persianMonths = [
    'ژانویه','فوریه','مارس','آوریل','مه','ژوئن',
    'ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر',
  ]
  return `${toPersianDigits(y)} ${persianMonths[m - 1]} ${toPersianDigits(d)}`
}
