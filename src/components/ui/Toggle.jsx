import React, { useState } from 'react';

const Toggle = ({ 
  defaultChecked = false, 
  checked, 
  onChange, 
  disabled = false,
  size = 'md', // sm | md | lg
  color = 'primary',
  className = '',
  ...props 
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked)
  const isControlled = checked !== undefined
  const currentChecked = isControlled ? checked : isChecked

  const handleToggle = () => {
    if (disabled) return
    if (!isControlled) {
      setIsChecked(!isChecked)
    }
    onChange && onChange(!currentChecked)
  }

  const sizeMap = {
    sm: { width: 'w-9', height: 'h-5', translate: 'translate-x-4', dot: 'h-4 w-4' },
    md: { width: 'w-11', height: 'h-6', translate: 'translate-x-5', dot: 'h-5 w-5' },
    lg: { width: 'w-14', height: 'h-7', translate: 'translate-x-7', dot: 'h-6 w-6' },
  }

  const colorMap = {
    primary: 'bg-primary-600',
    secondary: 'bg-slate-600',
    success: 'bg-emerald-600',
    danger: 'bg-rose-600',
    warning: 'bg-amber-600',
    info: 'bg-cyan-600',
  }

  const sz = sizeMap[size] || sizeMap.md
  const activeColor = colorMap[color] || colorMap.primary

  return (
    <button type="button" role="switch"
      aria-checked={currentChecked}
      onClick={handleToggle}
      disabled={disabled}
      className={`${sz.width} ${sz.height} relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${color}-500 ${
        currentChecked ? activeColor : 'bg-gray-200 dark:bg-gray-700'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      <span
        className={`${sz.dot} inline-block transform rounded-full bg-white shadow-lg transition-transform duration-200 ${
          currentChecked ? sz.translate : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

export default Toggle;
