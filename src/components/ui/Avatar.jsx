import React from 'react';
import { FiUser } from 'react-icons/fi';

// Avatar component supporting image, icon, and letter variants
// Props:
// - src, alt, name
// - type: 'image' | 'icon' | 'letter' (auto: if src then image, else if icon provided then icon, else letter)
// - icon: ReactNode (for icon type)
// - letter: string (falls back to first letter of name)
// - size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
// - rounded: 'full' | 'lg' | 'md' (default 'full')
// - variant: 'solid' | 'outline' | 'soft' (applies to icon/letter types)
// - color: 'primary' | 'emerald' | 'rose' | 'amber' | 'cyan' | 'slate' | 'purple' | 'pink' | 'teal' | 'indigo'
// - bordered: boolean (adds thin border)
// - className: string
// - status?: 'online' | 'idle' | 'busy' | 'offline' (adds small status dot)
// - ring?: 'none' | 'solid' | 'gradient' (outer ring wrapper)
// - elevated?: boolean (adds subtle shadow)

const SIZE_MAP = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-14 w-14 text-lg',
    '2xl': 'h-16 w-16 text-xl',
}

const RING_SOLID_MAP = {
    primary: 'ring-2 ring-primary-500',
    emerald: 'ring-2 ring-emerald-500',
    rose: 'ring-2 ring-rose-500',
    amber: 'ring-2 ring-amber-500',
    cyan: 'ring-2 ring-cyan-500',
    slate: 'ring-2 ring-slate-500',
    purple: 'ring-2 ring-purple-500',
    pink: 'ring-2 ring-pink-500',
    teal: 'ring-2 ring-teal-500',
    indigo: 'ring-2 ring-indigo-500',
}

const RING_GRADIENT_MAP = {
    primary: 'bg-gradient-to-br from-primary-500 via-indigo-500 to-indigo-700',
    emerald: 'bg-gradient-to-br from-emerald-500 via-teal-500 to-teal-700',
    rose: 'bg-gradient-to-br from-rose-500 via-pink-500 to-pink-700',
    amber: 'bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600',
    cyan: 'bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600',
    slate: 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-800',
    purple: 'bg-gradient-to-br from-fuchsia-500 via-violet-600 to-purple-700',
    pink: 'bg-gradient-to-br from-pink-500 via-rose-500 to-rose-700',
    teal: 'bg-gradient-to-br from-teal-500 via-emerald-500 to-emerald-700',
    indigo: 'bg-gradient-to-br from-indigo-500 via-blue-600 to-blue-700',
}

const STATUS_DOT_MAP = {
    online: 'bg-emerald-500',
    idle: 'bg-amber-400',
    busy: 'bg-rose-500',
    offline: 'bg-gray-400 dark:bg-gray-500',
}

const RADIUS_MAP = {
    full: 'rounded-full',
    lg: 'rounded-xl',
    md: 'rounded-lg',
}

const COLOR_MAP = {
    primary: {
        solid: 'bg-primary-600 text-white',
        soft: 'bg-primary-500/10 dark:bg-primary-500/15 text-primary-700 dark:text-primary-200',
        outline: 'ring-1 ring-primary-300 text-primary-700 dark:text-primary-200',
        border: 'border-primary-300 dark:border-primary-500/40',
    },
    emerald: {
        solid: 'bg-emerald-600 text-white',
        soft: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-200',
        outline: 'ring-1 ring-emerald-300 text-emerald-700 dark:text-emerald-200',
        border: 'border-emerald-300 dark:border-emerald-500/40',
    },
    rose: {
        solid: 'bg-rose-600 text-white',
        soft: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-200',
        outline: 'ring-1 ring-rose-300 text-rose-700 dark:text-rose-200',
        border: 'border-rose-300 dark:border-rose-500/40',
    },
    amber: {
        solid: 'bg-amber-500 text-white',
        soft: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-200',
        outline: 'ring-1 ring-amber-300 text-amber-700 dark:text-amber-200',
        border: 'border-amber-300 dark:border-amber-500/40',
    },
    cyan: {
        solid: 'bg-cyan-600 text-white',
        soft: 'bg-cyan-50 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-200',
        outline: 'ring-1 ring-cyan-300 text-cyan-700 dark:text-cyan-200',
        border: 'border-cyan-300 dark:border-cyan-500/40',
    },
    slate: {
        solid: 'bg-slate-700 text-white',
        soft: 'bg-slate-100 dark:bg-slate-500/15 text-slate-800 dark:text-slate-200',
        outline: 'ring-1 ring-slate-300 text-slate-800 dark:text-slate-200',
        border: 'border-slate-300 dark:border-slate-600',
    },
    purple: {
        solid: 'bg-purple-600  text-white',
        soft: 'bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-200',
        outline: 'ring-1 ring-purple-300 text-purple-700 dark:text-purple-200',
        border: 'border-purple-300 dark:border-purple-500/40',
    },
    pink: {
        solid: 'bg-pink-600 text-white',
        soft: 'bg-pink-50 dark:bg-pink-500/15 text-pink-700 dark:text-pink-200',
        outline: 'ring-1 ring-pink-300 text-pink-700 dark:text-pink-200',
        border: 'border-pink-300 dark:border-pink-500/40',
    },
    teal: {
        solid: 'bg-teal-600 text-white',
        soft: 'bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-200',
        outline: 'ring-1 ring-teal-300 text-teal-700 dark:text-teal-200',
        border: 'border-teal-300 dark:border-teal-500/40',
    },
    indigo: {
        solid: 'bg-indigo-600 text-white',
        soft: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200',
        outline: 'ring-1 ring-indigo-300 text-indigo-700 dark:text-indigo-200',
        border: 'border-indigo-300 dark:border-indigo-500/40',
    },
}

const getInitial = (name, letter) => {
    if (letter) return String(letter).slice(0, 1).toUpperCase()
    if (!name) return 'A'
    return String(name).trim().charAt(0).toUpperCase()
}

const Avatar = ({
    src,
    alt = '',
    name,
    type,
    icon,
    letter,
    size = 'md',
    rounded = 'full',
    variant = 'solid',
    color = 'primary',
    bordered = false,
    className = '',
    status,
    ring = 'none',
    elevated = false,
}) => {
    const sizeCls = SIZE_MAP[size] || SIZE_MAP.md
    const radCls = RADIUS_MAP[rounded] || RADIUS_MAP.full
    const c = COLOR_MAP[color] || COLOR_MAP.slate

    let mode = type
    if (!mode) mode = src ? 'image' : (icon ? 'icon' : 'letter')

    const surface = mode === 'image' ? '' : (variant === 'outline' ? c.outline : variant === 'soft' ? c.soft : c.solid)
    const borderCls = bordered ? `border-2 ${c.border}` : ''

    const core = (
        <div className={`relative inline-flex items-center justify-center  ${sizeCls} ${radCls} ${surface} ${borderCls} ${elevated ? 'shadow-sm' : ''} ${className}`} aria-label={name || alt}>
            {mode === 'image' ? (
                <img src={src} alt={alt || name || ''} className={`h-full w-full object-cover ${radCls}`} />
            ) : mode === 'icon' ? (
                <span className='flex items-center justify-center h-full w-full'>
                    {icon || <FiUser />}
                </span>
            ) : (
                <span className='font-semibold select-none'>
                    {getInitial(name, letter)}
                </span>
            )}
            {!!status && (
                <span className={`absolute bottom-0 ltr:right-0 rtl:left-0 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-gray-900 ${STATUS_DOT_MAP[status] || ''}`}></span>
            )}
        </div>
    )

    if (ring === 'solid') {
        const ringCls = RING_SOLID_MAP[color] || RING_SOLID_MAP.slate
        return (
            <span className={`inline-flex items-center justify-center ${radCls} ${ringCls} p-[2px]`}>{core}</span>
        )
    }
    if (ring === 'gradient') {
        const grad = RING_GRADIENT_MAP[color] || RING_GRADIENT_MAP.indigo
        return (
            <span className={`inline-flex items-center justify-center ${radCls} p-[2px] ${grad}`}>
                <span className={`bg-white dark:bg-gray-900 ${radCls} p-[1px]`}>{core}</span>
            </span>
        )
    }

    return core
}

// Avatar Group
Avatar.Group = ({ children, max = 5, size = 'md', overlap = 'ltr:-ml-2 rtl:-mr-2' }) => {
    const all = React.Children.toArray(children)
    const visible = all.slice(0, max)
    const extra = all.length - visible.length
    return (
        <div className='flex items-center'>
            {visible.map((child, i) => (
                <div key={i} className={`${i > 0 ? overlap : ''} inline-flex`}>{child}</div>
            ))}
            {extra > 0 && (
                <div className={`${overlap} inline-flex`}>
                    <Avatar type='letter' letter={`+${extra}`} size={size} variant='soft' color='slate' />
                </div>
            )}
        </div>
    )
}

export default Avatar;
