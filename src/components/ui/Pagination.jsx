import React from 'react';

// Utility to clamp
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

// Create pagination range with ellipsis
const DOTS = '…'
const getRange = (currentPage, totalPages, siblingCount = 1) => {
  const totalNumbers = siblingCount * 2 + 5
  if (totalNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

  const showLeftDots = leftSiblingIndex > 2
  const showRightDots = rightSiblingIndex < totalPages - 1

  const firstPageIndex = 1
  const lastPageIndex = totalPages

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + 2 * siblingCount
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
    return [...leftRange, DOTS, totalPages]
  }

  if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + 2 * siblingCount
    const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + 1 + i)
    return [firstPageIndex, DOTS, ...rightRange]
  }

  return [firstPageIndex, DOTS, ...Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i), DOTS, lastPageIndex]
}

// Color tokens (align to Button palette) with dark mode support
const colorTokens = {
  primary: { base: 'text-primary-700 dark:text-primary-200', hover: 'hover:bg-primary-500/10 dark:hover:bg-primary-900/30', ring: 'focus:ring-primary-400/60', border: 'border-primary-300 dark:border-primary-400/40', solid: 'bg-primary text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600' },
  secondary: { base: 'text-slate-700 dark:text-slate-200', hover: 'hover:bg-slate-100 dark:hover:bg-slate-800/60', ring: 'focus:ring-slate-400/60', border: 'border-slate-300 dark:border-slate-600', solid: 'bg-slate-700 text-white hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700' },
  success: { base: 'text-emerald-700 dark:text-emerald-200', hover: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/30', ring: 'focus:ring-emerald-400/60', border: 'border-emerald-300 dark:border-emerald-500/50', solid: 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600' },
  danger: { base: 'text-rose-700 dark:text-rose-200', hover: 'hover:bg-rose-50 dark:hover:bg-rose-900/30', ring: 'focus:ring-rose-400/60', border: 'border-rose-300 dark:border-rose-500/50', solid: 'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600' },
  warning: { base: 'text-amber-700 dark:text-amber-200', hover: 'hover:bg-amber-50 dark:hover:bg-amber-900/30', ring: 'focus:ring-amber-400/60', border: 'border-amber-300 dark:border-amber-500/50', solid: 'bg-amber-500 text-white hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600' },
  info: { base: 'text-cyan-700 dark:text-cyan-200', hover: 'hover:bg-cyan-50 dark:hover:bg-cyan-900/30', ring: 'focus:ring-cyan-400/60', border: 'border-cyan-300 dark:border-cyan-500/50', solid: 'bg-cyan-600 text-white hover:bg-cyan-700 dark:bg-cyan-600 dark:hover:bg-cyan-700' },
  purple: { base: 'text-violet-700 dark:text-violet-200', hover: 'hover:bg-violet-50 dark:hover:bg-violet-900/30', ring: 'focus:ring-violet-400/60', border: 'border-violet-300 dark:border-violet-500/50', solid: 'bg-violet-600 text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-700' },
  pink: { base: 'text-pink-700 dark:text-pink-200', hover: 'hover:bg-pink-50 dark:hover:bg-pink-900/30', ring: 'focus:ring-pink-400/60', border: 'border-pink-300 dark:border-pink-500/50', solid: 'bg-pink-600 text-white hover:bg-pink-700 dark:bg-pink-600 dark:hover:bg-pink-700' },
  teal: { base: 'text-teal-700 dark:text-teal-200', hover: 'hover:bg-teal-50 dark:hover:bg-teal-900/30', ring: 'focus:ring-teal-400/60', border: 'border-teal-300 dark:border-teal-500/50', solid: 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-700' },
  indigo: { base: 'text-indigo-700 dark:text-indigo-200', hover: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/30', ring: 'focus:ring-indigo-400/60', border: 'border-indigo-300 dark:border-indigo-500/50', solid: 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700' },
}

const sizeMap = {
  sm: 'h-8 min-w-8 text-xs',
  md: 'h-9 min-w-9 text-sm',
  lg: 'h-10 min-w-10 text-base',
}

const baseItemCls = 'inline-flex items-center justify-center select-none focus:outline-none rounded-md transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed'

const PageBtn = ({ children, active, disabled, onClick, size, color, variant }) => {
  const tok = colorTokens[color] || colorTokens.secondary
  const sizing = sizeMap[size] || sizeMap.md
  let style = `px-3 ${tok.hover} ${tok.ring}`
  if (variant === 'outline') style = `px-3 border ${tok.border} bg-white dark:bg-gray-900 ${tok.ring}`
  if (variant === 'pill') style = `px-3 ${tok.hover} ${tok.ring} rounded-full`
  if (variant === 'soft') style = `px-3 bg-gray-50/60 dark:bg-gray-800/60 ${tok.ring}`
  if (variant === 'solid') style = `px-3 ${tok.solid} ${tok.ring}`
  if (variant === 'minimal') style = `px-2 ${tok.hover} ${tok.ring} !rounded-none border-b-2 border-transparent ${active ? 'border-current' : ''}`
  if (variant === 'bordered') style = `px-3 border ${tok.border} bg-white dark:bg-gray-900 ${tok.ring}`
  if (variant === 'compact') style = `px-2 ${tok.hover} ${tok.ring}`

  const activeCls = active ? (variant === 'minimal' ? 'font-semibold' : variant === 'solid' ? '' : `bg-gray-100 dark:bg-gray-800/70`) : ''
  const disabledCls = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return (
    <button type="button"
      className={`${baseItemCls} ${sizing} ${tok.base} ${style} ${activeCls} ${disabledCls}`}
      onClick={disabled ? undefined : onClick}
      aria-current={active ? 'page' : undefined}
    >
      {children}
    </button>
  )
}

const Icon = ({ type }) => {
  if (type === 'first') return <span aria-hidden className="inline-block rotate-180">»</span>
  if (type === 'prev') return <span aria-hidden>‹</span>
  if (type === 'next') return <span aria-hidden>›</span>
  if (type === 'last') return <span aria-hidden className="inline-block">»</span>
  return null
}

const Pagination = ({
  total = 120,
  page = 1,
  onChange = () => { },
  pageSize = 10,
  siblingCount = 1,
  variant = 'basic', // basic | outline | pill | soft | solid | minimal | bordered | compact | icons | segmented
  color = 'indigo',
  size = 'md',
  showEdges = false,
  showFirstLast = false,
  className = '',
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const current = clamp(page, 1, totalPages)
  const range = getRange(current, totalPages, siblingCount)

  const itemVariant = (
    variant === 'basic' ? undefined :
    variant === 'pill' ? 'pill' :
    variant === 'outline' ? 'outline' :
    variant === 'soft' ? 'soft' :
    variant === 'solid' ? 'solid' :
    variant === 'minimal' ? 'minimal' :
    variant === 'bordered' ? 'bordered' :
    variant === 'compact' ? 'compact' : undefined
  )

  const withIcons = variant === 'icons'
  const segmented = variant === 'segmented'
  const containerCls = segmented ? 'inline-flex rounded-md overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900' : 'inline-flex flex-wrap gap-2'

  const jump = p => onChange(clamp(p, 1, totalPages))

  return (
    <nav className={className} aria-label="Pagination">
      <div className={containerCls}>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn size={size} color={color} variant={itemVariant} disabled={current === 1} onClick={() => jump(1)} aria-label="First page">
            {withIcons || showFirstLast ? <Icon type="first" /> : 'First'}
          </PageBtn>
        )}
        <PageBtn size={size} color={color} variant={itemVariant} disabled={current === 1} onClick={() => jump(current - 1)} aria-label="Previous page">
          {withIcons || segmented ? <Icon type="prev" /> : 'Prev'}
        </PageBtn>

        {range.map((p, idx) => (
          p === DOTS ? (
            <span key={`d-${idx}`} className="inline-flex items-center px-2 text-gray-500 dark:text-gray-400" aria-hidden>
              {DOTS}
            </span>
          ) : (
            <PageBtn key={p} size={size} color={color} variant={itemVariant} active={p === current} onClick={() => jump(p)} aria-label={`Page ${p}`}>
              {p}
            </PageBtn>
          )
        ))}

        <PageBtn size={size} color={color} variant={itemVariant} disabled={current === totalPages} onClick={() => jump(current + 1)} aria-label="Next page">
          {withIcons || segmented ? <Icon type="next" /> : 'Next'}
        </PageBtn>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn size={size} color={color} variant={itemVariant} disabled={current === totalPages} onClick={() => jump(totalPages)} aria-label="Last page">
            {withIcons || showFirstLast ? <Icon type="last" /> : 'Last'}
          </PageBtn>
        )}
      </div>
    </nav>
  )
}

export default Pagination;
