'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Reusable custom responsive dropdown matching the SK TOUR & TRAVEL design system.
 * Full keyboard support: ArrowDown / ArrowUp / Home / End / Enter / Escape.
 * Supports string options OR { value, label } objects and hidden form input (`name`).
 */
export default function SelectDropdown({
  value,
  onChange,
  options = [],
  name,
  ariaLabel,
  className = '',
  compact = false,
}) {
  const [open, setOpen] = useState(false)
  const [hiIndex, setHiIndex] = useState(0)
  const wrapRef = useRef(null)
  const listRef = useRef(null)

  const normalized = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  )
  const activeIdx = Math.max(
    0,
    normalized.findIndex((o) => o.value === value)
  )
  const current = normalized[activeIdx] || normalized[0]

  useEffect(() => {
    if (!open) return
    setHiIndex(activeIdx)
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, activeIdx])

  useEffect(() => {
    if (!open) return
    const item = listRef.current?.querySelector(`[data-index="${hiIndex}"]`)
    if (item) item.scrollIntoView({ block: 'nearest' })
  }, [open, hiIndex])

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setOpen(true)
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHiIndex((i) => Math.min(normalized.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHiIndex((i) => Math.max(0, i - 1))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setHiIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setHiIndex(normalized.length - 1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      const chosen = normalized[hiIndex]
      if (chosen) onChange(chosen.value)
      setOpen(false)
    }
  }

  return (
    <div ref={wrapRef} className="relative w-full min-w-0">
      {name && <input type="hidden" name={name} value={current?.value ?? ''} />}
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={handleKeyDown}
        className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-line bg-white text-left font-medium text-ink shadow-sm outline-none transition hover:border-slate-300 focus:border-gold focus:ring-2 focus:ring-gold/25 ${
          compact ? 'min-h-[40px] px-3 py-2 text-xs' : 'min-h-[44px] px-3.5 py-2.5 text-sm'
        } ${className}`}
      >
        <span className="truncate">{current?.label ?? ''}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 text-ink/70 transition-transform duration-200 ${
            open ? 'rotate-180 text-brand' : ''
          }`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label={ariaLabel || 'Options'}
          className="animate-g-pop absolute inset-x-0 top-full z-50 mt-1.5 max-h-52 overflow-y-auto rounded-xl border border-line bg-card p-1 shadow-2xl"
        >
          {normalized.map((opt, idx) => {
            const active = opt.value === current?.value
            const highlighted = idx === hiIndex
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  data-index={idx}
                  data-active={active}
                  onMouseEnter={() => setHiIndex(idx)}
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left font-medium transition ${
                    compact ? 'text-xs' : 'text-sm'
                  } ${
                    active
                      ? 'bg-[var(--tab-active)] font-bold text-white shadow-sm'
                      : highlighted
                      ? 'bg-paper text-ink'
                      : 'text-ink hover:bg-paper'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <span className="shrink-0 text-xs">✓</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
