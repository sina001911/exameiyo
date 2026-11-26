/**
 * PDF Export for EXAMEIYO — zero-dependency print-to-PDF approach.
 * Generates a printable HTML document and opens browser print dialog
 * (users select "Save as PDF" from the print dialog).
 * Desktop builds can also use the native pdf_export Tauri command in future.
 */
import type { Question } from '@exameow/shared'
import type { Locale } from '@/i18n/locales'
import { EXPORT_LABELS } from './exportLabels'

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar' || locale === 'fa'
}

function qtypeLabel(labels: typeof EXPORT_LABELS[keyof typeof EXPORT_LABELS], type: string): string {
  return labels.types[type as keyof typeof labels.types] ?? type
}

/** Build an HTML page ready for print-to-PDF conversion. */
export function buildPdfHtml(questions: Question[], locale: Locale = 'en', title?: string): string {
  const labels = EXPORT_LABELS[locale] ?? EXPORT_LABELS.en
  const rtl = isRtlLocale(locale)
  const docTitle = title || `${labels.headers.stem} (${questions.length})`
  const dateStr = new Date().toLocaleDateString(locale === 'fa' ? 'fa-IR' : locale === 'ar' ? 'ar-SA' : locale)

  const questionsHtml = questions.map((q, i) => {
    const num = i + 1
    const stem = escapeHtml(q.stem)
    const options = q.options.length > 0
      ? `<ol class="opts">${q.options.map((o, j) =>
          `<li>${String.fromCharCode(65 + j)}. ${escapeHtml(o)}</li>`).join('\n')}</ol>`
      : ''
    const answer = escapeHtml(q.answer)
    const analysis = escapeHtml(q.analysis || '')
    const hasAnalysis = analysis.length > 0
    return `<div class="q">
      <span class="num">${num}.</span>
      <p class="stem">${stem}</p>
      ${options}
      <div class="meta-row">
        <span class="tag">${qtypeLabel(labels, q.type)}</span>
        ${q.difficulty ? `<span class="tag diff">${labels.difficulties[q.difficulty] ?? q.difficulty}</span>` : ''}
      </div>
      <div class="answer"><strong>${rtl ? 'الإجابة / پاسخ' : 'Answer:'}</strong> ${answer}</div>
      ${hasAnalysis ? `<div class="analysis"><strong>${rtl ? 'التحليل / تحلیل' : 'Analysis:'}</strong> ${analysis}</div>` : ''}
    </div>`
  }).join('\n')

  return `<!DOCTYPE html>
<html lang="${locale}" dir="${rtl ? 'rtl' : 'ltr'}">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(docTitle)}</title>
<style>
  @page { size: A4; margin: 1.8cm; }
  * { box-sizing: border-box; }
  body {
    font-family: ${rtl ? "'Vazirmatn', 'Segoe UI', Tahoma, sans-serif" : "'Helvetica Neue', Arial, sans-serif"};
    font-size: 11pt;
    line-height: 1.75;
    color: #1a1a1a;
    max-width: 190mm;
    margin: 0 auto;
    padding: 1cm;
  }
  h1 { text-align: center; font-size: 1.5em; margin: 0 0 0.2em; letter-spacing: 0.02em; }
  .meta { text-align: center; font-size: 0.82em; color: #666; margin-bottom: 1.5em; border-bottom: 2px solid #ddd; padding-bottom: 0.6em; }
  .q { page-break-inside: avoid; margin-bottom: 1.3em; padding: 0.7em 0.9em; border: 1px solid #e8e8e8; border-radius: 6px; background: #fafafa; }
  .num { font-weight: 700; display: inline-block; width: 1.6em; color: #1a6cff; }
  .stem { display: inline; font-weight: 600; margin: 0; }
  .opts { margin: 0.3em 0 0.3em 1.3em; padding: 0; }
  .opts li { margin: 0.12em 0; }
  .meta-row { margin: 0.3em 0; }
  .tag { display: inline-block; font-size: 0.72em; padding: 0.1em 0.5em; border-radius: 4px; background: #e8f0fe; color: #1a6cff; margin-right: 0.3em; }
  .tag.diff { background: #fef3cd; color: #856404; }
  .answer { margin-top: 0.4em; font-size: 0.9em; color: #0d6efd; }
  .analysis { font-size: 0.82em; color: #555; margin-top: 0.2em; }
  @media print { body { padding: 0; max-width: none; } .q { break-inside: avoid; } }
</style>
</head>
<body>
<h1>${escapeHtml(docTitle)}</h1>
<div class="meta">${dateStr} · ${questions.length} سوال · ${locale === 'fa' ? 'اکزیمو' : locale === 'ar' ? 'EXAMEIYO' : 'EXAMEIYO'}</div>
${questionsHtml}
</body></html>`
}

/** Open browser print dialog → user selects "Save as PDF". */
export async function printToPdf(questions: Question[], locale: Locale = 'en', title?: string): Promise<void> {
  const html = buildPdfHtml(questions, locale, title)
  const w = window.open('', '_blank', 'width=800,height=600')
  if (!w) throw new Error('popup_blocked')
  w.document.write(html)
  w.document.close()
  await new Promise(r => setTimeout(r, 600))
  w.print()
}
