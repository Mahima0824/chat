import React from 'react';

// Palette tokens aligned with Button
const palette = {
  primary: 'text-primary',
  secondary: 'text-slate-400',
  success: 'text-emerald-500',
  danger: 'text-rose-500',
  warning: 'text-amber-500',
  info: 'text-cyan-500',
  purple: 'text-violet-500',
  pink: 'text-pink-500',
  teal: 'text-teal-500',
  indigo: 'text-indigo-500',
}

const sizeMap = {
  xs: 14,
  sm: 18,
  md: 22,
  lg: 28,
  xl: 36,
}

const Spinner = ({
  type = 'ring', // ring | dual-ring | dots | bounce | bars | pulse | ripple | cube | grid | wave | flip | orbit | comet | hourglass | infinity | circle-dots | arc | radar | helix | aurora
  color = 'indigo',
  size = 'md',
  speed = 1, // 1 = normal, <1 slower, >1 faster
  label,
  showLabel = false,
  className = '',
}) => {
  const px = sizeMap[size] || sizeMap.md
  const colorCls = palette[color] || palette.indigo

  const labelNode = showLabel && (
    <span className={`ltr:ml-2 rtl:mr-2 text-sm text-gray-600 dark:text-gray-300`}>{label ?? 'Loading...'}</span>
  )

  const Wrapper = ({ children }) => (
    <div className={`inline-flex items-center ${className}`}>{children}{labelNode}</div>
  )

  // Individual renderers
  const render = {
    ring: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full border-2 opacity-30 border-current`} />
        <div className={`absolute inset-0 rounded-full border-2 border-t-transparent border-current`} style={{ animation: `spin360 ${1 / speed}s linear infinite` }} />
      </div>
    ),
    'dual-ring': () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full border-2 border-t-transparent border-current`} style={{ animation: `spin360 ${1 / speed}s linear infinite` }} />
        <div className={`absolute inset-1 rounded-full border-2 border-b-transparent border-current opacity-60`} style={{ animation: `spin-rev ${1 / speed}s linear infinite` }} />
      </div>
    ),
    dots: () => (
      <div className={`flex ${colorCls}`} style={{ gap: px / 6 }}>
        {[0, 1, 2].map(i => (
          <span key={i} className={`rounded-full bg-current`} style={{ width: px / 4, height: px / 4, animation: `dots 1s ease-in-out ${i * 0.15}s infinite` }} />
        ))}
      </div>
    ),
    bounce: () => (
      <div className={`flex items-end ${colorCls}`} style={{ gap: px / 6, height: px }}>
        {[0, 1, 2].map(i => (
          <span key={i} className={`w-[${px / 5}px] bg-current rounded-full`} style={{ width: px / 5, height: px / 2, animation: `bounce ${0.9 / speed}s ease-in-out ${i * 0.1}s infinite` }} />
        ))}
      </div>
    ),
    bars: () => (
      <div className={`flex items-end ${colorCls}`} style={{ gap: px / 6, height: px }}>
        {[0, 1, 2, 3, 4].map(i => (
          <span key={i} className={`w-[${px / 10}px] bg-current rounded`} style={{ width: px / 8, height: px / 2, animation: `bar ${1 / speed}s ease-in-out ${i * 0.06}s infinite`, transformOrigin: 'center bottom' }} />
        ))}
      </div>
    ),
    pulse: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full bg-current`} style={{ opacity: .4 }} />
        <div className={`absolute inset-0 rounded-full bg-current`} style={{ animation: `pulse ${1.2 / speed}s ease-in-out infinite` }} />
      </div>
    ),
    ripple: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full border-2 border-current`} style={{ animation: `ripple ${1.4 / speed}s ease-out infinite` }} />
        <div className={`absolute inset-2 rounded-full border-2 border-current opacity-60`} style={{ animation: `ripple ${1.6 / speed}s ease-out .2s infinite` }} />
      </div>
    ),
    cube: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`w-full h-full bg-current`} style={{ transformOrigin: 'center', animation: `flip ${1.2 / speed}s ease-in-out infinite` }} />
      </div>
    ),
    grid: () => (
      <div className={`grid grid-cols-3 grid-rows-3 ${colorCls}`} style={{ width: px, height: px, gap: 2 }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className={`w-full h-full bg-current`} style={{ opacity: (i % 2 ? .6 : .9), animation: `pulse ${1 / speed}s ease-in-out ${i * 0.04}s infinite` }} />
        ))}
      </div>
    ),
    wave: () => (
      <div className={`flex items-end ${colorCls}`} style={{ gap: 2, height: px }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className={`bg-current rounded`} style={{ width: Math.max(2, px / 10), height: px / 2, animation: `wave ${1 / speed}s ease-in-out ${i * 0.06}s infinite` }} />
        ))}
      </div>
    ),
    flip: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 bg-current`} style={{ animation: `flip ${1 / speed}s ease-in-out infinite`, transformOrigin: 'center' }} />
      </div>
    ),
    orbit: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full border-2 opacity-30 border-current`} />
        <div className={`absolute left-1/2 top-0 -translate-x-1/2 w-[${px / 5}px] h-[${px / 5}px] rounded-full bg-current`} style={{ width: px / 5, height: px / 5, transformOrigin: `${px / 2}px ${px / 2}px`, animation: `orbit ${1.2 / speed}s linear infinite` }} />
      </div>
    ),
    comet: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className={`absolute inset-0 rounded-full border-2 opacity-30 border-current`} />
        <div className={`absolute left-1/2 top-0 -translate-x-1/2 w-[${px / 6}px] h-[${px / 6}px] rounded-full bg-current`} style={{ width: px / 6, height: px / 6, boxShadow: `0 0 10px currentColor`, transformOrigin: `${px / 2}px ${px / 2}px`, animation: `comet ${1 / speed}s linear infinite` }} />
      </div>
    ),
    hourglass: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className='w-full h-full border-2 border-current' style={{ clipPath: 'polygon(0 0, 100% 0, 65% 35%, 65% 65%, 100% 100%, 0 100%, 35% 65%, 35% 35%)', animation: `spin360 ${1.2 / speed}s linear infinite` }} />
      </div>
    ),
    infinity: () => (
      <div className={`relative ${colorCls}`} style={{ width: px * 2, height: px }}>
        <div className='absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-1/2 border-2 border-current rounded-full' style={{ animation: `spin360 ${1.2 / speed}s linear infinite`, transformOrigin: '100% 50%' }} />
        <div className='absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-1/2 border-2 border-current rounded-full' style={{ animation: `spin-rev ${1.2 / speed}s linear infinite`, transformOrigin: '0% 50%' }} />
      </div>
    ),
    'circle-dots': () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * 2 * Math.PI
          const r = px / 2
          const x = r + (r - 2) * Math.cos(angle)
          const y = r + (r - 2) * Math.sin(angle)
          return <span key={i} className='absolute rounded-full bg-current' style={{ width: px / 8, height: px / 8, left: x - px / 16, top: y - px / 16, opacity: .3 + i * 0.08, animation: `pulse ${1 / speed}s ease-in-out ${i * 0.05}s infinite` }} />
        })}
      </div>
    ),
    arc: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className='absolute inset-0 rounded-full border-2 border-current border-t-transparent' style={{ clipPath: 'inset(0 0 50% 0)', animation: `spin360 ${0.8 / speed}s linear infinite` }} />
      </div>
    ),
    radar: () => (
      <div className={`relative ${colorCls}`} style={{ width: px, height: px }}>
        <div className='absolute inset-0 rounded-full border-2 border-current opacity-20' />
        <div className='absolute inset-0 rounded-full' style={{ background: 'conic-gradient(from 0deg, currentColor, transparent 60%)', animation: `radar ${1.2 / speed}s linear infinite` }} />
      </div>
    ),
    helix: () => (
      <div className={`relative overflow-hidden ${colorCls}`} style={{ width: px * 1.8, height: px / 1.2 }}>
        <div className='absolute inset-0 flex items-center' style={{ animation: `helix ${1.2 / speed}s linear infinite` }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className='mx-[2px] rounded-full bg-current' style={{ width: px / 8, height: px / 8, opacity: .4 + (i % 2) * .4 }} />
          ))}
        </div>
      </div>
    ),
    aurora: () => (
      <div className={`relative rounded ${colorCls}`} style={{ width: px * 2, height: px / 1.2, background: 'linear-gradient(90deg, currentColor, transparent, currentColor)', backgroundSize: '200% 100%', animation: `aurora ${2 / speed}s ease-in-out infinite` }} />
    ),
  }

  const View = render[type] || render.ring

  return (
    <Wrapper>
      {View()}
    </Wrapper>
  )
}

export default Spinner;
