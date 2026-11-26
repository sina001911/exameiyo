/**
 * Duplicate-question detection for question banks.
 * Two questions are considered duplicates when their normalized stems match
 * (trimmed, collapsed whitespace, case-folded). This is a conservative,
 * deterministic check — no fuzzy/AI matching — so results are explainable.
 */
import type { Question } from '@exameow/shared'

/** Normalize a question stem for duplicate comparison. */
export function normalizeStem(stem: string): string {
  return stem.trim().replace(/\s+/g, ' ').toLocaleLowerCase()
}

export interface DuplicateGroup {
  /** Normalized stem shared by the group. */
  key: string
  /** Indices (into the source array) of the questions in this group. */
  indices: number[]
}

/** Find groups of duplicate questions by normalized stem. */
export function findDuplicateGroups(questions: Question[]): DuplicateGroup[] {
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
    if (indices.length > 1) groups.push({ key, indices })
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