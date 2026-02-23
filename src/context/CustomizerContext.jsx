import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CustomizerContext = createContext(null)

const defaultState = {
  sidebarStyle: 'light', // 'light' | 'dark' | 'glass'
  sidebarGradient: true,
  sidebarColor: '#ffffff', // default blue-600 (for active menu items)
  textSize: 'md', // 'sm' | 'md' | 'lg'
  sidebarBgPreset: 'default', // 'default' keeps original sidebar UI, others override background only
  primaryPreset: 'primary',
  // UI shape controls
  roundedPreset: '2xl', // 'none' | '2xl'
  borderPreset: 'border', // 'none' | 'border'
}

const STORAGE_KEY = 'customizer'

export const CustomizerProvider = ({ children }) => {
  const [state, setState] = useState(defaultState)

  // load from storage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw)
        setState(prev => ({ ...prev, ...saved }))
      }
    } catch { }
  }, [])

  // apply sidebar color to CSS variable
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--sidebar-accent-color', state.sidebarColor)
  }, [state.sidebarColor])

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch { }
  }, [state])

  const setSidebarStyle = (style) => setState(s => ({ ...s, sidebarStyle: style }))
  const setSidebarGradient = (val) => setState(s => ({ ...s, sidebarGradient: !!val }))
  const setSidebarColor = (val) => setState(s => ({ ...s, sidebarColor: val }))
  const setTextSize = (val) => setState(s => ({ ...s, textSize: val }))
  const setSidebarBgPreset = (val) => setState(s => ({ ...s, sidebarBgPreset: val }))
  const setPrimaryPreset = (val) => setState(s => ({ ...s, primaryPreset: val }))
  const setRoundedPreset = (val) => setState(s => ({ ...s, roundedPreset: val }))
  const setBorderPreset = (val) => setState(s => ({ ...s, borderPreset: val }))

  // Simple helpers to map presets to Tailwind classes in consumers
  // IMPORTANT: Use static class strings so Tailwind JIT can detect them without safelisting.
  const getRoundedClass = (area, isVertical = true) => {
    const size = state.roundedPreset // 'none' | '2xl'
    if (size === 'none') return ''
    // Explicit static mappings so Tailwind sees these exact tokens:
    // - 'rounded-lg'
    // - 'rounded-b-2xl'
    switch (area) {
      case 'sidebar':
        return 'rounded-lg'
      case 'header':
        return isVertical ? 'rounded-b-2xl' : 'rounded-lg'
      case 'content':
        return 'rounded-lg'
      default:
        return ''
    }
  }

  const getBorderClass = (area, isVertical = true) => {
    const preset = state.borderPreset // 'none' | 'border'
    const color = 'border-gray-200 dark:border-gray-700'
    // Use border-0 instead of border-none so per-component overrides like border-t-4 still work
    if (preset === 'none') return 'border-0'
    if (area === 'sidebar') {
      const side = isVertical ? 'border-r' : 'border-b'
      return `${side} ${color}`
    }
    if (area === 'header') {
      return `border-b ${color}`
    }
    if (area === 'content') {
      return `border ${color}`
    }
    return `border ${color}`
  }

  const value = useMemo(() => ({
    ...state,
    setSidebarStyle,
    setSidebarGradient,
    setSidebarColor,
    setTextSize,
    setSidebarBgPreset,
    setPrimaryPreset,
    setRoundedPreset,
    setBorderPreset,
    getRoundedClass,
    getBorderClass,
  }), [state])

  return (
    <CustomizerContext.Provider value={value}>
      {children}
    </CustomizerContext.Provider>
  )
}

export const useCustomizer = () => {
  const ctx = useContext(CustomizerContext)
  if (!ctx) throw new Error('useCustomizer must be used within a CustomizerProvider')
  return ctx
}

export default CustomizerContext;
