import React from 'react';
import { FiLoader } from 'react-icons/fi';

// Design system button with many variants
// Props:
// - variant: 'solid' | 'outline' | 'soft' | 'gradient'
// - color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'purple' | 'pink' | 'teal' | 'indigo'
// - size: 'sm' | 'md' | 'lg'
// - round: 'default' | 'pill'
// - block: boolean (full width)
// - leftIcon, rightIcon: ReactNode (react-icons recommended)
// - onlyIcon: boolean (icon-only button)
// - loading: boolean
// - disabled: boolean
// - children: content

const colorMap = {
  primary: {
    base: 'primary',
    solid: 'bg-primary text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 dark:text-white shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-primary-500/10 text-primary-700 border border-primary/20 hover:bg-primary/20 hover:border-primary/30 dark:bg-primary-500/15 dark:text-primary-200 dark:border-primary-400/30 dark:hover:bg-primary-500/25 dark:hover:border-primary-400/50 transition duration-200 ease-in-out',
    outline: 'border border-primary-300 text-primary-700 hover:text-white hover:bg-primary-600 hover:border-primary-600 dark:border-primary-400/50 dark:text-primary-200 dark:hover:bg-primary-600 dark:hover:border-primary-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-primary-500 via-primary-500 to-primary-700 text-white shadow-md hover:shadow-lg hover:from-primary-600 hover:via-primary-600 hover:to-primary-800 dark:from-primary-500 dark:via-primary-500 dark:to-primary-700 dark:hover:from-primary-600 dark:hover:via-primary-600 dark:hover:to-primary-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-primary-700 hover:bg-primary-500/10 dark:text-primary-300 dark:hover:bg-primary-900/20 transition duration-200 ease-in-out',
  },
  secondary: {
    base: 'slate',
    solid: 'bg-slate-700 text-white hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 hover:border-slate-300 dark:bg-slate-700/30 dark:text-slate-200 dark:border-slate-500/40 dark:hover:bg-slate-700/45 dark:hover:border-slate-500/60 transition duration-200 ease-in-out',
    outline: 'border border-slate-300 text-slate-800 hover:text-white hover:bg-slate-700 hover:border-slate-700 dark:border-slate-500/60 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:border-slate-400 transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-slate-600 via-slate-700 to-slate-900 text-white shadow-md hover:shadow-lg hover:from-slate-700 hover:via-slate-800 hover:to-black/80 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 dark:hover:from-slate-800 dark:hover:via-slate-900 dark:hover:to-black/70 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50 transition duration-200 ease-in-out',
  },
  success: {
    base: 'emerald',
    solid: 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/30 dark:hover:bg-emerald-500/25 dark:hover:border-emerald-400/50 transition duration-200 ease-in-out',
    outline: 'border border-emerald-300 text-emerald-700 hover:text-white hover:bg-emerald-600 hover:border-emerald-600 dark:border-emerald-400/50 dark:text-emerald-200 dark:hover:bg-emerald-600 dark:hover:border-emerald-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-teal-700 text-white shadow-md hover:shadow-lg hover:from-emerald-600 hover:via-teal-600 hover:to-teal-800 dark:from-emerald-500 dark:via-teal-500 dark:to-teal-700 dark:hover:from-emerald-600 dark:hover:via-teal-600 dark:hover:to-teal-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-900/20 transition duration-200 ease-in-out',
  },
  danger: {
    base: 'rose',
    solid: 'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 hover:border-rose-300 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/30 dark:hover:bg-rose-500/25 dark:hover:border-rose-400/50 transition duration-200 ease-in-out',
    outline: 'border border-rose-300 text-rose-700 hover:text-white hover:bg-rose-600 hover:border-rose-600 dark:border-rose-400/50 dark:text-rose-200 dark:hover:bg-rose-600 dark:hover:border-rose-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-rose-500 via-pink-500 to-pink-700 text-white shadow-md hover:shadow-lg hover:from-rose-600 hover:via-pink-600 hover:to-pink-800 dark:from-rose-500 dark:via-pink-500 dark:to-pink-700 dark:hover:from-rose-600 dark:hover:via-pink-600 dark:hover:to-pink-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/20 transition duration-200 ease-in-out',
  },
  warning: {
    base: 'orange',
    solid: 'bg-orange-500 text-white hover:bg-orange-600 dark:bg-amber-500 dark:hover:bg-amber-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 hover:border-orange-300 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-400/30 dark:hover:bg-amber-500/25 dark:hover:border-amber-400/50 transition duration-200 ease-in-out',
    outline: 'border border-orange-300 text-orange-700 hover:text-white hover:bg-orange-500 hover:border-orange-500 dark:border-amber-400/50 dark:text-amber-100 dark:hover:bg-amber-600 dark:hover:border-amber-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-amber-400 via-orange-500 to-orange-700 text-white shadow-md hover:shadow-lg hover:from-amber-500 hover:via-orange-600 hover:to-orange-800 dark:from-amber-400 dark:via-orange-500 dark:to-orange-700 dark:hover:from-amber-500 dark:hover:via-orange-600 dark:hover:to-orange-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-orange-700 hover:bg-orange-50 dark:text-orange-300 dark:hover:bg-orange-900/20 transition duration-200 ease-in-out',
  },
  info: {
    base: 'cyan',
    solid: 'bg-cyan-600 text-white hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100 hover:border-cyan-300 dark:bg-cyan-500/15 dark:text-cyan-200 dark:border-cyan-400/30 dark:hover:bg-cyan-500/25 dark:hover:border-cyan-400/50 transition duration-200 ease-in-out',
    outline: 'border border-cyan-300 text-cyan-700 hover:text-white hover:bg-cyan-600 hover:border-cyan-600 dark:border-cyan-400/50 dark:text-cyan-200 dark:hover:bg-cyan-600 dark:hover:border-cyan-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-md hover:shadow-lg hover:from-cyan-600 hover:via-sky-600 hover:to-blue-700 dark:from-cyan-500 dark:via-sky-500 dark:to-blue-600 dark:hover:from-cyan-600 dark:hover:via-sky-600 dark:hover:to-blue-700 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-cyan-700 hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-900/20 transition duration-200 ease-in-out',
  },
  purple: {
    base: 'purple',
    solid: 'bg-purple-600 text-white hover:bg-purple-700 dark:bg-violet-600 dark:hover:bg-violet-700 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 hover:border-purple-300 dark:bg-violet-600/15 dark:text-violet-200 dark:border-violet-400/30 dark:hover:bg-violet-600/25 dark:hover:border-violet-400/50 transition duration-200 ease-in-out',
    outline: 'border border-purple-300 text-purple-700 hover:text-white hover:bg-purple-600 hover:border-purple-600 dark:border-violet-400/50 dark:text-violet-200 dark:hover:bg-violet-700 dark:hover:border-violet-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-fuchsia-500 via-violet-600 to-purple-700 text-white shadow-md hover:shadow-lg hover:from-fuchsia-600 hover:via-violet-700 hover:to-purple-800 dark:from-fuchsia-500 dark:via-violet-600 dark:to-purple-700 dark:hover:from-fuchsia-600 dark:hover:via-violet-700 dark:hover:to-purple-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-purple-700 hover:bg-purple-50 dark:text-purple-300 dark:hover:bg-purple-900/20 transition duration-200 ease-in-out',
  },
  pink: {
    base: 'pink',
    solid: 'bg-pink-600 text-white hover:bg-pink-700 dark:bg-pink-500 dark:hover:bg-pink-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-pink-50 text-pink-700 border border-pink-200 hover:bg-pink-100 hover:border-pink-300 dark:bg-pink-500/15 dark:text-pink-200 dark:border-pink-400/30 dark:hover:bg-pink-500/25 dark:hover:border-pink-400/50 transition duration-200 ease-in-out',
    outline: 'border border-pink-300 text-pink-700 hover:text-white hover:bg-pink-600 hover:border-pink-600 dark:border-pink-400/50 dark:text-pink-200 dark:hover:bg-pink-600 dark:hover:border-pink-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-pink-500 via-rose-500 to-rose-700 text-white shadow-md hover:shadow-lg hover:from-pink-600 hover:via-rose-600 hover:to-rose-800 dark:from-pink-500 dark:via-rose-500 dark:to-rose-700 dark:hover:from-pink-600 dark:hover:via-rose-600 dark:hover:to-rose-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-pink-700 hover:bg-pink-50 dark:text-pink-300 dark:hover:bg-pink-900/20 transition duration-200 ease-in-out',
  },
  teal: {
    base: 'teal',
    solid: 'bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 hover:border-teal-300 dark:bg-teal-500/15 dark:text-teal-200 dark:border-teal-400/30 dark:hover:bg-teal-500/25 dark:hover:border-teal-400/50 transition duration-200 ease-in-out',
    outline: 'border border-teal-300 text-teal-700 hover:text-white hover:bg-teal-600 hover:border-teal-600 dark:border-teal-400/50 dark:text-teal-200 dark:hover:bg-teal-600 dark:hover:border-teal-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-teal-500 via-emerald-500 to-emerald-700 text-white shadow-md hover:shadow-lg hover:from-teal-600 hover:via-emerald-600 hover:to-emerald-800 dark:from-teal-500 dark:via-emerald-500 dark:to-emerald-700 dark:hover:from-teal-600 dark:hover:via-emerald-600 dark:hover:to-emerald-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-900/20 transition duration-200 ease-in-out',
  },
  indigo: {
    base: 'indigo',
    solid: 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-sm hover:shadow-md transition duration-200 ease-in-out',
    soft: 'bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300 dark:bg-indigo-500/15 dark:text-indigo-200 dark:border-indigo-400/30 dark:hover:bg-indigo-500/25 dark:hover:border-indigo-400/50 transition duration-200 ease-in-out',
    outline: 'border border-indigo-300 text-indigo-700 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 dark:border-indigo-400/50 dark:text-indigo-200 dark:hover:bg-indigo-600 dark:hover:border-indigo-500 dark:hover:text-white transition duration-200 ease-in-out',
    gradient: 'bg-gradient-to-r from-indigo-500 via-blue-600 to-blue-700 text-white shadow-md hover:shadow-lg hover:from-indigo-600 hover:via-blue-700 hover:to-blue-800 dark:from-indigo-500 dark:via-blue-600 dark:to-blue-700 dark:hover:from-indigo-600 dark:hover:via-blue-700 dark:hover:to-blue-800 hover:brightness-110 hover:saturate-125 transition duration-200 ease-in-out',
    ghost: 'text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-900/20 transition duration-200 ease-in-out',
  },
}

const sizeMap = {
  xs: 'text-xs px-2 py-1',
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm md:text-base px-4 py-2',
  lg: 'text-base px-5 py-2.5',
  xl: 'text-xl px-6 py-3',
}

const roundMap = {
  default: 'rounded-md',
  pill: 'rounded-full',
}

const iconOnlySizeMap = {
  xs: 'p-1',
  sm: 'p-2',
  md: 'p-2.5',
  lg: 'p-3',
  xl: 'p-4',
}

const Button = ({
  variant = 'solid',
  color = 'primary',
  size = 'md',
  round = 'default',
  block = false,
  leftIcon,
  rightIcon,
  onlyIcon = false,
  loading = false,
  disabled = false,
  justify = true,
  className = '',
  children,
  hoverSwap = true,
  hideTextOnMobile = false,
  ...rest
}) => {
  const c = colorMap[color] || colorMap.primary
  const base = `inline-flex items-center ${justify ? 'justify-center' : 'justify-between'} gap-2 transition-all duration-200 select-none focus:outline-none group `
  const radius = roundMap[round]
  const sizing = onlyIcon ? iconOnlySizeMap[size] : sizeMap[size]
  const full = block ? 'w-full' : ''

  let style = ''
  if (variant === 'solid') style = c.solid
  else if (variant === 'soft') style = c.soft
  else if (variant === 'outline') style = c.outline + ' bg-transparent'
  else if (variant === 'gradient') style = c.gradient
  else if (variant === 'ghost') style = c.ghost || 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800/50'

  const isDisabled = disabled || loading
  const state = isDisabled ? 'opacity-60 cursor-not-allowed disabled' : ''
  const effects = isDisabled ? '' : 'active:scale-[0.98]'

  return (
    <button type="button" disabled={isDisabled} aria-busy={loading ? 'true' : undefined}
      className={`${base} ${effects} ${radius} ${sizing} ${style} ${c.ring || ''} ${full} ${state} ${className} relative overflow-hidden`}
      {...rest}
    >
      {/* Shimmer effect */}
      {!isDisabled && hoverSwap && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></span>
      )}

      {loading && <FiLoader className="animate-spin" />}
      {hoverSwap ? (
        onlyIcon ? (
          <span className="relative inline-flex">
            <span className="group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 ease-out">{leftIcon || rightIcon}</span>
          </span>
        ) : (
          <span className="relative inline-flex items-center gap-2">
            {leftIcon && (
              <span className="group-hover:rotate-12 transition-transform duration-500 ease-out">{leftIcon}</span>
            )}
            <span className={`${hideTextOnMobile ? 'hidden sm:inline' : ''} group-hover:tracking-wide transition-all duration-300 ease-out`}>{children}</span>
            {rightIcon && (
              <span className="group-hover:-rotate-12 transition-transform duration-500 ease-out">{rightIcon}</span>
            )}
          </span>
        )
      ) : (
        <>
          {!onlyIcon && leftIcon}
          {onlyIcon ? (leftIcon || rightIcon) : children}
          {!onlyIcon && rightIcon}
        </>
      )}
    </button>
  )
}

export default Button;