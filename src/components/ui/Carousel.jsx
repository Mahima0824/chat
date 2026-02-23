import React from 'react';
import Slider from 'react-slick';

// Reusable Carousel component powered by react-slick
// Props
// - items: Array<{ id?: string|number, image: string, title?: string, subtitle?: string, description?: string }>
// - variant: 'basic' | 'cards' | 'center' | 'fade' | 'variable' | 'autoplay' | 'multi'
// - settings: object (override slick settings)
// - className: string
// - card: boolean (force card layout regardless of variant)

// Palette aligned with Button component categories (primary, secondary, success, etc.)
const colorStyles = {
  primary: {
    arrow: 'bg-primary-500/10 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-500/80 dark:border-primary-800/60',
    dotActive: 'bg-primary-600',
    dot: 'bg-primary-500/30',
    pill: 'bg-primary-500/50',
  },
  secondary: {
    arrow: 'bg-slate-50/90 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60',
    dotActive: 'bg-slate-700', dot: 'bg-slate-300', pill: 'bg-slate-200',
  },
  success: {
    arrow: 'bg-emerald-50/90 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60',
    dotActive: 'bg-emerald-600', dot: 'bg-emerald-200', pill: 'bg-emerald-100',
  },
  danger: {
    arrow: 'bg-rose-50/90 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60',
    dotActive: 'bg-rose-600', dot: 'bg-rose-200', pill: 'bg-rose-100',
  },
  warning: {
    arrow: 'bg-amber-50/90 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60',
    dotActive: 'bg-amber-500', dot: 'bg-amber-200', pill: 'bg-amber-100',
  },
  info: {
    arrow: 'bg-cyan-50/90 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-800/60',
    dotActive: 'bg-cyan-600', dot: 'bg-cyan-200', pill: 'bg-cyan-100',
  },
  purple: {
    arrow: 'bg-purple-50/90 dark:bg-violet-900/30 text-purple-700 dark:text-violet-300 border border-purple-200/80 dark:border-violet-800/60',
    dotActive: 'bg-purple-600', dot: 'bg-purple-200', pill: 'bg-purple-100',
  },
  pink: {
    arrow: 'bg-pink-50/90 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border border-pink-200/80 dark:border-pink-800/60',
    dotActive: 'bg-pink-600', dot: 'bg-pink-200', pill: 'bg-pink-100',
  },
  teal: {
    arrow: 'bg-teal-50/90 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/60',
    dotActive: 'bg-teal-600', dot: 'bg-teal-200', pill: 'bg-teal-100',
  },
  indigo: {
    arrow: 'bg-indigo-50/90 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/60',
    dotActive: 'bg-indigo-600', dot: 'bg-indigo-200', pill: 'bg-indigo-100',
  },
}

// Static Tailwind class tokens per color for visible differences on cards
const colorTokens = {
  primary: {
    text: 'text-primary-700 dark:text-primary-300',
    border: 'border-primary-500 dark:border-primary-800/60',
    softBg: 'bg-primary-500/10 dark:bg-primary-900/20',
    grad: 'from-primary-50 to-blue-50 dark:from-primary-900/25 dark:to-blue-900/20',
    overlayTint: 'from-primary-900/40',
    chip: 'bg-primary-600 text-white',
  },
  secondary: {
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-200 dark:border-slate-700/60',
    softBg: 'bg-slate-100 dark:bg-slate-800/40',
    grad: 'from-slate-50 to-slate-100 dark:from-slate-800/40 dark:to-slate-800/20',
    overlayTint: 'from-slate-900/40',
    chip: 'bg-slate-700 text-white',
  },
  success: {
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    softBg: 'bg-emerald-50 dark:bg-emerald-900/20',
    grad: 'from-emerald-50 to-teal-50 dark:from-emerald-900/25 dark:to-teal-900/20',
    overlayTint: 'from-emerald-900/40',
    chip: 'bg-emerald-600 text-white',
  },
  danger: {
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-800/60',
    softBg: 'bg-rose-50 dark:bg-rose-900/20',
    grad: 'from-rose-50 to-pink-50 dark:from-rose-900/25 dark:to-pink-900/20',
    overlayTint: 'from-rose-900/40',
    chip: 'bg-rose-600 text-white',
  },
  warning: {
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800/60',
    softBg: 'bg-amber-50 dark:bg-amber-900/20',
    grad: 'from-amber-50 to-orange-50 dark:from-amber-900/25 dark:to-orange-900/20',
    overlayTint: 'from-amber-900/40',
    chip: 'bg-amber-500 text-white',
  },
  info: {
    text: 'text-cyan-700 dark:text-cyan-300',
    border: 'border-cyan-200 dark:border-cyan-800/60',
    softBg: 'bg-cyan-50 dark:bg-cyan-900/20',
    grad: 'from-cyan-50 to-sky-50 dark:from-cyan-900/25 dark:to-sky-900/20',
    overlayTint: 'from-cyan-900/40',
    chip: 'bg-cyan-600 text-white',
  },
  purple: {
    text: 'text-purple-700 dark:text-violet-300',
    border: 'border-purple-200 dark:border-violet-800/60',
    softBg: 'bg-purple-50 dark:bg-violet-900/20',
    grad: 'from-fuchsia-50 to-purple-50 dark:from-fuchsia-900/25 dark:to-purple-900/20',
    overlayTint: 'from-purple-900/40',
    chip: 'bg-purple-600 text-white',
  },
  pink: {
    text: 'text-pink-700 dark:text-pink-300',
    border: 'border-pink-200 dark:border-pink-800/60',
    softBg: 'bg-pink-50 dark:bg-pink-900/20',
    grad: 'from-pink-50 to-rose-50 dark:from-pink-900/25 dark:to-rose-900/20',
    overlayTint: 'from-pink-900/40',
    chip: 'bg-pink-600 text-white',
  },
  teal: {
    text: 'text-teal-700 dark:text-teal-300',
    border: 'border-teal-200 dark:border-teal-800/60',
    softBg: 'bg-teal-50 dark:bg-teal-900/20',
    grad: 'from-teal-50 to-emerald-50 dark:from-teal-900/25 dark:to-emerald-900/20',
    overlayTint: 'from-teal-900/40',
    chip: 'bg-teal-600 text-white',
  },
  indigo: {
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-800/60',
    softBg: 'bg-indigo-50 dark:bg-indigo-900/20',
    grad: 'from-indigo-50 to-blue-50 dark:from-indigo-900/25 dark:to-blue-900/20',
    overlayTint: 'from-indigo-900/40',
    chip: 'bg-indigo-600 text-white',
  },
}

const getVariantSettings = (variant) => {
  switch (variant) {
    case 'cards':
      return {
        // Desktop-first: >=1024 = 3, 640–1023 = 2, <640 = 1
        slidesToShow: 3,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        responsive: [
          { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
          { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ]
      }
    case 'center':
      return {
        centerMode: true, centerPadding: '80px', slidesToShow: 1, dots: true, infinite: true, responsive: [
          // { breakpoint: 640, settings: { centerPadding: '24px' } },
          { breakpoint: 1280, settings: { slidesToShow: 3 } },
          { breakpoint: 1024, settings: { slidesToShow: 2 } },
          { breakpoint: 640, settings: { slidesToShow: 1, centerPadding: '24px' } },
        ]
      }
    case 'fade':
      return { fade: true, dots: true, infinite: true, slidesToShow: 1, slidesToScroll: 1 }
    case 'variable':
      return { variableWidth: true, dots: true, infinite: true }
    case 'autoplay':
      return { autoplay: true, autoplaySpeed: 2500, dots: true, arrows: true, infinite: true, slidesToShow: 1, slidesToScroll: 1 }
    case 'multi':
      return {
        slidesToShow: 4, slidesToScroll: 2, dots: true, infinite: true, responsive: [
          { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 1 } },
          { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
          { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ]
      }
    case 'basic':
    default:
      return { dots: true, infinite: true, slidesToShow: 1, slidesToScroll: 1 }
  }
}

const CardItem = ({ src, title, subtitle, description, variantStyle = 'boxed', color = 'secondary' }) => {
  const tok = colorTokens[color] || colorTokens.secondary
  return (
    <div className="px-2">
      {variantStyle === 'overlay' ? (
        <div className={`relative rounded-xl overflow-hidden border-2 ${tok.border} shadow-sm`}>
          <img src={src} alt={title || 'slide'} className="w-full h-56 object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${tok.overlayTint} via-black/10 to-transparent`} />
          <span className={`absolute top-2 ltr:left-2 rtl:right-2 rtl:left-auto text-xs px-2 py-0.5 rounded-full ${tok.chip}`}>Overlay</span>
          {(title || subtitle || description) && (
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white space-y-1">
              {title && <h4 className="font-semibold drop-shadow">{title}</h4>}
              {subtitle && <p className="text-sm opacity-90">{subtitle}</p>}
              {description && <p className="text-xs opacity-90 line-clamp-2">{description}</p>}
            </div>
          )}
        </div>
      ) : variantStyle === 'gradient' ? (
        <div className={`relative rounded-xl overflow-hidden border-2 ${tok.border} shadow-sm bg-gradient-to-br ${tok.grad}`}>
          <img src={src} alt={title || 'slide'} className="w-full h-52 object-cover" />
          <span className={`absolute top-2 ltr:left-2 rtl:right-2 rtl:left-auto text-xs px-2 py-0.5 rounded-full ${tok.chip}`}>Gradient</span>
          {(title || subtitle || description) && (
            <div className="p-4 space-y-1">
              {title && <h4 className={`font-semibold ${tok.text}`}>{title}</h4>}
              {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
              {description && <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{description}</p>}
            </div>
          )}
        </div>
      ) : variantStyle === 'soft' ? (
        <div className={`relative rounded-xl overflow-hidden border-2 ${tok.border} shadow-sm ${tok.softBg}`}>
          <img src={src} alt={title || 'slide'} className="w-full h-52 object-cover" />
          <span className={`absolute top-2 ltr:left-2 rtl:right-2 rtl:left-auto text-xs px-2 py-0.5 rounded-full ${tok.chip}`}>Soft</span>
          {(title || subtitle || description) && (
            <div className="p-4 space-y-1">
              {title && <h4 className={`font-semibold ${tok.text}`}>{title}</h4>}
              {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
              {description && <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{description}</p>}
            </div>
          )}
        </div>
      ) : (
        <div className={`relative bg-white dark:bg-gray-800 rounded-xl border-2 ${tok.border} overflow-hidden shadow-sm`}>
          <img src={src} alt={title || 'slide'} className="w-full h-52 object-cover" />
          <span className={`absolute top-2 ltr:left-2 rtl:right-2 rtl:left-auto text-xs px-2 py-0.5 rounded-full ${tok.chip}`}>Boxed</span>
          {(title || subtitle || description) && (
            <div className="p-4 space-y-1">
              {title && <h4 className={`font-semibold ${tok.text}`}>{title}</h4>}
              {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
              {description && <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{description}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const ImageItem = ({ src, title, variantStyle = 'minimal' }) => (
  <div className="px-1">
    {variantStyle === 'glass' ? (
      <div className="rounded-xl overflow-hidden border border-white/30 bg-white/40 dark:bg-slate-800/40 backdrop-blur shadow">
        <img src={src} alt={title || 'slide'} className="w-full h-72 object-cover" />
      </div>
    ) : (
      <img src={src} alt={title || 'slide'} className="w-full h-72 object-cover rounded-xl border border-gray-200 dark:border-gray-700" />
    )}
  </div>
)

const Carousel = ({
  items = [],
  variant = 'basic',
  settings = {},
  className = '',
  card = false,
  color = 'secondary', // align with Button palette
  variantStyle = 'minimal', // minimal | boxed | overlay | gradient | soft | glass
  dotStyle = 'dots', // dots | pills | lines
}) => {
  const base = getVariantSettings(variant)
  // Merge user settings
  const merged = { ...base, ...settings }

  // Ensure consistent slidesToShow for 'cards' variant based on current viewport
  if (variant === 'cards' && typeof window !== 'undefined') {
    const w = window.innerWidth
    if (w < 640) {
      merged.slidesToShow = 1
      merged.slidesToScroll = 1
    } else if (w < 1024) {
      merged.slidesToShow = 2
      merged.slidesToScroll = 1
    } else {
      merged.slidesToShow = 3
      merged.slidesToScroll = 1
    }
  }

  const isCardy = card || variant === 'cards'

  // Custom dots rendering
  const customPaging = () => {
    if (dotStyle === 'pills') return (<span className={`block w-6 h-1 rounded-full ${colorStyles[color]?.pill || 'bg-slate-200'}`}></span>)
    if (dotStyle === 'lines') return (<span className="block w-5 h-[3px] rounded bg-gray-300"></span>)
    return (<span className="block w-2 h-2 rounded-full bg-gray-300"></span>)
  }
  const appendDots = dots => (
    <ul className="slick-dots !bottom-0 flex items-center justify-center gap-2 py-3">
      {dots.map((d, i) => (
        <li key={i} className="inline-flex items-center">
          {/* slick injects button inside li; style with global CSS classes below */}
          {d}
        </li>
      ))}
    </ul>
  )

  return (
    <div className={`relative ${className}`}>
      <Slider
        {...merged}
        customPaging={customPaging}
        appendDots={appendDots}
        arrows={false}
        dots={false}
      >
        {items.map((it, idx) => (
          <div key={it.id || idx} className={base.variableWidth ? 'px-2' : ''} style={base.variableWidth && it.width ? { width: it.width } : undefined}>
            {isCardy ? (
              <CardItem src={it.image} title={it.title} subtitle={it.subtitle} description={it.description} variantStyle={variantStyle} color={color} />
            ) : (
              <ImageItem src={it.image} title={it.title} variantStyle={variantStyle} />
            )}
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default Carousel;

