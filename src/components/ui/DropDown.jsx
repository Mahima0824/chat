import React, { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { FiChevronDown, FiMoreHorizontal } from 'react-icons/fi';
import Button from './Button';

// Design-system aligned color map
const colorMap = {
  primary: {
    btn: 'bg-primary text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600',
    soft: 'bg-primary-500/10 text-primary-700 border border-primary-500/50 hover:bg-primary-500/50 dark:bg-primary-500/15 dark:text-primary-200 dark:border-primary-400/30',
    outline: 'border border-primary-300 text-primary-700 hover:text-white hover:bg-primary-600 dark:border-primary-400/50 dark:text-primary-300 dark:hover:bg-primary-600 dark:hover:text-white',
    ghost: 'text-primary-700 hover:bg-primary-500/10 dark:text-primary-300 dark:hover:bg-primary-900/20',
    ring: 'focus:ring-2 focus:ring-primary-400/60',
    itemActive: 'bg-primary-600 text-white',
    item: 'hover:bg-primary-500/10 dark:hover:bg-primary-900/30',
    bgNone: 'bg-transparent border-none text-primary-700 dark:text-primary-300',
  },
  secondary: {
    btn: 'bg-slate-700 text-white hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700',
    soft: 'bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 dark:bg-slate-700/30 dark:text-slate-200',
    outline: 'border border-slate-300 text-slate-800 hover:bg-slate-700 hover:text-white dark:border-slate-500/60 dark:text-slate-200 dark:hover:bg-slate-700',
    ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/50',
    ring: 'focus:ring-2 focus:ring-slate-400/60',
    itemActive: 'bg-slate-700 text-white',
    item: 'hover:bg-slate-100 dark:hover:bg-slate-800/60',
    bgNone: 'bg-transparent border-none text-slate-700 dark:text-slate-300',
  },
  success: {
    btn: 'bg-emerald-600 text-white hover:bg-emerald-700',
    soft: 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100',
    outline: 'border border-emerald-300 text-emerald-700 hover:bg-emerald-600 hover:text-white',
    ghost: 'text-emerald-700 hover:bg-emerald-50',
    ring: 'focus:ring-2 focus:ring-emerald-400/60',
    itemActive: 'bg-emerald-600 text-white',
    item: 'hover:bg-emerald-50',
    bgNone: 'bg-transparent border-none text-emerald-700 dark:text-emerald-300',
  },
  danger: {
    btn: 'bg-rose-600 text-white hover:bg-rose-700',
    soft: 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100',
    outline: 'border border-rose-300 text-rose-700 hover:bg-rose-600 hover:text-white',
    ghost: 'text-rose-700 hover:bg-rose-50',
    ring: 'focus:ring-2 focus:ring-rose-400/60',
    itemActive: 'bg-rose-600 text-white',
    item: 'hover:bg-rose-50',
    bgNone: 'bg-transparent border-none text-rose-700 dark:text-rose-300',
  },
  indigo: {
    btn: 'bg-indigo-600 text-white hover:bg-indigo-700',
    soft: 'bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100',
    outline: 'border border-indigo-300 text-indigo-700 hover:bg-indigo-600 hover:text-white',
    ghost: 'text-indigo-700 hover:bg-indigo-50',
    ring: 'focus:ring-2 focus:ring-indigo-400/60',
    itemActive: 'bg-indigo-600 text-white',
    item: 'hover:bg-indigo-50',
    bgNone: 'bg-transparent border-none text-indigo-700 dark:text-indigo-300',
  },
  warning: {
    btn: 'bg-orange-500 text-white hover:bg-orange-600 dark:bg-amber-500 dark:hover:bg-amber-600',
    soft: 'bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100',
    outline: 'border border-orange-300 text-orange-700 hover:bg-orange-500 hover:text-white',
    ghost: 'text-orange-700 hover:bg-orange-50',
    ring: 'focus:ring-2 focus:ring-amber-400/60',
    itemActive: 'bg-orange-500 text-white',
    item: 'hover:bg-orange-50',
    bgNone: 'bg-transparent border-none text-orange-700 dark:text-orange-300',
  },
  info: {
    btn: 'bg-cyan-600 text-white hover:bg-cyan-700',
    soft: 'bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100',
    outline: 'border border-cyan-300 text-cyan-700 hover:bg-cyan-600 hover:text-white',
    ghost: 'text-cyan-700 hover:bg-cyan-50',
    ring: 'focus:ring-2 focus:ring-cyan-400/60',
    itemActive: 'bg-cyan-600 text-white',
    item: 'hover:bg-cyan-50',
    bgNone: 'bg-transparent border-none text-cyan-700 dark:text-cyan-300',
  },
  purple: {
    btn: 'bg-purple-600 text-white hover:bg-purple-700 dark:bg-violet-600 dark:hover:bg-violet-700',
    soft: 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100',
    outline: 'border border-purple-300 text-purple-700 hover:bg-purple-600 hover:text-white',
    ghost: 'text-purple-700 hover:bg-purple-50',
    ring: 'focus:ring-2 focus:ring-violet-400/60',
    itemActive: 'bg-purple-600 text-white',
    item: 'hover:bg-purple-50',
    bgNone: 'bg-transparent border-none text-purple-700 dark:text-purple-300',
  },
  pink: {
    btn: 'bg-pink-600 text-white hover:bg-pink-700',
    soft: 'bg-pink-50 text-pink-700 border border-pink-200 hover:bg-pink-100',
    outline: 'border border-pink-300 text-pink-700 hover:bg-pink-600 hover:text-white',
    ghost: 'text-pink-700 hover:bg-pink-50',
    ring: 'focus:ring-2 focus:ring-pink-400/60',
    itemActive: 'bg-pink-600 text-white',
    item: 'hover:bg-pink-50',
    bgNone: 'bg-transparent border-none text-pink-700 dark:text-pink-300',
  },
  teal: {
    btn: 'bg-teal-600 text-white hover:bg-teal-700',
    soft: 'bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100',
    outline: 'border border-teal-300 text-teal-700 hover:bg-teal-600 hover:text-white',
    ghost: 'text-teal-700 hover:bg-teal-50',
    ring: 'focus:ring-2 focus:ring-teal-400/60',
    itemActive: 'bg-teal-600 text-white',
    item: 'hover:bg-teal-50',
    bgNone: 'bg-transparent border-none text-teal-700 dark:text-teal-300',
  },
}

// placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
const alignMap = {
  'bottom-start': 'ltr:origin-top-left rtl:origin-top-right ltr:left-0 rtl:right-0 top-full mt-1',
  'bottom-end': 'ltr:origin-top-right rtl:origin-top-left ltr:right-0 rtl:left-0 top-full mt-1',
  'top-start': 'ltr:origin-bottom-left rtl:origin-bottom-right ltr:left-0 rtl:right-0 bottom-full mb-1',
  'top-end': 'ltr:origin-bottom-right rtl:origin-bottom-left ltr:right-0 rtl:left-0 bottom-full mb-1',
}

// transition: 'scale' | 'fade' | 'slide'
const TransitionClasses = {
  scale: {
    enter: 'transition ease-out duration-150',
    enterFrom: 'transform opacity-0 scale-95',
    enterTo: 'transform opacity-100 scale-100',
    leave: 'transition ease-in duration-100',
    leaveFrom: 'transform opacity-100 scale-100',
    leaveTo: 'transform opacity-0 scale-95',
  },
  fade: {
    enter: 'transition ease-out duration-150',
    enterFrom: 'opacity-0',
    enterTo: 'opacity-100',
    leave: 'transition ease-in duration-100',
    leaveFrom: 'opacity-100',
    leaveTo: 'opacity-0',
  },
  slide: {
    enter: 'transition ease-out duration-150',
    enterFrom: 'transform opacity-0 -translate-y-1',
    enterTo: 'transform opacity-100 translate-y-0',
    leave: 'transition ease-in duration-100',
    leaveFrom: 'transform opacity-100 translate-y-0',
    leaveTo: 'transform opacity-0 translate-y-1',
  },
}

const DropDown = ({
  label = 'Dropdown',
  items = [],
  variant = 'outline',
  color = 'primary',
  size = 'md',
  disabled = false,
  icon,
  rightIcon = <FiChevronDown className="w-4 h-4" />,
  leftIcon,
  onlyIcon = false,
  className = '',
  placement = 'bottom-start',
  transition = 'scale',
  round = 'default',
  hoverSwap = false,
  justify = false,
  block = false,
  // New controlled-select API
  selectedItem,
  onSelect,
  placeholder,
  // Custom arbitrary panel (e.g., emoji picker)
  customPanel,
  // Optional controller to programmatically open/close
  controllerRef,
  ...props
}) => {
  const buttonRef = useRef(null)
  const itemsRef = useRef(null)
  const [computedPlacement, setComputedPlacement] = useState(placement)
  const menuAlign = useMemo(() => alignMap[computedPlacement] || alignMap['bottom-start'], [computedPlacement])
  const T = TransitionClasses[transition] || TransitionClasses.scale
  const c = colorMap[color] || colorMap.primary
  const isOpenRef = useRef(false)

  // compute best placement to keep menu within viewport
  const computePlacement = () => {
    try {
      const btn = buttonRef.current
      const menu = itemsRef.current
      if (!btn || !menu) return placement
      const btnRect = btn.getBoundingClientRect()
      // Temporarily make menu visible to measure natural size if hidden
      const prevStyle = menu.style.visibility
      menu.style.visibility = 'hidden'
      menu.style.display = 'block'
      const menuRect = menu.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      let horiz = (placement.endsWith('end') ? 'end' : 'start')
      let vert = (placement.startsWith('top') ? 'top' : 'bottom')
      // Horizontal flip if overflow right
      const willOverflowRight = (btnRect.left + menuRect.width) > vw
      const willOverflowLeft = btnRect.right - menuRect.width < 0
      if (willOverflowRight) horiz = 'end'
      if (willOverflowLeft) horiz = 'start'
      // Vertical flip if overflow bottom/top
      const willOverflowBottom = (btnRect.bottom + menuRect.height) > vh
      const willOverflowTop = (btnRect.top - menuRect.height) < 0
      if (willOverflowBottom) vert = 'top'
      if (willOverflowTop) vert = 'bottom'
      menu.style.visibility = prevStyle
      menu.style.display = ''
      return `${vert}-${horiz}`
    } catch {
      return placement
    }
  }

  useEffect(() => {
    const onResize = () => {
      setComputedPlacement(prev => computePlacement())
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, true)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
    }
  }, [])

  return (
    <Menu as="div" className={`relative inline-block text-left ${className}`}>
      {({ open }) => {
        // keep open state for controller
        isOpenRef.current = open
        // expose controller methods
        if (controllerRef && typeof controllerRef === 'object') {
          controllerRef.current = controllerRef.current || {}
          controllerRef.current.open = () => { if (!isOpenRef.current) buttonRef.current?.click() }
          controllerRef.current.close = () => { if (isOpenRef.current) buttonRef.current?.click() }
          controllerRef.current.toggle = () => { buttonRef.current?.click() }
        }
        // recalc when menu opens
        useEffect(() => {
          if (open) {
            // use rAF so itemsRef is mounted
            const id = requestAnimationFrame(() => setComputedPlacement(computePlacement()))
            return () => cancelAnimationFrame(id)
          }
        }, [open])
        // Handle variant mapping for Button component
        let variantToPass = variant
        let extraClass = ''

        if (variant === 'bgNone') {
          variantToPass = 'outline'
          extraClass = c.bgNone || ''
        } else if (variant === 'primary') {
          variantToPass = 'solid'
        } else if (variant === 'secondary') {
          variantToPass = 'soft'
        }

        return (
          <>
            <Menu.Button as={Button} ref={buttonRef}
              hoverSwap={false}
              variant={variantToPass}
              color={color}
              size={size}
              round={round}
              rightIcon={onlyIcon ? null : rightIcon}
              leftIcon={onlyIcon ? (icon || <FiMoreHorizontal />) : leftIcon}
              onlyIcon={onlyIcon}
              disabled={disabled}
              block={block}
              justify={justify}
              className={`${extraClass} ${props.className || ''}`}
              {...props}
            >
              {onlyIcon ? null : (selectedItem?.label ?? label ?? placeholder ?? 'Select')}
            </Menu.Button>

            <Transition as={Fragment} enter={T.enter}
              enterFrom={T.enterFrom}
              enterTo={T.enterTo}
              leave={T.leave}
              leaveFrom={T.leaveFrom}
              leaveTo={T.leaveTo}
            >
              <Menu.Items ref={itemsRef} className={`absolute z-50 ${menuAlign} min-w-48 rounded-xl  border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg p-1 focus:outline-none`}>
                {customPanel ? (
                  <div className="py-1">
                    {customPanel}
                  </div>
                ) : (
                  <div className="py-1">
                    {items.map((it) => {
                      const key = it.value ?? it.id ?? it.label;
                      const isOption = typeof onSelect === 'function';
                      const isSelected = isOption && (selectedItem?.value === it.value);
                      return (
                        <Menu.Item key={key} disabled={it.disabled}>
                          {({ active, disabled }) => (
                            <button type="button" onClick={isOption ? (() => onSelect(it)) : it.onClick}
                              className={`w-full ltr:text-left rtl:text-right flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${disabled ? 'opacity-50 cursor-not-allowed' : active ? `${c.itemActive}` : 'text-gray-700 dark:text-gray-200'} ${!active && !disabled ? `${c.item}` : ''}`}
                            >
                              {it.icon && <span className="w-4 h-4 shrink-0">{it.icon}</span>}
                              <span className={`flex-1`}>{it.label}</span>
                              {isOption && (
                                <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-primary-500' : 'bg-transparent border border-gray-300 dark:border-gray-600'}`} aria-hidden />
                              )}
                              {it.kbd && <span className="text-xs text-gray-400 dark:text-gray-500">{it.kbd}</span>}
                            </button>
                          )}
                        </Menu.Item>
                      );
                    })}
                  </div>
                )}
              </Menu.Items>
            </Transition>
          </>
        )
      }}
    </Menu>
  )
}

export default DropDown;
