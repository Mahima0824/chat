import React, { useState, useCallback, useRef } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const Accordion = ({
  items = [],
  defaultOpenIds = [],
  variant = 'default',
  rounded = 'lg',
  allowMultiple = false,
  className = '',
  color = 'indigo',
  density = 'md',
  separated = false,
  showControls = false,
  chevronPosition = 'right',
}) => {
  const [openIds, setOpenIds] = useState(new Set(defaultOpenIds))
  const headerRefs = useRef([])

  const toggle = useCallback((id) => {
    setOpenIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        if (!allowMultiple) next.clear()
        next.add(id)
      }
      return next
    })
  }, [allowMultiple])

  const containerBase = 'w-full overflow-hidden'
  const r = rounded === 'xl' ? 'rounded-xl' : rounded === 'md' ? 'rounded-md' : 'rounded-lg'
  const pad = density === 'sm' ? 'px-4 py-2' : density === 'lg' ? 'px-5 py-4' : 'px-4 py-3'

  const colorMap = {
    indigo: {
      softBg: 'bg-indigo-50 dark:bg-indigo-500/10',
      softText: 'text-indigo-700 dark:text-indigo-200',
      softBorder: 'border-indigo-200 dark:border-indigo-500/30',
      solidBg: 'bg-indigo-600 text-white',
      border: 'border-indigo-500',
      grad: 'from-indigo-500 via-blue-600 to-blue-700',
    },
    emerald: {
      softBg: 'bg-emerald-50 dark:bg-emerald-500/10',
      softText: 'text-emerald-700 dark:text-emerald-200',
      softBorder: 'border-emerald-200 dark:border-emerald-500/30',
      solidBg: 'bg-emerald-600 text-white',
      border: 'border-emerald-500',
      grad: 'from-emerald-500 via-teal-500 to-teal-700',
    },
    rose: {
      softBg: 'bg-rose-50 dark:bg-rose-500/10',
      softText: 'text-rose-700 dark:text-rose-200',
      softBorder: 'border-rose-200 dark:border-rose-500/30',
      solidBg: 'bg-rose-600 text-white',
      border: 'border-rose-500',
      grad: 'from-rose-500 via-pink-500 to-pink-700',
    },
    amber: {
      softBg: 'bg-amber-50 dark:bg-amber-500/10',
      softText: 'text-amber-700 dark:text-amber-200',
      softBorder: 'border-amber-200 dark:border-amber-500/30',
      solidBg: 'bg-amber-500 text-white',
      border: 'border-amber-500',
      grad: 'from-amber-400 via-orange-500 to-orange-700',
    },
    cyan: {
      softBg: 'bg-cyan-50 dark:bg-cyan-500/10',
      softText: 'text-cyan-700 dark:text-cyan-200',
      softBorder: 'border-cyan-200 dark:border-cyan-500/30',
      solidBg: 'bg-cyan-600 text-white',
      border: 'border-cyan-500',
      grad: 'from-cyan-500 via-sky-500 to-blue-600',
    },
    slate: {
      softBg: 'bg-slate-100 dark:bg-slate-700/30',
      softText: 'text-slate-800 dark:text-slate-200',
      softBorder: 'border-slate-200 dark:border-slate-600',
      solidBg: 'bg-slate-700 text-white',
      border: 'border-slate-500',
      grad: 'from-slate-600 via-slate-700 to-slate-900',
    },
    purple: {
      softBg: 'bg-purple-50 dark:bg-violet-600/15',
      softText: 'text-purple-700 dark:text-violet-200',
      softBorder: 'border-purple-200 dark:border-violet-500/40',
      solidBg: 'bg-purple-600 text-white',
      border: 'border-purple-500',
      grad: 'from-fuchsia-500 via-violet-600 to-purple-700',
    },
    pink: {
      softBg: 'bg-pink-50 dark:bg-pink-500/15',
      softText: 'text-pink-700 dark:text-pink-200',
      softBorder: 'border-pink-200 dark:border-pink-500/40',
      solidBg: 'bg-pink-600 text-white',
      border: 'border-pink-500',
      grad: 'from-pink-500 via-rose-500 to-rose-700',
    },
    teal: {
      softBg: 'bg-teal-50 dark:bg-teal-500/15',
      softText: 'text-teal-700 dark:text-teal-200',
      softBorder: 'border-teal-200 dark:border-teal-500/40',
      solidBg: 'bg-teal-600 text-white',
      border: 'border-teal-500',
      grad: 'from-teal-500 via-emerald-500 to-emerald-700',
    },
    primary: {
      softBg: 'bg-primary-500/10 dark:bg-primary-500/15',
      softText: 'text-primary-700 dark:text-primary-200',
      softBorder: 'border-primary-500/50 dark:border-primary-500/40',
      solidBg: 'bg-primary text-white',
      border: 'border-primary-500',
      grad: 'from-primary-500 via-indigo-500 to-indigo-700',
    },
  }

  const col = colorMap[color] || colorMap.indigo

  // Simplified wrapper classes
  const getWrapperClasses = () => {
    if (separated) return ''

    const baseClasses = `${r} overflow-hidden`

    switch (variant) {
      case 'bordered':
        return `${baseClasses} border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700`
      case 'shadow':
        return `${baseClasses} shadow-sm`
      case 'flush':
        return `${baseClasses} divide-y divide-gray-200 dark:divide-gray-700`
      case 'ghost':
        return `${baseClasses}`
      case 'soft-color':
        return `${baseClasses} border border-transparent`
      case 'left-accent':
        return `${baseClasses} border border-transparent`
      case 'gradient':
        return `${baseClasses}`
      default:
        return `${baseClasses} border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700`
    }
  }

  const wrapperCls = getWrapperClasses()

  return (
    <div className={`${containerBase} ${className}`}>
      {showControls && allowMultiple && (
        <div className='mb-3 flex items-center gap-2'>
          <button type='button' onClick={() => setOpenIds(new Set(items.map(i => i.id)))} className='px-3 py-1.5 text-sm rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'>Expand all</button>
          <button type='button' onClick={() => setOpenIds(new Set())} className='px-3 py-1.5 text-sm rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'>Collapse all</button>
        </div>
      )}

      <div className={wrapperCls}>
        {items.map((it, idx) => {
          const itemId = it.id ?? idx
          const isOpen = openIds.has(itemId)
          const disabled = !!it.disabled

          // Simplified header styling
          const getHeaderClasses = () => {
            let classes = `w-full ${pad} flex items-center gap-3 ltr:text-left rtl:text-right select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 transition-colors`

            if (chevronPosition === 'left') {
              classes += ' flex-row-reverse justify-between'
            } else {
              classes += ' justify-between'
            }

            if (isOpen) {
              classes += ' bg-gray-50 dark:bg-gray-800/70'
            } else {
              classes += ' hover:bg-gray-50 dark:hover:bg-gray-800/60'
            }

            if (disabled) {
              classes += ' opacity-50 cursor-not-allowed'
            }

            // Variant-specific styles
            switch (variant) {
              case 'soft-color':
                classes += ` ${col.softBg} ${col.softText}`
                break
              case 'left-accent':
                classes += ` ltr:border-l-4 rtl:border-r-4 ${col.border}`
                break
              case 'gradient':
                classes += ` text-white bg-gradient-to-r ${col.grad}`
                break
            }
            return classes
          }

          const headerId = `acc-h-${itemId}`
          const panelId = `acc-p-${itemId}`

          return (
            <div key={itemId} className={`bg-white dark:bg-gray-800 ${separated ? `${r} border border-gray-200 dark:border-gray-700 mb-3 last:mb-0` : ''}`}>
              <button type="button" id={headerId} aria-controls={panelId}
                onClick={() => {
                  if (!disabled) {
                    toggle(itemId)
                  }
                }}
                onKeyDown={(e) => {
                  if (disabled) return
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(itemId)
                  }
                  // Arrow key navigation
                  else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault()
                    const next = Math.min(items.length - 1, idx + 1)
                    headerRefs.current[next]?.focus()
                  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault()
                    const prev = Math.max(0, idx - 1)
                    headerRefs.current[prev]?.focus()
                  } else if (e.key === 'Home') {
                    e.preventDefault()
                    headerRefs.current[0]?.focus()
                  } else if (e.key === 'End') {
                    e.preventDefault()
                    headerRefs.current[items.length - 1]?.focus()
                  }
                }}
                ref={(el) => (headerRefs.current[idx] = el)}
                className={getHeaderClasses()}
                aria-expanded={isOpen}
              >
                <div className='flex items-center gap-3 min-w-0 flex-1'>
                  {it.icon && (
                    <span className='text-xl shrink-0 text-gray-500 dark:text-gray-400'>{it.icon}</span>
                  )}
                  <span className={`font-medium truncate ${variant === 'gradient' ? 'text-white' : 'text-gray-800 dark:text-gray-100'}`}>{it.title}</span>
                  {it.badge && (
                    <span className='ltr:ml-2 rtl:mr-2 shrink-0'>{it.badge}</span>
                  )}
                </div>

                {chevronPosition !== 'none' && (
                  <FiChevronDown
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                      } ${variant === 'gradient' ? 'text-white/90' : 'text-gray-500 dark:text-gray-400'
                      }`}
                  />
                )}
              </button>

              <div id={panelId} role="region" aria-labelledby={headerId}
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
              >
                <div className='overflow-hidden'>
                  <div className={`${density === 'lg' ? 'px-5 pb-5 pt-2' :
                      density === 'sm' ? 'px-4 pb-3 pt-1' :
                        'px-4 pb-4 pt-1'
                    } space-y-3 ${variant === 'gradient' ? 'text-white/95' : 'text-gray-700 dark:text-gray-300'
                    }`}>
                    {it.media && (
                      <div className='rounded-lg overflow-hidden'>
                        {it.media}
                      </div>
                    )}
                    <div>{it.content}</div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Accordion;