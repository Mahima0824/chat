

import React, { useMemo, useRef, useState } from 'react';
import { FiEye, FiEyeOff, FiSearch, FiX, FiUpload, FiPlus, FiMinus } from 'react-icons/fi';

// Color tokens aligned to palette
const palette = {
    indigo: { ring: 'focus:ring-indigo-500/40', border: 'border-indigo-300 dark:border-indigo-700', text: 'text-indigo-700', soft: 'bg-indigo-50 dark:bg-indigo-900/20', focus: 'focus:border-indigo-500', caret: 'caret-indigo-500' },
    primary: { ring: 'focus:ring-primary-500/40', border: 'border-primary/30 dark:border-primary-700', text: 'text-primary-700', soft: 'bg-primary-500/10 dark:bg-primary-500/15', focus: 'focus:border-primary/50', caret: 'caret-primary' },
    slate: { ring: 'focus:ring-slate-500/40', border: 'border-slate-300 dark:border-slate-700', text: 'text-slate-700', soft: 'bg-slate-100 dark:bg-slate-800/40', focus: 'focus:border-slate-500', caret: 'caret-slate-500' },
    emerald: { ring: 'focus:ring-emerald-500/40', border: 'border-emerald-300 dark:border-emerald-700', text: 'text-emerald-700', soft: 'bg-emerald-50 dark:bg-emerald-900/20', focus: 'focus:border-emerald-500', caret: 'caret-emerald-500' },
    rose: { ring: 'focus:ring-rose-500/40', border: 'border-rose-300 dark:border-rose-700', text: 'text-rose-700', soft: 'bg-rose-50 dark:bg-rose-900/20', focus: 'focus:border-rose-500', caret: 'caret-rose-500' },
}

const sizeMap = {
    sm: { input: 'h-9 text-sm', padding: 'px-3', radius: 'rounded-md', icon: 'text-base', gap: 'gap-2', textarea: 'text-sm', addon: 'px-3' },
    md: { input: 'h-10 text-sm', padding: 'px-3.5', radius: 'rounded-lg', icon: 'text-lg', gap: 'gap-2.5', textarea: 'text-sm', addon: 'px-3.5' },
    lg: { input: 'h-12 text-base', padding: 'px-4', radius: 'rounded-lg', icon: 'text-xl', gap: 'gap-3', textarea: 'text-base', addon: 'px-4' },
}

// A single flexible Input component supporting multiple types and variants
const Input = ({
    id,
    type = 'text', // text | password | email | number | search | textarea | select | date | file | phone
    label,
    placeholder,
    value,
    defaultValue,
    onChange,
    size = 'md',
    variant = 'outline', // outline | soft | underline | ghost
    color = 'primary',
    required = false,
    disabled = false,
    readOnly = false,
    error, // string | boolean
    success = false,
    helper,
    options = [], // for select
    rows = 3, // textarea
    min, max, step, // number
    clearable = false,
    showCount = false, // textarea char count
    maxLength,
    leadingIcon,
    trailingIcon,
    addonStart,
    addonEnd,
    inputClassName = '',
    className = '',
    iconInside = true,
    floating = false, // floating label inside field
    noBorder = false, // custom: remove border styling on outline/soft/ghost
    fullWidth, // ignored but intercepted to avoid DOM warnings
    ...rest
}) => {
    const pal = palette[color] || palette.indigo
    const sz = sizeMap[size] || sizeMap.md
    const [showPw, setShowPw] = useState(false)
    const [fileName, setFileName] = useState('')
    const inputRef = useRef(null)

    const isInvalid = !!error

    const baseField = useMemo(() => {
        const ring = pal.ring
        const caret = pal.caret
        const bg = variant === 'soft' ? `${pal.soft} border-transparent` : variant === 'ghost' ? 'bg-transparent border-transparent' : 'bg-white dark:bg-gray-900'
        const underline = variant === 'underline' ? 'border-0 border-b border-gray-300 dark:border-gray-700 focus:border-current focus:ring-0' : ''
        const outline = (variant === 'outline' || variant === 'soft' || variant === 'ghost') ? (noBorder ? '' : `border ${pal.border}`) : ''
        const round = sz.radius
        const padX = sz.padding
        const height = type === 'textarea' ? '' : sz.input
        const state = isInvalid ? 'border-rose-400 focus:ring-rose-500/40 focus:border-rose-500' : success ? 'border-emerald-400 focus:ring-emerald-500/40 focus:border-emerald-500' : pal.focus
        return `block w-full ${height} ${padX} ${round} ${bg} ${outline} ${underline} ${ring} ${state} ${caret} text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none`
    }, [variant, color, size, type, isInvalid, success])

    const wrapBase = `flex items-stretch ${sz.gap} ${sz.radius} ${variant === 'underline' ? 'pb-1' : ''}`
    const addonCls = `inline-flex items-center ${sz.addon} ${sz.radius} bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700`

    const clearBtn = (onClear) => (
        <button type="button" onClick={onClear} className="shrink-0 inline-flex items-center justify-center text-gray-500 hover:text-gray-800 dark:hover:text-gray-100">
            <FiX />
        </button>
    )

    const leading = leadingIcon ? <span className={`shrink-0 self-center ${sz.icon} text-gray-400 dark:text-gray-500`}>{leadingIcon}</span> : null
    const trailing = trailingIcon ? <span className={`shrink-0 self-center ${sz.icon} text-gray-400 dark:text-gray-500`}>{trailingIcon}</span> : null

    const padLeftClass = iconInside && leadingIcon ? (size === 'sm' ? 'ltr:pl-9 rtl:pr-9' : size === 'lg' ? 'ltr:pl-12 rtl:pr-12' : 'ltr:pl-10 ltr:pr-3.5 rtl:pr-10 rtl:pl-3.5') : ''
    const padRightClassBase = (szName) => (szName === 'sm' ? 'ltr:pr-9 rtl:pl-9' : szName === 'lg' ? 'ltr:pr-12 rtl:pl-12' : 'ltr:pr-10 ltr:pl-10 rtl:pl-10 rtl:pr-10')
    const padRightForTrailing = iconInside && trailingIcon ? padRightClassBase(size) : ''

    const renderControl = () => {
        // textarea
        if (type === 'textarea') {
            return (
                <div className={`relative ${variant === 'underline' ? 'w-full' : 'w-full'}`}>
                    <textarea
                        id={id}
                        ref={inputRef}
                        className={`${baseField} ${sz.textarea} min-h-[2.5rem] py-2`}
                        placeholder={placeholder}
                        rows={rows}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                        {...rest}
                        maxLength={maxLength}
                        disabled={disabled}
                        readOnly={readOnly}
                    />
                    {showCount && typeof maxLength === 'number' && (
                        <span className='absolute bottom-1 ltr:right-2 rtl:left-2 text-xs text-gray-500'>{`${(value?.length ?? 0)}/${maxLength}`}</span>
                    )}
                </div>
            )
        }

        // select
        if (type === 'select') {
            return (
                <select
                    id={id}
                    ref={inputRef}
                    className={`${baseField} appearance-none bg-no-repeat bg-right pr-9`}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    {...rest}
                    disabled={disabled}
                    readOnly={readOnly}
                >
                    {placeholder && <option value="" disabled>{placeholder}</option>}
                    {options.map((opt, i) => (
                        <option key={i} value={typeof opt === 'string' ? opt : opt.value}>
                            {typeof opt === 'string' ? opt : opt.label}
                        </option>
                    ))}
                </select>
            )
        }

        // file
        if (type === 'file') {
            return (
                <label className={`flex items-center ${sz.gap} ${sz.radius} border ${pal.border} ${pal.ring} ${pal.focus} bg-white dark:bg-gray-900 px-3 py-2 cursor-pointer`}>
                    <FiUpload className={`shrink-0 ${sz.icon} text-gray-500`} />
                    <span className='text-sm text-gray-700 dark:text-gray-200'>{fileName || 'Choose file'}</span>
                    <input type='file' className='hidden' onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} {...rest} />
                </label>
            )
        }

        // color picker
        if (type === 'color') {
            return (
                <div className='relative w-full'>
                    <input
                        id={id}
                        ref={inputRef}
                        type='color'
                        className={`h-10 w-full p-0 border ${pal.border} ${pal.ring} ${pal.focus} ${sz.radius} bg-transparent`}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                        {...rest}
                        disabled={disabled}
                        readOnly={readOnly}
                    />
                </div>
            )
        }

        // range slider
        if (type === 'range') {
            return (
                <div className='w-full'>
                    <input
                        id={id}
                        ref={inputRef}
                        type='range'
                        min={min ?? 0}
                        max={max ?? 100}
                        step={step ?? 1}
                        value={value}
                        onChange={onChange}
                        {...rest}
                        className={`w-full accent-primary-600 dark:accent-primary-400 ${pal.ring}`}
                    />
                </div>
            )
        }

        // phone (with addonStart like +91)
        // fallthrough to text input with pattern

        // password with toggle
        if (type === 'password') {
            const labelLeft = iconInside && leadingIcon ? (size === 'sm' ? 'ltr:left-9 rtl:right-9' : size === 'lg' ? 'ltr:left-12 rtl:right-12' : 'ltr:left-10 rtl:right-10') : 'ltr:left-3 rtl:right-3'
            return (
                <div className={`relative w-full`}>
                    <input
                        id={id}
                        ref={inputRef}
                        type={showPw ? 'text' : 'password'}
                        className={`${baseField} ${padLeftClass} ${padRightClassBase(size)} ${inputClassName} ${floating ? 'peer placeholder-transparent min-h-14.5' : ''}`}
                        placeholder={floating ? ' ' : (placeholder || '')}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                        {...rest}
                        disabled={disabled}
                        readOnly={readOnly}
                        required={required}
                        min={min}
                        max={max}
                        step={step}
                    />
                    {iconInside && leadingIcon && (
                        <span className={`pointer-events-none absolute inset-y-0 ltr:left-3 rtl:right-3 flex items-center ${sz.icon} text-gray-400 dark:text-gray-500`}>{leadingIcon}</span>
                    )}
                    {floating && (
                        <label htmlFor={id} className={`absolute ${labelLeft} top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 transition-all duration-150 pointer-events-none ${'peer-focus:top-3 peer-focus:text-xs peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400 peer-not-placeholder-shown:top-3 peer-not-placeholder-shown:text-xs'
                            }`}>
                            {label}
                        </label>
                    )}
                    <button type='button' onClick={() => setShowPw(v => !v)} className={`absolute inset-y-0 ltr:right-2 rtl:left-2 my-auto h-8 w-8 inline-flex items-center justify-center ${sz.icon} text-gray-500 hover:text-gray-800 dark:hover:text-gray-100`}>
                        {showPw ? <FiEyeOff /> : <FiEye />}
                    </button>
                </div>
            )
        }

        // number with stepper
        if (type === 'number') {
            const inc = () => {
                const curr = parseFloat(inputRef.current?.value || value || 0)
                const next = isNaN(curr) ? 0 : curr + (step || 1)
                onChange && onChange({ target: { value: String(next) } })
            }
            const dec = () => {
                const curr = parseFloat(inputRef.current?.value || value || 0)
                const next = isNaN(curr) ? 0 : curr - (step || 1)
                onChange && onChange({ target: { value: String(next) } })
            }
            return (
                <div className='flex items-center w-full'>
                    <button type='button' onClick={dec} className={`h-10 w-10 inline-flex items-center justify-center border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 ${sz.radius}`}><FiMinus /></button>
                    <input
                        id={id}
                        ref={inputRef}
                        type='number'
                        className={`${baseField} text-center ${inputClassName}`}
                        placeholder={placeholder}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                        {...rest}
                        disabled={disabled}
                        readOnly={readOnly}
                        required={required}
                        min={min}
                        max={max}
                        step={step}
                    />
                    <button type='button' onClick={inc} className={`h-10 w-10 inline-flex items-center justify-center border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 ${sz.radius}`}><FiPlus /></button>
                </div>
            )
        }

        // search with icon and clear
        if (type === 'search') {
            const doClear = () => {
                if (onChange) onChange({ target: { value: '' } })
                if (inputRef.current) inputRef.current.value = ''
            }
            return (
                <div className='relative w-full'>
                    <input
                        id={id}
                        ref={inputRef}
                        type='search'
                        className={`${baseField} ${padLeftClass || 'pl-10'} ${clearable ? padRightClassBase(size) : ''} ${inputClassName}`}
                        placeholder={placeholder || 'Search...'}
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                        {...rest}
                        disabled={disabled}
                        readOnly={readOnly}
                    />
                    <span className={`pointer-events-none absolute inset-y-0 ltr:left-3 rtl:right-3 flex items-center ${sz.icon} text-gray-500`}><FiSearch /></span>

                </div>
            )
        }

        // default text-like inputs (text, email, date, phone, url, etc.)
        const labelLeft = iconInside && leadingIcon ? (size === 'sm' ? 'ltr:left-9 rtl:right-9' : size === 'lg' ? 'ltr:left-12 rtl:right-12' : 'ltr:left-10 rtl:right-10') : 'ltr:left-3 rtl:right-3'
        return (
            <div className='relative w-full'>
                <input
                    id={id}
                    ref={inputRef}
                    type={type}
                    className={`dark:[&::-webkit-calendar-picker-indicator]:invert rtl:text-right rtl:placeholder:text-right ${baseField} ${padLeftClass} ${padRightForTrailing} ${inputClassName} ${floating ? 'min-h-14.5 peer placeholder-transparent' : ''}`}
                    placeholder={floating ? ' ' : (placeholder || '')}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    {...rest}
                    disabled={disabled}
                    readOnly={readOnly}
                    required={required}
                    min={min}
                    max={max}
                    step={step}
                />
                {iconInside && leadingIcon && (
                    <span className={`pointer-events-none absolute inset-y-0 ltr:left-3 rtl:right-3 flex items-center ${sz.icon} text-gray-400 dark:text-gray-500`}>{leadingIcon}</span>
                )}
                {floating && (
                    <label htmlFor={id} className={`absolute ${labelLeft} top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 transition-all duration-150 pointer-events-none ${'peer-focus:top-3 peer-focus:text-xs peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400 peer-not-placeholder-shown:top-3 peer-not-placeholder-shown:text-xs'
                        }`}>
                        {label}
                    </label>
                )}
                {iconInside && trailingIcon && (
                    <span className={`pointer-events-none absolute inset-y-0 ltr:right-3 rtl:left-3 flex items-center ${sz.icon} text-gray-400 dark:text-gray-500`}>{trailingIcon}</span>
                )}
            </div>
        )
    }

    return (
        <div className={`w-full ${className}`}>
            {label && !floating && (
                <label htmlFor={id} className='block mb-1 text-sm font-medium text-gray-700 dark:text-gray-200'>
                    {label} {required && <span className='text-rose-500'>*</span>}
                </label>
            )}
            <div className={`${wrapBase}`}>
                {addonStart && <span className={addonCls}>{addonStart}</span>}
                {!iconInside && leading}
                <div className='flex-1 min-w-0'>
                    {renderControl()}
                </div>
                {!iconInside && trailing}
                {addonEnd && <span className={addonCls}>{addonEnd}</span>}
            </div>
            {(helper || error) && (
                <div className='mt-1 text-xs'>
                    {error ? (
                        <span className='text-rose-500'>{typeof error === 'string' ? error : 'Invalid value'}</span>
                    ) : (
                        <span className='text-gray-500 dark:text-gray-400'>{helper}</span>
                    )}
                </div>
            )}
        </div>
    )
}

export default Input;
