/**
 * Duplicate-question detection for question banks.
 * Supports exact, normalized, and fuzzy similarity matching.
 */
import type { Question } from '@exameow/shared'

/** Normalize a question stem for duplicate comparison. */
export function normalizeStem(stem: string): string {
  return stem
    .normalize('NFKC')           // Unicode canonical composition
    .replace(/[ً-ٰٟ]/g, '') // Strip Arabic/Persian diacritics
    .replace(/[‌‍]/g, '')        // Strip ZWNJ/ZWJ
    .replace(/[پٹچڈگںھہی]/g, c => ({ 'پ':'ب','ٹ':'ت','چ':'ج','ڈ':'د','گ':'ك','ں':'ن','ھ':'ه','ہ':'ه','ی':'ي' }[c] || c))
    .replace(/[أإآ]/g, 'ا')      // Normalize Arabic alef variants
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase()
}

/** Levenshtein distance between two strings. */
function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length
  if (m === 0) return n
  if (n === 0) return m
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]!
    dp[0] = i
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j]!
      dp[j] = Math.min(dp[j]! + 1, dp[j - 1]! + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return dp[n]!
}

/** Similarity ratio (0–1) based on Levenshtein distance. */
export function similarity(a: string, b: string): number {
  const max = Math.max(a.length, b.length)
  if (max === 0) return 1
  return 1 - levenshtein(a, b) / max
}

export interface DuplicateGroup {
  /** Normalized stem shared by the group. */
  key: string
  /** Indices (into the source array) of the questions in this group. */
  indices: number[]
  /** Similarity percentage (1 = exact match). */
  similarity: number
}

/** Find groups of duplicate questions by normalized stem. */
export function findDuplicateGroups(questions: Question[], threshold = 1.0): DuplicateGroup[] {
  const byKey = new Map<string, number[]>()
  questions.forEach((q, i) => {
    const key = normalizeStem(q.stem)
    if (!key) return
    const list = byKey.get(key)
    if (list) list.push(i)
    else byKey.set(key, [i])
  })
  const groups: DuplicateGroup[] = []
  for (const [key, indices] of byKey) {
    if (indices.length > 1) groups.push({ key, indices, similarity: 1.0 })
  }
  // Fuzzy pass: compare across groups if threshold < 1.0
  if (threshold < 1.0 && groups.length > 0) {
    for (let i = 0; i < groups.length; i++) {
      for (let j = i + 1; j < groups.length; j++) {
        const sim = similarity(groups[i]!.key, groups[j]!.key)
        if (sim >= threshold) {
          groups[i]!.indices.push(...groups[j]!.indices)
          groups[i]!.similarity = Math.min(groups[i]!.similarity, sim)
          groups.splice(j, 1)
          j--
        }
      }
    }
  }
  return groups
}

/** Return the questions with later duplicates removed (keeps first occurrence). */
export function dedupeQuestions(questions: Question[]): { unique: Question[]; removed: number } {
  const seen = new Set<string>()
  const unique: Question[] = []
  let removed = 0
  for (const q of questions) {
    const key = normalizeStem(q.stem)
    if (key && seen.has(key)) {
      removed++
      continue
    }
    if (key) seen.add(key)
    unique.push(q)
  }
  return { unique, removed }
}