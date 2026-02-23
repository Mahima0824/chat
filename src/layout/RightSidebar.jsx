import React from 'react';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { useCustomizer } from '../context/CustomizerContext';
import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { useRTL } from '../context/RTLContext';
import { FiDroplet, FiLayout, FiMoon, FiSidebar, FiMaximize2, FiMinimize2, FiArrowRight, FiArrowLeft, FiRotateCcw, FiLayers, FiGrid, FiNavigation, FiGlobe, FiSettings } from 'react-icons/fi';

const RightSidebar = ({ open, onClose }) => {
  const {
    setPrimaryPreset,
    setRoundedPreset,
    setBorderPreset,
    sidebarStyle,
    setSidebarStyle,
    setSidebarGradient,
    setSidebarColor,
  } = useCustomizer()

  const { orientation, setOrientation, mode, setMode } = useSidebar()
  const { theme } = useTheme()
  const { isRTL, toggleRTL } = useRTL()
  const isHorizontal = orientation === 'horizontal'

  // Remove auto-switch - let user control sidebar style independently

  return (
    <Modal open={open} onClose={onClose} size="lg" variant="soft" showClose isRTL={isRTL}
      title="Appearance Settings"
      description="Customize your workspace"
      mode={isRTL ? "drawer-left" : "drawer-right"}
    >
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-6">

          {/* Sidebar Theme */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiSettings className="w-4 h-4 text-primary-600" />
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">Sidebar Theme</h4>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'primary', label: 'Primary', icon: FiDroplet },
                { key: 'dark', label: 'Dark', icon: FiMoon },
                { key: 'glass', label: 'Gradient', icon: FiLayers }
              ].map((style) => {
                const isSelected = sidebarStyle === style.key
                const IconComponent = style.icon

                return (
                  <button key={style.key} disabled={isHorizontal}
                    onClick={!isHorizontal ? () => setSidebarStyle(style.key) : undefined}
                    className={`relative p-3 rounded-lg border transition-all ${isSelected
                        ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                      } ${isHorizontal ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-8 h-6 rounded flex items-center justify-center ${style.key === 'primary' ? 'bg-primary-500' :
                          style.key === 'dark' ? 'bg-gray-800' :
                            'bg-gradient-to-r from-primary-500/30 to-primary-600/30 backdrop-blur-sm'
                        }`}>
                        <IconComponent className={`w-3 h-3 ${style.key === 'primary' ? 'text-white' :
                            style.key === 'dark' ? 'text-gray-300' :
                              'text-primary-600'
                          }`} />
                      </div>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {style.label}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute -top-1 right-0 w-4 h-4 bg-primary-500 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Sidebar Size */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiSidebar className="w-4 h-4 text-primary-600" />
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">Sidebar Size</h4>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'sm', label: 'Compact', icon: FiMinimize2 },
                { key: 'lg', label: 'Comfortable', icon: FiMaximize2 }
              ].map((size) => {
                const isSelected = mode === size.key
                const IconComponent = size.icon

                return (
                  <button
                    key={size.key}
                    disabled={isHorizontal}
                    onClick={!isHorizontal ? () => setMode(size.key) : undefined}
                    className={`relative p-3 rounded-lg border transition-all ${isSelected
                        ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                      } ${isHorizontal ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-center gap-1">
                        <div className={`${size.key === 'sm' ? 'w-2' : 'w-3'} h-6 bg-primary-500 rounded`}></div>
                        <div className={`${size.key === 'sm' ? 'w-6' : 'w-5'} h-6 bg-gray-300 dark:bg-gray-600 rounded`}></div>
                      </div>
                      <div className="flex items-center gap-1">
                        <IconComponent className="w-3 h-3 text-primary-500" />
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                          {size.label}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute -top-1 -right-0 w-4 h-4 bg-primary-500 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Navigation Layout */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiNavigation className="w-4 h-4 text-primary-600" />
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">Navigation Layout</h4>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'vertical', label: 'Vertical', icon: FiGrid },
                { key: 'horizontal', label: 'Horizontal', icon: FiLayout }
              ].map((orient) => {
                const isSelected = orientation === orient.key
                const IconComponent = orient.icon

                return (
                  <button
                    key={orient.key}
                    onClick={() => setOrientation(orient.key)}
                    className={`relative p-3 rounded-lg border transition-all ${isSelected
                        ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                      }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-center justify-center">
                        {orient.key === 'vertical' ? (
                          <div className="flex gap-1">
                            <div className="w-2 h-6 bg-primary-500/10 rounded"></div>
                            <div className="w-4 h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-1">
                            <div className="w-8 h-2 bg-primary-500 rounded"></div>
                            <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <IconComponent className="w-3 h-3 text-primary-500" />
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                          {orient.label}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute -top-1 right-0 w-4 h-4 bg-primary-500 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Text Direction */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiGlobe className="w-4 h-4 text-primary-600" />
              <h4 className="font-semibold text-gray-900 dark:text-gray-100">Direction</h4>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: false, label: 'LTR', icon: FiArrowRight },
                { key: true, label: 'RTL', icon: FiArrowLeft }
              ].map((direction) => {
                const isSelected = isRTL === direction.key
                const IconComponent = direction.icon

                return (
                  <button key={direction.label}
                    onClick={() => isRTL !== direction.key && toggleRTL()}
                    className={`relative p-3 rounded-lg border transition-all ${isSelected
                        ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                      }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <IconComponent className="w-5 h-5 text-primary-500" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {direction.label}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute -top-1 right-0 w-4 h-4 bg-primary-500 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">Close</Button>
            <Button variant="solid" color="primary"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setPrimaryPreset('primary')
                setRoundedPreset('2xl')
                setBorderPreset('border')
                setSidebarStyle('primary')
                setSidebarGradient(true)
                setSidebarColor('#2563EB')
                setOrientation('vertical')
                setMode('lg')
                if (isRTL) toggleRTL()
              }}
              className="flex-1"
              leftIcon={<FiRotateCcw />}
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default RightSidebar;