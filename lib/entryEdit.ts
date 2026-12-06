import { DISPLAY_UNIT, fromHouseholdInputValue, unitToMl } from '@/lib/format'
import type { MessageKey } from '@/lib/i18n'
import { checkPastRange } from '@/lib/kpis'
import { validateLeftover } from '@/lib/milkBottles'
import type { DiaperType, FeedingType, Side } from '@/lib/types'

export type EntryEditDraft =
  | {
      kind: 'feeding'
      feedingType: FeedingType
      amountText: string
      leftoverMl: number | null
      leftoverBad: boolean
      atInput: string
    }
  | {
      kind: 'diaper'
      diaperType: DiaperType
      atInput: string
    }
  | {
      kind: 'nursing'
      side: Side
      startInput: string
      endInput: string
    }
  | {
      kind: 'sleep'
      startInput: string
      endInput: string
    }

export type EntryEditPatch =
  | {
      kind: 'feeding'
      patch: {
        feeding_type: FeedingType
        amount_ml: number | null
        fed_at: string
        leftover_ml: number | null
      }
    }
  | {
      kind: 'diaper'
      patch: {
        diaper_type: DiaperType
        changed_at: string
      }
    }
  | {
      kind: 'nursing'
      patch: {
        side: Side
        started_at: string
        ended_at: string
      }
    }
  | {
      kind: 'sleep'
      patch: {
        started_at: string
        ended_at: string
      }
    }

export type EntryEditValidation =
  | { ok: true; result: EntryEditPatch }
  | { ok: false; errorKey: MessageKey; errorVars?: Record<string, string> }

function instant(value: string): string | null {
  return value ? fromHouseholdInputValue(value) : null
}

/**
 * Pure validation shared by every feeding/diaper/nursing/sleep edit panel
 * (SectionPage and History). Guarantees both screens enforce identical rules
 * — including rejecting inverted session ranges (`ended_at < started_at`) and
 * future timestamps via `checkPastRange`.
 */
export function validateEntryEdit(
  draft: EntryEditDraft,
  nowMs: number = Date.now(),
): EntryEditValidation {
  if (draft.kind === 'feeding') {
    const amount = draft.amountText.trim() === '' ? null : Number(draft.amountText)
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
      return {
        ok: false,
        errorKey: 'history.amountNotNumber',
        errorVars: { unit: DISPLAY_UNIT },
      }
    }
    const amountMl =
      draft.feedingType === 'bottle' && amount !== null ? unitToMl(amount, DISPLAY_UNIT) : null
    const leftoverMl = draft.feedingType === 'bottle' ? draft.leftoverMl : null
    if (draft.feedingType === 'bottle' && draft.leftoverBad) {
      return { ok: false, errorKey: 'bottle.leftoverNotNumber' }
    }
    if (validateLeftover(leftoverMl, amountMl ?? 0) === 'too_much') {
      return { ok: false, errorKey: 'bottle.leftoverTooMuch' }
    }
    const at = instant(draft.atInput)
    const problem = checkPastRange(at, undefined, nowMs)
    if (problem) return { ok: false, errorKey: `past.${problem}` }
    return {
      ok: true,
      result: {
        kind: 'feeding',
        patch: {
          feeding_type: draft.feedingType,
          amount_ml: amountMl,
          fed_at: at!,
          leftover_ml: leftoverMl,
        },
      },
    }
  }

  if (draft.kind === 'diaper') {
    const at = instant(draft.atInput)
    const problem = checkPastRange(at, undefined, nowMs)
    if (problem) return { ok: false, errorKey: `past.${problem}` }
    return {
      ok: true,
      result: {
        kind: 'diaper',
        patch: {
          diaper_type: draft.diaperType,
          changed_at: at!,
        },
      },
    }
  }

  if (draft.kind === 'nursing') {
    const start = instant(draft.startInput)
    const end = instant(draft.endInput)
    const problem = checkPastRange(start, end, nowMs)
    if (problem) return { ok: false, errorKey: `past.${problem}` }
    return {
      ok: true,
      result: {
        kind: 'nursing',
        patch: {
          side: draft.side,
          started_at: start!,
          ended_at: end!,
        },
      },
    }
  }

  const start = instant(draft.startInput)
  const end = instant(draft.endInput)
  const problem = checkPastRange(start, end, nowMs)
  if (problem) return { ok: false, errorKey: `past.${problem}` }
  return {
    ok: true,
    result: {
      kind: 'sleep',
      patch: {
        started_at: start!,
        ended_at: end!,
      },
    },
  }
}
