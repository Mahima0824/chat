import React from 'react';

// Color tokens aligned with Button palette
const colorTokens = {
  primary: { track: 'bg-primary-500/10 dark:bg-primary-900/30', bar: 'bg-primary', text: 'text-primary-700 dark:text-primary-200' },
  secondary: { track: 'bg-slate-200 dark:bg-slate-800', bar: 'bg-slate-700', text: 'text-slate-800 dark:text-slate-200' },
  success: { track: 'bg-emerald-100 dark:bg-emerald-900/30', bar: 'bg-emerald-600', text: 'text-emerald-700 dark:text-emerald-200' },
  danger: { track: 'bg-rose-100 dark:bg-rose-900/30', bar: 'bg-rose-600', text: 'text-rose-700 dark:text-rose-200' },
  warning: { track: 'bg-amber-100 dark:bg-amber-900/30', bar: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-200' },
  info: { track: 'bg-cyan-100 dark:bg-cyan-900/30', bar: 'bg-cyan-600', text: 'text-cyan-700 dark:text-cyan-200' },
  purple: { track: 'bg-violet-100 dark:bg-violet-900/30', bar: 'bg-violet-600', text: 'text-violet-700 dark:text-violet-200' },
  pink: { track: 'bg-pink-100 dark:bg-pink-900/30', bar: 'bg-pink-600', text: 'text-pink-700 dark:text-pink-200' },
  teal: { track: 'bg-teal-100 dark:bg-teal-900/30', bar: 'bg-teal-600', text: 'text-teal-700 dark:text-teal-200' },
  indigo: { track: 'bg-indigo-100 dark:bg-indigo-900/30', bar: 'bg-indigo-600', text: 'text-indigo-700 dark:text-indigo-200' },
}

const sizeMap = {
  sm: { h: 'h-2', radius: 8, stroke: 6, font: 'text-xs' },
  md: { h: 'h-3', radius: 10, stroke: 8, font: 'text-sm' },
  lg: { h: 'h-4', radius: 12, stroke: 10, font: 'text-base' },
}

const stripedStyle = (color) => `bg-[length:20px_20px] bg-gradient-to-r from-white/20 to-transparent ${color}`

const gradientBar = (color) => {
  const map = {
    primary: 'from-primary-500 via-primary-600 to-primary-700',
    secondary: 'from-slate-600 via-slate-700 to-slate-800',
    success: 'from-emerald-500 via-emerald-600 to-emerald-700',
    danger: 'from-rose-500 via-rose-600 to-rose-700',
    warning: 'from-amber-400 via-amber-500 to-amber-600',
    info: 'from-cyan-500 via-cyan-600 to-cyan-700',
    purple: 'from-violet-500 via-violet-600 to-violet-700',
    pink: 'from-pink-500 via-pink-600 to-pink-700',
    teal: 'from-teal-500 via-teal-600 to-teal-700',
    indigo: 'from-indigo-500 via-indigo-600 to-indigo-700',
  }
  return `bg-gradient-to-r ${map[color] || map.indigo}`
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

// type: 'linear' | 'circular' | 'spinner'
const Progress = ({
  value = 40,
  max = 100,
  color = 'indigo',
  variant = 'solid', // 'solid' | 'soft' | 'striped' | 'gradient'
  size = 'md', // 'sm' | 'md' | 'lg'
  rounded = 'default', // 'default' | 'pill'
  showLabel = false,
  indeterminate = false,
  buffer = undefined, // number 0-100 for secondary track
  type = 'linear', // 'linear' | 'circular' | 'spinner'
  className = '',
  label = undefined, // custom label string
  labelPosition = 'outside', // 'outside' | 'inside'
  animateStripes = true,
  segments, // [{ value: number (0-100), color: paletteKey }]
  steps, // number of equal steps (e.g., 5)
  currentStep, // current completed step (1..steps)
}) => {
  const tok = colorTokens[color] || colorTokens.secondary
  const sz = sizeMap[size] || sizeMap.md
  const pct = clamp((value / max) * 100, 0, 100)
  const pctBuf = buffer !== undefined ? clamp((buffer / max) * 100, 0, 100) : undefined

  // Provide local keyframes for indeterminate stripes and spinner
  const IndeterminateStyles = () => (
    <style>{`
      @keyframes progress-indeterminate { 0% { background-position: 0% 0; } 100% { background-position: 200% 0; } }
      @keyframes bar-slide { 0% { transform: translateX(-50%); } 100% { transform: translateX(250%); } }
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `}</style>
  )

  if (type === 'circular') {
    const radius = sz.radius
    const stroke = sz.stroke
    const sizePx = (radius + stroke) * 2
    const circumference = 2 * Math.PI * radius
    const dash = indeterminate ? circumference * 0.3 : (pct / 100) * circumference
    const gap = circumference - dash
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <svg width={sizePx} height={sizePx} viewBox={`0 0 ${sizePx} ${sizePx}`} className="block">
          {variant === 'gradient' && (
            <defs>
              <linearGradient id="pg-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="currentColor" />
                <stop offset="100%" stopColor="currentColor" />
              </linearGradient>
            </defs>
          )}
          <circle
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            className={`${tok.track}`}
            fill="transparent"
            strokeWidth={stroke}
          />
          <circle
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            className={`${tok.bar} ${variant === 'gradient' ? 'text-current' : ''}`}
            strokeDasharray={`${dash} ${gap}`}
            transform={`rotate(-90 ${sizePx / 2} ${sizePx / 2})`}
            stroke={variant === 'gradient' ? 'url(#pg-grad)' : undefined}
          />
        </svg>
        {showLabel && (
          <span className={`${sz.font} ${tok.text}`}>{label ?? `${Math.round(pct)}%`}</span>
        )}
      </div>
    )
  }

  // Linear progress
  const radiusCls = rounded === 'pill' ? 'rounded-full' : 'rounded-md'
  const barBase = `h-full ${radiusCls}`
  let barCls = tok.bar
  if (variant === 'soft') barCls = `${tok.bar} opacity-80`
  if (variant === 'striped') barCls = `${stripedStyle(tok.bar)} ${animateStripes ? '!bg-[size:40px_40px] [background-image:linear-gradient(45deg,rgba(255,255,255,.25) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.25) 50%,rgba(255,255,255,.25) 75%,transparent 75%,transparent)] animate-[progress-indeterminate_1.25s_linear_infinite]' : ''}`
  if (variant === 'gradient') barCls = gradientBar(color)

  // Stacked segments: override default
  if (Array.isArray(segments) && segments.length > 0) {
    const sum = segments.reduce((s, seg) => s + (seg.value || 0), 0) || 1
    return (
      <div className={`w-full ${className}`}>
        <IndeterminateStyles />
        <div className={`relative w-full ${sz.h} ${radiusCls} ${tok.track} overflow-hidden flex`}>
          {segments.map((seg, i) => {
            const segTok = colorTokens[seg.color] || tok
            const w = Math.max(0, Math.min(100, (seg.value / sum) * 100))
            return <div key={i} className={`${barBase} ${segTok.bar}`} style={{ width: `${w}%` }} />
          })}
        </div>
        {showLabel && (
          <div className={`mt-1 ${sz.font} ${tok.text}`}>{label ?? `${Math.round(pct)}%`}</div>
        )}
      </div>
    )
  }

  // Steps visualization: equal sized steps
  if (typeof steps === 'number' && steps > 0) {
    const current = clamp(currentStep || 0, 0, steps)
    const stepPct = 100 / steps
    return (
      <div className={`w-full ${className}`}>
        <div className={`grid`} style={{ gridTemplateColumns: `repeat(${steps}, 1fr)`, gap: 4 }}>
          {Array.from({ length: steps }).map((_, i) => {
            const filled = i < current
            return (
              <div key={i} className={`${sz.h} ${radiusCls} ${filled ? tok.bar : tok.track}`} />
            )
          })}
        </div>
        {showLabel && (
          <div className={`mt-1 ${sz.font} ${tok.text}`}>{label ?? `${current}/${steps}`}</div>
        )}
      </div>
    )
  }

  return (
    <div className={`w-full ${className}`}>
      <IndeterminateStyles />
      <div className={`relative w-full ${sz.h} ${radiusCls} ${tok.track} overflow-hidden`}>
        {pctBuf !== undefined && (
          <div className={`${barBase} ${tok.bar} opacity-40`} style={{ width: `${pctBuf}%` }} />
        )}
        <div
          className={`${barBase} ${barCls}`}
          style={indeterminate
            ? { width: '30%', animation: 'bar-slide 1.2s ease-in-out infinite' }
            : { width: `${pct}%` }
          }
        />
        {showLabel && labelPosition === 'inside' && !indeterminate && (
          <div className={`absolute inset-0 flex items-center justify-center ${sz.font} text-white/90`}>{label ?? `${Math.round(pct)}%`}</div>
        )}
      </div>
      {showLabel && labelPosition !== 'inside' && (
        <div className={`mt-1 ${sz.font} ${tok.text}`}>{label ?? `${Math.round(pct)}%`}</div>
      )}
    </div>
  )
}

export default Progress;
