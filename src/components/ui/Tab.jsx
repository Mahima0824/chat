import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Tab as HTab } from '@headlessui/react';
import Card from './Card';

// Color tokens to align with Button palette
const colors = {
  primary: {
    base: 'text-primary-700 dark:text-primary-200',
    hover: 'hover:bg-primary-500/10 dark:hover:bg-primary-900/20',
    active: 'text-primary-700 dark:text-primary-200',
    border: 'border-primary-500/50 dark:border-primary-600/60',
    bg: 'bg-primary-600 text-white',
    soft: 'bg-primary-500/10 dark:bg-primary-900/30 text-primary-700 dark:text-primary-200',
    indicator: 'bg-primary-600',
  },
  secondary: {
    base: 'text-slate-700 dark:text-slate-200',
    hover: 'hover:bg-slate-100/80 dark:hover:bg-slate-800/80',
    active: 'text-slate-900 dark:text-white',
    border: 'border-slate-300 dark:border-slate-700',
    bg: 'bg-slate-700 text-white',
    soft: 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white',
    indicator: 'bg-slate-700',
  },
  success: {
    base: 'text-emerald-700 dark:text-emerald-200',
    hover: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    active: 'text-emerald-700 dark:text-emerald-200',
    border: 'border-emerald-300 dark:border-emerald-600/60',
    bg: 'bg-emerald-600 text-white',
    soft: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-200',
    indicator: 'bg-emerald-600',
  },
  danger: {
    base: 'text-rose-700 dark:text-rose-200',
    hover: 'hover:bg-rose-50 dark:hover:bg-rose-900/20',
    active: 'text-rose-700 dark:text-rose-200',
    border: 'border-rose-300 dark:border-rose-600/60',
    bg: 'bg-rose-600 text-white',
    soft: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-200',
    indicator: 'bg-rose-600',
  },
  indigo: {
    base: 'text-indigo-700 dark:text-indigo-200',
    hover: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20',
    active: 'text-indigo-700 dark:text-indigo-200',
    border: 'border-indigo-300 dark:border-indigo-600/60',
    bg: 'bg-indigo-600 text-white',
    soft: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-200',
    indicator: 'bg-indigo-600',
  },
}

const sizeMap = {
  sm: { px: 'px-3', py: 'py-1.5', text: 'text-xs', gap: 'gap-1.5', radius: 'rounded-lg' },
  md: { px: 'px-4', py: 'py-2', text: 'text-sm', gap: 'gap-2', radius: 'rounded-lg' },
  lg: { px: 'px-5', py: 'py-2.5', text: 'text-base', gap: 'gap-2.5', radius: 'rounded-lg' },
}

// items: [{ label, icon?, count?, disabled?, content }]
const Tab = ({
  items = [],
  variant = 'underline', // underline | pill | soft | solid | outline | segmented
  color = 'primary',
  size = 'md',
  fitted = false,
  vertical = false,
  justify = 'start',
  defaultIndex = 0,
  onChange,
  className = '',
  fullWidth = false,
  panelClassName = '',
}) => {
  const tok = colors[color] || colors.secondary
  const sz = sizeMap[size] || sizeMap.md
  const rowJustify = fitted ? 'justify-between' : 'justify-start'
  // Map prop to a flex justify class for buttons
  const btnJustifyClass = justify === 'between' ? 'justify-between' : justify === 'center' ? 'justify-center' : 'justify-start'
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex)
  const listRef = useRef(null)
  const tabRefs = useRef([])
  const [indicatorStyle, setIndicatorStyle] = useState({})

  const baseBtn = `inline-flex items-center ${fullWidth ? 'w-full' : ''} ${btnJustifyClass} ${sz.gap} ${sz.px} ${sz.py} ${sz.text} ${sz.radius} transition-colors duration-150 focus:outline-none focus-visible:ring-offset-transparent`
  const statesFor = (t) => `${t.base} ${t.hover}`

  const variantBtn = (selected, t) => {
    switch (variant) {
      case 'pill':
        return selected ? `${t.bg}` : `${statesFor(t)} border border-transparent`
      case 'soft':
        return selected ? `${t.soft}` : `${statesFor(t)}`
      case 'solid':
        return selected ? `${t.bg} shadow-sm ring-1 ring-white/20 dark:ring-black/20` : `${statesFor(t)}`
      case 'outline':
        return `${statesFor(t)} border ${t.border}`
      case 'segmented':
        return selected ? `${t.bg}` : `${statesFor(t)}`
      case 'underline':
      default:
        // keep buttons clean (no borders/background), rely on absolute indicator
        return `${t.base} ${sz.radius}`
    }
  }

  const indicatorCls = `pointer-events-none absolute ${tok.indicator}`

  const listWrap = variant === 'segmented'
    ? `inline-flex ${sz.radius} border ${tok.border} bg-white/90 dark:bg-gray-900/80 backdrop-blur-sm overflow-hidden p-1 shadow-sm overflow-x-auto`
    : ''

  const updateIndicator = () => {
    try {
      const list = listRef.current
      const btn = tabRefs.current[selectedIndex]
      if (!list || !btn) return
      const lrect = list.getBoundingClientRect()
      const brect = btn.getBoundingClientRect()
      if (vertical) {
        const top = brect.top - lrect.top + list.scrollTop
        setIndicatorStyle({ top, left: 0, height: brect.height, width: 2 })
      } else {
        const left = brect.left - lrect.left + list.scrollLeft
        setIndicatorStyle({ left, bottom: 0, width: brect.width, height: 2 })
      }
    } catch {}
  }

  const handleChange = (idx) => {
    setSelectedIndex(idx)
    if (onChange) onChange(idx)
  }

  useEffect(() => { updateIndicator() }, [selectedIndex, vertical, size, variant, color])
  useEffect(() => {
    const onResize = () => updateIndicator()
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, true)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
    }
  }, [])

  return (
    <HTab.Group
      selectedIndex={selectedIndex}
      onChange={handleChange}
      defaultIndex={defaultIndex}
      vertical={vertical}
    >
      <div className={`w-full ${className}`}>
        {vertical ? (
          <div className={`grid grid-cols-12 gap-4`}>
            <HTab.List as={vertical && Card} ref={listRef} className={`relative col-span-12 md:col-span-4 lg:col-span-3 w-full flex flex-col gap-2`}>
              {/* Render buttons directly unless segmented variant needs grouping */}
              {variant === 'segmented' ? (
                <div className={listWrap}>
                  {items.map((item, idx) => (
                    <HTab key={idx} as={Fragment} disabled={item.disabled}>
                      {({ selected, disabled }) => (
                        <button ref={(el) => (tabRefs.current[idx] = el)}
                          className={`relative ${baseBtn} ${variantBtn(selected, colors[item.color] || tok)} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${variant==='segmented' ? 'rounded-none first:rounded-l-lg last:rounded-r-lg' : ''}`}
                        >
                          {item.icon && <span className="inline-flex">{item.icon}</span>}
                          <span>{item.label}</span>
                          {typeof item.count === 'number' && (
                            <span className={`ltr:ml-2 rtl:mr-2 inline-flex items-center justify-center min-w-[1.25rem] px-1.5 ${sz.text} ${selected ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'} rounded-full`}>{item.count}</span>
                          )}
                        </button>
                      )}
                    </HTab>
                  ))}
                </div>
              ) : (
                items.map((item, idx) => (
                  <HTab key={idx} as={Fragment} disabled={item.disabled}>
                    {({ selected, disabled }) => (
                      <button ref={(el) => (tabRefs.current[idx] = el)}
                        className={`relative ${baseBtn} ${variantBtn(selected, colors[item.color] || tok)} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {item.icon && <span className="inline-flex">{item.icon}</span>}
                        <span>{item.label}</span>
                        {typeof item.count === 'number' && (
                          <span className={`ltr:ml-2 rtl:mr-2 inline-flex items-center justify-center min-w-[1.25rem] px-1.5 ${sz.text} ${selected ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'} rounded-full`}>{item.count}</span>
                        )}
                      </button>
                    )}
                  </HTab>
                ))
              )}
              {variant === 'underline' && (
                <span className={`${indicatorCls}`} style={{ ...indicatorStyle, right: 'auto', left: 'auto' }} />
              )}
            </HTab.List>
            <HTab.Panels className={`col-span-12 md:col-span-8 lg:col-span-9 ${panelClassName}`}>
              {items.map((item, idx) => (
                <HTab.Panel key={idx} className="focus:outline-none">
                  {item.content}
                </HTab.Panel>
              ))}
            </HTab.Panels>
          </div>
        ) : (
          <>
            <HTab.List ref={listRef} className={`relative w-full flex ${rowJustify} flex-row gap-2 overflow-x-auto`}>
              {variant === 'segmented' ? (
                <div className={listWrap}>
                  {items.map((item, idx) => (
                    <HTab key={idx} as={Fragment} disabled={item.disabled}>
                      {({ selected, disabled }) => (
                        <button ref={(el) => (tabRefs.current[idx] = el)}
                          className={`relative ${baseBtn} ${variantBtn(selected, colors[item.color] || tok)} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${variant==='segmented' ? 'rounded-none first:rounded-l-lg last:rounded-r-lg' : ''} ${fitted ? 'flex-1 justify-center' : ''}`}
                        >
                          {item.icon && <span className="inline-flex">{item.icon}</span>}
                          <span>{item.label}</span>
                          {typeof item.count === 'number' && (
                            <span className={`ltr:ml-2 rtl:mr-2 inline-flex items-center justify-center min-w-[1.25rem] px-1.5 ${sz.text} ${selected ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'} rounded-full`}>{item.count}</span>
                          )}
                        </button>
                      )}
                    </HTab>
                  ))}
                </div>
              ) : (
                items.map((item, idx) => (
                  <HTab key={idx} as={Fragment} disabled={item.disabled}>
                    {({ selected, disabled }) => (
                      <button ref={(el) => (tabRefs.current[idx] = el)}
                        className={`relative ${baseBtn} ${variantBtn(selected, colors[item.color] || tok)} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${fitted ? 'flex-1 justify-center' : ''}`}
                      >
                        {item.icon && <span className="inline-flex">{item.icon}</span>}
                        <span>{item.label}</span>
                        {typeof item.count === 'number' && (
                          <span className={`ltr:ml-2 rtl:mr-2 inline-flex items-center justify-center min-w-[1.25rem] px-1.5 ${sz.text} ${selected ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'} rounded-full`}>{item.count}</span>
                        )}
                      </button>
                    )}
                  </HTab>
                ))
              )}
              {variant === 'underline' && (
                <span className={`${indicatorCls}`} style={indicatorStyle} />
              )}
            </HTab.List>
            <HTab.Panels className={`mt-4 ${panelClassName}`}>
              {items.map((item, idx) => (
                <HTab.Panel key={idx} className="focus:outline-none">
                  {item.content}
                </HTab.Panel>
              ))}
            </HTab.Panels>
          </>
        )}
      </div>
    </HTab.Group>
  )
}

export default Tab;
