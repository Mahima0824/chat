import React from 'react';
import { FiInfo, FiCheckCircle, FiAlertTriangle, FiXCircle, FiX } from 'react-icons/fi';
import Button from './Button';

// Reusable Alerts component
// Props:
// - variant: 'solid' | 'outline' | 'soft'
// - color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'purple' | 'pink' | 'teal' | 'indigo'
// - title?: string | ReactNode
// - children?: ReactNode (message or extra content)
// - withIcon?: boolean
// - icon?: ReactNode (override default icon)
// - onClose?: () => void (optional close button)
// - className?: string

const COLOR_MAP = {
  primary: {
    solid: 'bg-primary-600 text-white',
    outline: 'border border-primary-300 text-primary-700 dark:text-primary-200',
    soft: 'bg-primary-500/10 text-primary-700 dark:text-primary-200 border border-primary-500/50 dark:border-primary-400/30',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-primary-700 underline decoration-primary-400 hover:decoration-primary-600 dark:text-primary-200',
    icon: 'text-white',
  },
  secondary: {
    solid: 'bg-slate-700 text-white',
    outline: 'border border-slate-300 text-slate-800 dark:text-slate-200',
    soft: 'bg-slate-100 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-slate-800 underline decoration-slate-400 hover:decoration-slate-600 dark:text-slate-200',
    icon: 'text-white',
  },
  success: {
    solid: 'bg-emerald-600 text-white',
    outline: 'border border-emerald-300 text-emerald-700 dark:text-emerald-200',
    soft: 'bg-emerald-50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-emerald-700 underline decoration-emerald-400 hover:decoration-emerald-600 dark:text-emerald-200',
    icon: 'text-white',
  },
  danger: {
    solid: 'bg-rose-600 text-white',
    outline: 'border border-rose-300 text-rose-700 dark:text-rose-200',
    soft: 'bg-rose-50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-rose-700 underline decoration-rose-400 hover:decoration-rose-600 dark:text-rose-200',
    icon: 'text-white',
  },
  warning: {
    solid: 'bg-amber-500 text-white',
    outline: 'border border-amber-300 text-amber-700 dark:text-amber-200',
    soft: 'bg-amber-50 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-amber-700 underline decoration-amber-400 hover:decoration-amber-600 dark:text-amber-200',
    icon: 'text-white',
  },
  info: {
    solid: 'bg-cyan-600 text-white',
    outline: 'border border-cyan-300 text-cyan-700 dark:text-cyan-200',
    soft: 'bg-cyan-50 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-cyan-700 underline decoration-cyan-400 hover:decoration-cyan-600 dark:text-cyan-200',
    icon: 'text-white',
  },
  purple: {
    solid: 'bg-purple-600 text-white',
    outline: 'border border-purple-300 text-purple-700 dark:text-purple-200',
    soft: 'bg-purple-50 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-purple-700 underline decoration-purple-400 hover:decoration-purple-600 dark:text-purple-200',
    icon: 'text-white',
  },
  pink: {
    solid: 'bg-pink-600 text-white',
    outline: 'border border-pink-300 text-pink-700 dark:text-pink-200',
    soft: 'bg-pink-50 text-pink-800 dark:text-pink-200 border border-pink-200 dark:border-pink-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-pink-700 underline decoration-pink-400 hover:decoration-pink-600 dark:text-pink-200',
    icon: 'text-white',
  },
  teal: {
    solid: 'bg-teal-600 text-white',
    outline: 'border border-teal-300 text-teal-700 dark:text-teal-200',
    soft: 'bg-teal-50 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-teal-700 underline decoration-teal-400 hover:decoration-teal-600 dark:text-teal-200',
    icon: 'text-white',
  },
  indigo: {
    solid: 'bg-indigo-600 text-white',
    outline: 'border border-indigo-300 text-indigo-700 dark:text-indigo-200',
    soft: 'bg-indigo-50 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-500/40',
    link: 'text-white underline decoration-white/60 hover:decoration-white',
    linkOutline: 'text-indigo-700 underline decoration-indigo-400 hover:decoration-indigo-600 dark:text-indigo-200',
    icon: 'text-white',
  },
}

const DEFAULT_ICONS = {
  info: <FiInfo />,
  success: <FiCheckCircle />,
  warning: <FiAlertTriangle />,
  danger: <FiXCircle />,
}

const Alerts = ({
  variant = 'solid',
  color = 'primary',
  title,
  children,
  withIcon = false,
  icon,
  onClose,
  className = '',
}) => {
  const c = COLOR_MAP[color] || COLOR_MAP.primary
  const base = 'rounded-lg p-4 text-sm flex items-start gap-3 ltr:text-left rtl:text-right'
  const style = variant === 'outline' ? c.outline : variant === 'soft' ? c.soft : c.solid

  const IconWrap = ({ children }) => (
    <span className={`text-xl leading-none ${variant === 'outline' ? '' : c.icon}`}>{children}</span>
  )

  return (
    <div className={`${base} ${style} ${className}`}>
      {withIcon && (
        <IconWrap>
          {icon || (color === 'success' ? DEFAULT_ICONS.success : color === 'warning' ? DEFAULT_ICONS.warning : color === 'danger' ? DEFAULT_ICONS.danger : DEFAULT_ICONS.info)}
        </IconWrap>
      )}
      <div className='flex-1'>
        {title && <div className='font-medium mb-0.5'>{title}</div>}
        {children && <div className='leading-relaxed'>{children}</div>}
      </div>
      {onClose && (
        <Button onlyIcon leftIcon={<FiX />} variant='icon' onClick={onClose} />
      )}
    </div>
  )
}

export default Alerts;
