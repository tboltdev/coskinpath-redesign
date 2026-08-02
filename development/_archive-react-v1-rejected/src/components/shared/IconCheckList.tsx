import { Icon } from '../icons/Icon'
import { RichText } from './RichText'

export interface CheckItem {
  lead?: string
  body: string
}

interface IconCheckListProps {
  items: (string | CheckItem)[]
  listLead?: string
  /** Single-column, capped width (DESIGN.md ".icon-list.single-col") — used by About's approach/why lists. */
  singleCol?: boolean
  className?: string
}

// Shared checkmark list — DESIGN.md ".icon-list" / ".icon-list-item". Used for
// Home's "Our Commitment" list and About's "We do this by focusing on" /
// "Laboratory Highlights" / "Our commitment is reflected in" lists.
export function IconCheckList({ items, listLead, singleCol, className = '' }: IconCheckListProps) {
  return (
    <div className={className}>
      {listLead && (
        <span className="font-ui font-bold uppercase text-[0.8125rem] tracking-[0.04em] text-ink-900 mb-4 block">
          {listLead}
        </span>
      )}
      <ul
        className={
          singleCol
            ? 'grid grid-cols-1 gap-x-6 gap-y-4 max-w-[760px] reveal'
            : 'grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 reveal'
        }
      >
        {items.map((item, i) => {
          const lead = typeof item === 'string' ? undefined : item.lead
          const body = typeof item === 'string' ? item : item.body
          return (
            <li key={i} className="flex gap-3 items-start">
              <Icon name="check" className="text-garnet-700 flex-shrink-0 mt-[3px] text-[1.25rem] bg-surface-tint rounded-full p-[5px] box-content" />
              <p className="m-0">
                {lead && <strong>{lead}</strong>}
                {lead && ' — '}
                <RichText as="span" text={body} />
              </p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
