'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, X } from 'lucide-react'

type MultiSelectDropdownProps = {
  options: string[]
  value: string[]
  onChange: (values: string[]) => void
  placeholder: string
  disabled?: boolean
  searchable?: boolean
  selectAll?: boolean
}

export function MultiSelectDropdown({
  options,
  value,
  onChange,
  placeholder,
  disabled = false,
  searchable = true,
  selectAll = false,
}: MultiSelectDropdownProps) {
  const instanceId = useId()
  const listboxId = `${instanceId}-listbox`
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<Array<HTMLDivElement | null>>([])
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 })
  const filteredOptions = options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase()))

  const updatePosition = useCallback(() => {
    const rect = rootRef.current?.getBoundingClientRect()
    if (rect) setPosition({ top: rect.bottom + 4, left: rect.left, width: rect.width })
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
  }, [])

  const toggleOpen = useCallback(() => {
    if (disabled) return
    if (open) {
      close()
      return
    }
    updatePosition()
    setActiveIndex(0)
    setOpen(true)
  }, [close, disabled, open, updatePosition])

  const toggleOption = useCallback((option: string) => {
    onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option])
  }, [onChange, value])

  const moveActive = useCallback((direction: 1 | -1) => {
    if (!filteredOptions.length) return
    if (document.activeElement === searchRef.current) {
      const firstOrLast = direction === 1 ? 0 : filteredOptions.length - 1
      setActiveIndex(firstOrLast)
      optionRefs.current[firstOrLast]?.focus()
      return
    }
    const nextIndex = (activeIndex + direction + filteredOptions.length) % filteredOptions.length
    setActiveIndex(nextIndex)
    optionRefs.current[nextIndex]?.focus()
  }, [activeIndex, filteredOptions])

  const onKeyDown = useCallback((event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
      rootRef.current?.focus()
      return
    }
    if (!open && ['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault()
      toggleOpen()
      return
    }
    if (!open) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveActive(1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveActive(-1)
    } else if ((event.key === 'Enter' || event.key === ' ') && (event.target as HTMLElement).getAttribute('role') === 'option') {
      event.preventDefault()
      const option = filteredOptions[activeIndex]
      if (option) toggleOption(option)
    } else if (event.key === 'Enter' && event.target === searchRef.current) {
      event.preventDefault()
    }
  }, [activeIndex, close, filteredOptions, moveActive, open, toggleOpen, toggleOption])

  useEffect(() => {
    if (!open) return
    if (searchable) searchRef.current?.focus()
    const update = () => updatePosition()
    const onOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node
      if (!rootRef.current?.contains(target) && !panelRef.current?.contains(target)) close()
    }
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    document.addEventListener('mousedown', onOutsideClick)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
      document.removeEventListener('mousedown', onOutsideClick)
    }
  }, [close, open, searchable, updatePosition])

  useEffect(() => {
    if (activeIndex >= filteredOptions.length) setActiveIndex(Math.max(0, filteredOptions.length - 1))
  }, [activeIndex, filteredOptions.length])

  const dropdown = open && typeof document !== 'undefined' ? createPortal(
    <div
      ref={panelRef}
      className="fixed z-[1000] flex max-h-[min(80vh,320px)] flex-col overflow-hidden rounded-lg border border-input bg-background shadow-xl"
      style={{ top: position.top, left: position.left, width: position.width }}
      onKeyDown={onKeyDown}
    >
      {searchable && (
        <div className="border-b border-border p-2">
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setActiveIndex(0) }}
            placeholder="Search..."
            aria-label={`Search ${placeholder}`}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15"
          />
        </div>
      )}
      {selectAll && (
        <div className="flex items-center justify-between border-b border-border px-3 py-2 text-sm">
          <button type="button" className="font-medium text-primary hover:underline" onClick={() => onChange([...options])}>
            Select All
          </button>
          <button type="button" className="font-medium text-muted-foreground hover:text-foreground" onClick={() => onChange([])}>
            Clear
          </button>
        </div>
      )}
      <div id={listboxId} role="listbox" aria-multiselectable="true" className="min-h-0 max-h-60 flex-1 overflow-y-auto p-1">
        {filteredOptions.length ? filteredOptions.map((option, index) => {
          const selected = value.includes(option)
          return (
            <div
              key={option}
              ref={(element) => { optionRefs.current[index] = element }}
              role="option"
              aria-selected={selected}
              tabIndex={index === activeIndex ? 0 : -1}
              onFocus={() => setActiveIndex(index)}
              onClick={() => toggleOption(option)}
              className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground outline-none hover:bg-muted focus:bg-muted"
            >
              <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center rounded border ${selected ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-background'}`}>
                {selected && <Check className="size-3" />}
              </span>
              <span>{option}</span>
            </div>
          )
        }) : <p className="px-3 py-3 text-sm text-muted-foreground">No options found.</p>}
      </div>
    </div>,
    document.body
  ) : null

  return (
    <>
      <div
        ref={rootRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={placeholder}
        aria-disabled={disabled}
        onClick={toggleOpen}
        onKeyDown={onKeyDown}
        className={`flex min-h-12 w-full items-center gap-2 rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground shadow-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15 ${disabled ? 'cursor-not-allowed bg-muted text-muted-foreground opacity-70' : 'cursor-pointer'}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden">
          {value.length ? (
            <>
              {value.slice(0, 2).map((selected) => (
                <span key={selected} className="inline-flex max-w-[45%] shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs text-foreground">
                  <span className="truncate">{selected}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${selected}`}
                    onClick={(event) => { event.stopPropagation(); onChange(value.filter((item) => item !== selected)) }}
                    className="rounded-full hover:text-destructive"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
              {value.length > 2 && <span className="shrink-0 text-xs text-muted-foreground">+{value.length - 2} more</span>}
            </>
          ) : <span className="truncate text-muted-foreground">{placeholder}</span>}
        </div>
        <ChevronDown className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </div>
      {dropdown}
    </>
  )
}
