import React, { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Popover as HPopover, Transition } from '@headlessui/react';
import Button from './Button';

// Color tokens aligned with Button/Dropdown
const colorMap = {
  primary: {
    ring: 'focus:ring-primary-400/60',
    border: 'border-primary-300 dark:border-primary-500/40',
    head: 'text-primary-700 dark:text-primary-200',
  },
  secondary: {
    ring: 'focus:ring-slate-400/60',
    border: 'border-slate-300 dark:border-slate-600',
    head: 'text-slate-800 dark:text-slate-200',
  },
  success: { ring: 'focus:ring-emerald-400/60', border: 'border-emerald-300 dark:border-emerald-500/50', head: 'text-emerald-700 dark:text-emerald-200' },
  danger: { ring: 'focus:ring-rose-400/60', border: 'border-rose-300 dark:border-rose-500/50', head: 'text-rose-700 dark:text-rose-200' },
  warning: { ring: 'focus:ring-amber-400/60', border: 'border-amber-300 dark:border-amber-500/50', head: 'text-amber-700 dark:text-amber-200' },
  info: { ring: 'focus:ring-cyan-400/60', border: 'border-cyan-300 dark:border-cyan-500/50', head: 'text-cyan-700 dark:text-cyan-200' },
  purple: { ring: 'focus:ring-violet-400/60', border: 'border-violet-300 dark:border-violet-500/50', head: 'text-violet-700 dark:text-violet-200' },
  pink: { ring: 'focus:ring-pink-400/60', border: 'border-pink-300 dark:border-pink-500/50', head: 'text-pink-700 dark:text-pink-200' },
  teal: { ring: 'focus:ring-teal-400/60', border: 'border-teal-300 dark:border-teal-500/50', head: 'text-teal-700 dark:text-teal-200' },
  indigo: { ring: 'focus:ring-indigo-400/60', border: 'border-indigo-300 dark:border-indigo-500/50', head: 'text-indigo-700 dark:text-indigo-200' },
}

// panel variants
const panelVariant = (variant, color) => {
  const tok = colorMap[color] || colorMap.secondary
  switch (variant) {
    case 'outline':
      return `bg-white/95 dark:bg-gray-900/95 border ${tok.border}`
    case 'solid':
      return `bg-white dark:bg-gray-900 border ${tok.border}`
    case 'glass':
      return 'bg-white/60 dark:bg-gray-800/50 backdrop-blur-xl border border-white/30 dark:border-gray-700/40'
    case 'soft':
    default:
      return `bg-white dark:bg-gray-900 border ${tok.border}`
  }
}

// placements map to absolute position and origins
const placeMap = {
  'bottom-start': { pos: 'ltr:left-0 rtl:right-0 mt-2', origin: 'origin-top-left' },
  'bottom-end': { pos: 'ltr:right-0 rtl:left-0 mt-2', origin: 'origin-top-right' },
  'top-start': { pos: 'ltr:left-0 rtl:right-0 -mt-2 bottom-full mb-2', origin: 'origin-bottom-left' },
  'top-end': { pos: 'ltr:right-0 rtl:left-0 -mt-2 bottom-full mb-2', origin: 'origin-bottom-right' },
  'right': { pos: 'ltr:left-full rtl:right-full ltr:ml-2 rtl:mr-2 top-0', origin: 'origin-left' },
  'left': { pos: 'ltr:right-full rtl:left-full ltr:mr-2 rtl:ml-2 top-0', origin: 'origin-right' },
}

// transition presets
const T = {
  scale: { enter: 'transition duration-150 ease-out', enterFrom: 'opacity-0 scale-95', enterTo: 'opacity-100 scale-100', leave: 'transition duration-100 ease-in', leaveFrom: 'opacity-100 scale-100', leaveTo: 'opacity-0 scale-95' },
  fade: { enter: 'transition duration-150 ease-out', enterFrom: 'opacity-0', enterTo: 'opacity-100', leave: 'transition duration-100 ease-in', leaveFrom: 'opacity-100', leaveTo: 'opacity-0' },
  slide: { enter: 'transition duration-150 ease-out', enterFrom: 'opacity-0 translate-y-1', enterTo: 'opacity-100 translate-y-0', leave: 'transition duration-100 ease-in', leaveFrom: 'opacity-100 translate-y-0', leaveTo: 'opacity-0 translate-y-1' },
}

// items: optional quick actions footer
const Popover = ({
  label = 'Popover',
  children,
  title,
  description,
  actions, // [{label, onClick, variant?, color?}]
  color = 'indigo',
  variant = 'soft', // 'soft' | 'outline' | 'solid' | 'glass'
  size = 'md', // 'sm' | 'md' | 'lg'
  round = 'default', // 'default' | 'pill'
  placement = 'bottom-start',
  transition = 'scale', // 'scale' | 'fade' | 'slide'
  className = '',
  panelClassName = '',
}) => {
  const tok = colorMap[color] || colorMap.indigo
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const [computedPlacement, setComputedPlacement] = useState(placement)
  const P = useMemo(() => placeMap[computedPlacement] || placeMap['bottom-start'], [computedPlacement])
  const Tr = T[transition] || T.scale

  // compute best placement to keep panel within viewport
  const computePlacement = () => {
    try {
      const btn = buttonRef.current
      const panel = panelRef.current
      if (!btn || !panel) return placement
      const btnRect = btn.getBoundingClientRect()
      // Temporarily make panel visible to measure
      const prevVis = panel.style.visibility
      const prevDisp = panel.style.display
      panel.style.visibility = 'hidden'
      panel.style.display = 'block'
      const panelRect = panel.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      let horiz = (placement.endsWith('end') ? 'end' : 'start')
      let vert = (placement.startsWith('top') ? 'top' : placement.startsWith('bottom') ? 'bottom' : 'bottom')
      // Horizontal flip if overflow right/left
      const willOverflowRight = (btnRect.left + panelRect.width) > vw
      const willOverflowLeft = (btnRect.right - panelRect.width) < 0
      if (willOverflowRight) horiz = 'end'
      if (willOverflowLeft) horiz = 'start'
      // Vertical flip if overflow bottom/top
      const willOverflowBottom = (btnRect.bottom + panelRect.height) > vh
      const willOverflowTop = (btnRect.top - panelRect.height) < 0
      if (willOverflowBottom) vert = 'top'
      if (willOverflowTop) vert = 'bottom'
      panel.style.visibility = prevVis
      panel.style.display = prevDisp
      return `${vert}-${horiz}`
    } catch {
      return placement
    }
  }

  useEffect(() => {
    const onResize = () => setComputedPlacement(computePlacement())
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, true)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
    }
  }, [])

  return (
    <HPopover as="div" className={`relative inline-block text-left ${className}`}>
      {({ open }) => {
        useEffect(() => {
          if (open) {
            const id = requestAnimationFrame(() => setComputedPlacement(computePlacement()))
            return () => cancelAnimationFrame(id)
          }
        }, [open])
        return (
          <>
            <HPopover.Button
              as={Button}
              ref={buttonRef}
              variant={variant === 'glass' ? 'soft' : (variant === 'solid' ? 'solid' : variant)}
              color={color}
              size={size}
              round={round}
            >
              {label}
            </HPopover.Button>

            <Transition
              as={Fragment}
              enter={Tr.enter}
              enterFrom={Tr.enterFrom}
              enterTo={Tr.enterTo}
              leave={Tr.leave}
              leaveFrom={Tr.leaveFrom}
              leaveTo={Tr.leaveTo}
            >
              <HPopover.Panel ref={panelRef} className={`absolute z-40 ${P.pos} min-w-64 max-w-sm ${P.origin} ${panelVariant(variant, color)} rounded-xl shadow-lg ring-1 ${tok.ring} p-4 focus:outline-none ${panelClassName}`}>
                {(title || description) && (
                  <div className="mb-2">
                    {title && <div className={`text-sm font-semibold ${tok.head}`}>{title}</div>}
                    {description && <div className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{description}</div>}
                  </div>
                )}
                <div className="text-sm text-gray-700 dark:text-gray-200">
                  {children}
                </div>
                {Array.isArray(actions) && actions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-800 flex items-center justify-end gap-2">
                    {actions.map((a, idx) => (
                      <Button key={idx} size="sm" color={a.color || color} variant={a.variant || 'outline'} onClick={a.onClick}>
                        {a.label}
                      </Button>
                    ))}
                  </div>
                )}
              </HPopover.Panel>
            </Transition>
          </>
        )
      }}
    </HPopover>
  )
}

export default Popover;
