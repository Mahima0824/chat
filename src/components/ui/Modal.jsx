import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import Button from './Button';

// Color tokens (aligned with Button palette) used for header accents, outline, etc.
const colorTokens = {
  primary: { ring: 'ring-primary-400/50', border: 'border-primary-300', head: 'text-primary-500', soft: 'bg-primary-500/10', solid: 'bg-primary text-white' },
  secondary: { ring: 'ring-slate-400/50', border: 'border-slate-300', head: 'text-slate-500', soft: 'bg-slate-100', solid: 'bg-slate-700 text-white' },
  success: { ring: 'ring-emerald-400/50', border: 'border-emerald-300', head: 'text-emerald-500', soft: 'bg-emerald-50', solid: 'bg-emerald-600 text-white' },
  danger: { ring: 'ring-rose-400/50', border: 'border-rose-300', head: 'text-rose-500', soft: 'bg-rose-50', solid: 'bg-rose-600 text-white' },
  warning: { ring: 'ring-amber-400/50', border: 'border-amber-300', head: 'text-amber-500', soft: 'bg-amber-50', solid: 'bg-amber-500 text-white' },
  info: { ring: 'ring-cyan-400/50', border: 'border-cyan-300', head: 'text-cyan-500', soft: 'bg-cyan-50', solid: 'bg-cyan-600 text-white' },
  purple: { ring: 'ring-violet-400/50', border: 'border-violet-300', head: 'text-violet-500', soft: 'bg-violet-50', solid: 'bg-violet-600 text-white' },
  pink: { ring: 'ring-pink-400/50', border: 'border-pink-300', head: 'text-pink-500', soft: 'bg-pink-50', solid: 'bg-pink-600 text-white' },
  teal: { ring: 'ring-teal-400/50', border: 'border-teal-300', head: 'text-teal-500', soft: 'bg-teal-50', solid: 'bg-teal-600 text-white' },
  indigo: { ring: 'ring-indigo-400/50', border: 'border-indigo-300', head: 'text-indigo-500', soft: 'bg-indigo-50', solid: 'bg-indigo-600 text-white' },
}

const sizeMap = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
}

const drawerSizeMap = {
  sm: 'w-[90vw] sm:w-[320px]',
  md: 'w-[90vw] sm:w-[400px]',
  lg: 'w-[90vw] sm:w-[500px]',
  xl: 'w-[90vw] sm:w-[600px]',
}

// position: 'center' | 'top'
const containerAlign = {
  center: 'items-center',
  top: 'items-start pt-10',
}

// transition: 'scale' | 'fade' | 'slide-up' | 'slide-start' | 'slide-end'
const TransitionCfg = {
  scale: {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 scale-95', enterTo: 'opacity-100 scale-100',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 scale-100', leaveTo: 'opacity-0 scale-95',
  },
  fade: {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0', enterTo: 'opacity-100',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100', leaveTo: 'opacity-0',
  },
  'slide-up': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 translate-y-4', enterTo: 'opacity-100 translate-y-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-y-0', leaveTo: 'opacity-0 translate-y-4',
  },
  'slide-start': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 -translate-x-full', enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 -translate-x-full',
  },
  'slide-end': {
    enter: 'transition ease-out duration-200', enterFrom: 'opacity-0 translate-x-full', enterTo: 'opacity-100 translate-x-0',
    leave: 'transition ease-in duration-150', leaveFrom: 'opacity-100 translate-x-0', leaveTo: 'opacity-0 translate-x-full',
  },
}

// variant: 'soft' | 'outline' | 'solid' | 'glass'
const getPanelClasses = (variant, color) => {
  const tok = colorTokens[color] || colorTokens.secondary
  switch (variant) {
    case 'solid':
      return `bg-white dark:bg-gray-900`
    case 'outline':
      return `bg-white/95 dark:bg-gray-900/95 border-2 ${tok.border}`
    case 'glass':
      return 'bg-white/60 dark:bg-gray-800/50 backdrop-blur-xl border border-white/30 dark:border-gray-700/40'
    case 'soft':
    default:
      return `bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800`
  }
}

const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  size = 'md', // sm | md | lg | xl
  color = 'primary',
  variant = 'soft', // soft | outline | solid | glass 
  position = 'center', // center | top
  transition = 'scale', // scale | fade | slide-up | slide-start | slide-end
  mode = 'dialog', // dialog | drawer-left | drawer-right
  showClose = true,
  primaryAction,
  secondaryAction,
  isRTL = false, // RTL support
  isOverflow = true
}) => {
  const tok = colorTokens[color] || colorTokens.primary
  const isDrawer = mode === 'drawer-left' || mode === 'drawer-right'

  // Auto-select transition based on drawer mode and RTL
  let effectiveTransition = transition
  let drawerPosition = ''
  let actualSide = '' // drawer actually kis side pe dikhegi

  if (isDrawer) {
    if (isRTL) {
      // RTL mein: drawer-right actually left pe dikhti hai
      if (mode === 'drawer-right') {
        actualSide = 'left'
        drawerPosition = 'justify-start'
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition
      } else { // drawer-left
        actualSide = 'right'
        drawerPosition = 'justify-end'
        effectiveTransition = transition === 'scale' ? 'slide-start' : transition
      }
    } else {
      // LTR mein: normal
      if (mode === 'drawer-right') {
        actualSide = 'right'
        drawerPosition = 'justify-end'
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition
      } else { // drawer-left
        actualSide = 'left'
        drawerPosition = 'justify-start'
        effectiveTransition = transition === 'scale' ? 'slide-end' : transition
      }
    }
  }

  const T = TransitionCfg[effectiveTransition] || TransitionCfg.scale

  // Rounded corners bhi RTL ke hisaab se
  const drawerRounding = isDrawer
    ? (actualSide === 'right' ? 'rounded-s-2xl' : 'rounded-e-2xl')
    : 'rounded-lg'

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="transition-opacity ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-md" />
        </Transition.Child>

        <div className={`fixed inset-0 flex ${isDrawer ? 'items-stretch' : (containerAlign[position] || containerAlign.center)} ${isDrawer ? drawerPosition : 'justify-center'} ${isDrawer ? '' : 'px-4'}`}>
          <Transition.Child
            as={Fragment}
            enter={T.enter}
            enterFrom={T.enterFrom}
            enterTo={T.enterTo}
            leave={T.leave}
            leaveFrom={T.leaveFrom}
            leaveTo={T.leaveTo}
          >
           <Dialog.Panel className={`
              ${isDrawer ? `h-full flex flex-col min-h-screen max-h-screen ${drawerSizeMap[size] || drawerSizeMap.md}` : `w-full ${sizeMap[size] || sizeMap.md} max-h-[80vh] sm:max-h-screen flex flex-col`}
              ${getPanelClasses(variant, color)}
              ${drawerRounding}
              shadow-xl focus:outline-none ${isOverflow ? 'overflow-hidden' : ''}
            `}>
              {/* Header */}
              {(title || showClose) && (
                <div className={`flex-shrink-0 px-5 py-4 border-b border-gray-200 dark:border-gray-800 flex items-start justify-between ${isDrawer ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur' : ''}`}>
                  <div>
                    {title && <Dialog.Title className={`text-lg font-semibold ${tok.head}`}>{title}</Dialog.Title>}
                    {description && <Dialog.Description className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{description}</Dialog.Description>}
                  </div>
                  {showClose && (
                    <button
                      onClick={onClose}
                      className="group relative p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 transform hover:scale-110 hover:rotate-90"
                    >
                      <span className="sr-only">Close</span>
                      <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {/* Hover effect background */}
                      <div className="absolute inset-0 rounded-lg bg-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                    </button>
                  )}
                </div>
              )}

              {/* Body */}
              <div className={`px-5 py-4 flex-1 ${isDrawer ? 'overflow-y-auto' : 'overflow-y-auto'}`}>
                {children}
              </div>

              {(primaryAction || secondaryAction) && (
                <div className="flex-shrink-0 px-5 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-end gap-3">
                  {secondaryAction && (
                    <Button
                      variant={secondaryAction.variant || 'outline'}
                      color={secondaryAction.color || color}
                      onClick={secondaryAction.onClick}
                      size="md"
                    >
                      {secondaryAction.label || 'Cancel'}
                    </Button>
                  )}
                  {primaryAction && (
                    <Button
                      variant={primaryAction.variant || 'solid'}
                      color={primaryAction.color || color}
                      onClick={primaryAction.onClick}
                      size="md"
                    >
                      {primaryAction.label || 'Confirm'}
                    </Button>
                  )}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  )
}

export default Modal;