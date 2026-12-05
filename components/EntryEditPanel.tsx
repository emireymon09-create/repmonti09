'use client'

import { useState } from 'react'
import { legacyBottleLine } from '@/components/BottleEditPanel'
import { LeftoverField, type LeftoverValue } from '@/components/LeftoverField'
import { Btn } from '@/components/ui'
import { updateDiaper, updateFeeding, updateNursing, updateSleep } from '@/lib/db'
import { validateEntryEdit } from '@/lib/entryEdit'
import { DISPLAY_UNIT, mlToUnit, toHouseholdInputValue } from '@/lib/format'
import { useT } from '@/lib/i18n/react'
import type { LegacySplit } from '@/lib/milkEstimate'
import type {
  DiaperChange,
  DiaperType,
  Feeding,
  FeedingType,
  NursingSession,
  Side,
  SleepSession,
  WithPending,
} from '@/lib/types'

export type EditableRow =
  | { kind: 'feeding'; row: WithPending<Feeding>; estimate?: LegacySplit }
  | { kind: 'diaper'; row: WithPending<DiaperChange> }
  | { kind: 'nursing'; row: WithPending<NursingSession> }
  | { kind: 'sleep'; row: WithPending<SleepSession> }

type Props = {
  target: EditableRow
  idPrefix: string
  maxInput: string
  onCancel: () => void
  onError: (message: string) => void
  onSaved: (message: string) => void
}

/**
 * Shared inline edit panel for plain (non-inventory) feedings, diapers,
 * nursing sessions, and sleep sessions. Used by both SectionPage and History
 * so both screens share identical layout (`row-wrap` on multi-button pickers)
 * and validation (`validateEntryEdit` / `checkPastRange`).
 */
export function EntryEditPanel({ target, idPrefix, maxInput, onCancel, onError, onSaved }: Props) {
  const { t, lang } = useT()
  const [busy, setBusy] = useState(false)

  const [fType, setFType] = useState<FeedingType>(() =>
    target.kind === 'feeding' ? target.row.feeding_type : 'bottle',
  )
  const [fAmount, setFAmount] = useState(() =>
    target.kind === 'feeding' && target.row.amount_ml != null
      ? String(mlToUnit(target.row.amount_ml, DISPLAY_UNIT))
      : '',
  )
  const [fAt, setFAt] = useState(() =>
    target.kind === 'feeding' ? toHouseholdInputValue(new Date(target.row.fed_at)) : '',
  )
  const [fLeftover, setFLeftover] = useState<LeftoverValue>(() => ({
    ml: target.kind === 'feeding' ? (target.row.leftover_ml ?? null) : null,
    bad: false,
  }))

  const [dType, setDType] = useState<DiaperType>(() =>
    target.kind === 'diaper' ? target.row.diaper_type : 'both',
  )
  const [dAt, setDAt] = useState(() =>
    target.kind === 'diaper' ? toHouseholdInputValue(new Date(target.row.changed_at)) : '',
  )

  const [nSide, setNSide] = useState<Side>(() =>
    target.kind === 'nursing' ? target.row.side : 'left',
  )
  const [nStart, setNStart] = useState(() =>
    target.kind === 'nursing' ? toHouseholdInputValue(new Date(target.row.started_at)) : '',
  )
  const [nEnd, setNEnd] = useState(() =>
    target.kind === 'nursing' && target.row.ended_at
      ? toHouseholdInputValue(new Date(target.row.ended_at))
      : '',
  )

  const [sStart, setSStart] = useState(() =>
    target.kind === 'sleep' ? toHouseholdInputValue(new Date(target.row.started_at)) : '',
  )
  const [sEnd, setSEnd] = useState(() =>
    target.kind === 'sleep' && target.row.ended_at
      ? toHouseholdInputValue(new Date(target.row.ended_at))
      : '',
  )

  async function save() {
    if (busy) return
    const check = validateEntryEdit(
      target.kind === 'feeding'
        ? {
            kind: 'feeding',
            feedingType: fType,
            amountText: fAmount,
            leftoverMl: fLeftover.ml,
            leftoverBad: fLeftover.bad,
            atInput: fAt,
          }
        : target.kind === 'diaper'
          ? { kind: 'diaper', diaperType: dType, atInput: dAt }
          : target.kind === 'nursing'
            ? { kind: 'nursing', side: nSide, startInput: nStart, endInput: nEnd }
            : { kind: 'sleep', startInput: sStart, endInput: sEnd },
      Date.now(),
    )

    if (!check.ok) {
      const vars = check.errorVars?.unit
        ? { ...check.errorVars, unit: t(`unit.${DISPLAY_UNIT}`) }
        : check.errorVars
      onError(t(check.errorKey, vars))
      return
    }

    setBusy(true)
    const { result } = check
    const res =
      result.kind === 'feeding'
        ? await updateFeeding(target.row.id, result.patch, { queueOnly: !!target.row.pending })
        : result.kind === 'diaper'
          ? await updateDiaper(target.row.id, result.patch)
          : result.kind === 'nursing'
            ? await updateNursing(target.row.id, result.patch)
            : await updateSleep(target.row.id, result.patch)
    setBusy(false)

    if (res.error) {
      onError(t('common.couldNotSave', { error: res.error }))
      return
    }
    onSaved(res.queued ? t('common.queued') : t('common.saved'))
  }

  const buttons = (
    <div className="row-tight">
      <Btn disabled={busy} onClick={save}>
        {t('common.save')}
      </Btn>
      <Btn variant="quiet" onClick={onCancel}>
        {t('common.cancel')}
      </Btn>
    </div>
  )

  if (target.kind === 'feeding') {
    return (
      <div className="edit-panel">
        <div className="row row-wrap">
          {(['bottle', 'solid', 'nursing'] as FeedingType[]).map((type) => (
            <Btn
              key={type}
              variant={fType === type ? 'action' : 'quiet'}
              onClick={() => setFType(type)}
            >
              {t(`feedingButton.${type}`)}
            </Btn>
          ))}
        </div>
        {fType === 'bottle' && (
          <input
            className="input narrow"
            value={fAmount}
            onChange={(e) => setFAmount(e.target.value)}
            inputMode="decimal"
            placeholder={t(`unit.${DISPLAY_UNIT}`)}
            aria-label={t('history.amountIn', { unit: t(`unit.${DISPLAY_UNIT}`) })}
          />
        )}
        {fType === 'bottle' && target.estimate && (
          <p className="meta">
            {legacyBottleLine({ ...target.row, leftover_ml: null }, target.estimate, lang)}{' '}
            {t('bottle.estimatedHint')}
          </p>
        )}
        {fType === 'bottle' && (
          <LeftoverField
            key={target.row.id}
            id={`${idPrefix}-leftover`}
            initialMl={target.row.leftover_ml ?? null}
            disabled={busy}
            onChange={setFLeftover}
          />
        )}
        <input
          type="datetime-local"
          className="input"
          value={fAt}
          onChange={(e) => setFAt(e.target.value)}
          max={maxInput}
          aria-label={t('common.timeItHappened')}
        />
        {buttons}
      </div>
    )
  }

  if (target.kind === 'diaper') {
    return (
      <div className="edit-panel">
        <div className="row row-wrap">
          {(['wet', 'dirty', 'both'] as DiaperType[]).map((type) => (
            <Btn
              key={type}
              variant={dType === type ? 'action' : 'quiet'}
              onClick={() => setDType(type)}
            >
              {t(`diaperButton.${type}`)}
            </Btn>
          ))}
        </div>
        <input
          type="datetime-local"
          className="input"
          value={dAt}
          onChange={(e) => setDAt(e.target.value)}
          max={maxInput}
          aria-label={t('common.timeItHappened')}
        />
        {buttons}
      </div>
    )
  }

  if (target.kind === 'nursing') {
    return (
      <div className="edit-panel">
        <div className="row">
          {(['left', 'right'] as Side[]).map((s) => (
            <Btn key={s} variant={nSide === s ? 'action' : 'quiet'} onClick={() => setNSide(s)}>
              {t(`sideButton.${s}`)}
            </Btn>
          ))}
        </div>
        <label className="label" htmlFor={`${idPrefix}-nursing-start`}>
          {t('common.started')}
        </label>
        <input
          id={`${idPrefix}-nursing-start`}
          type="datetime-local"
          className="input"
          value={nStart}
          onChange={(e) => setNStart(e.target.value)}
          max={maxInput}
        />
        <label className="label" htmlFor={`${idPrefix}-nursing-end`}>
          {t('common.ended')}
        </label>
        <input
          id={`${idPrefix}-nursing-end`}
          type="datetime-local"
          className="input"
          value={nEnd}
          onChange={(e) => setNEnd(e.target.value)}
          max={maxInput}
        />
        {buttons}
      </div>
    )
  }

  return (
    <div className="edit-panel">
      <label className="label" htmlFor={`${idPrefix}-sleep-start`}>
        {t('common.started')}
      </label>
      <input
        id={`${idPrefix}-sleep-start`}
        type="datetime-local"
        className="input"
        value={sStart}
        onChange={(e) => setSStart(e.target.value)}
        max={maxInput}
      />
      <label className="label" htmlFor={`${idPrefix}-sleep-end`}>
        {t('common.ended')}
      </label>
      <input
        id={`${idPrefix}-sleep-end`}
        type="datetime-local"
        className="input"
        value={sEnd}
        onChange={(e) => setSEnd(e.target.value)}
        max={maxInput}
      />
      {buttons}
    </div>
  )
}
