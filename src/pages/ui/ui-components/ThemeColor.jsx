import React from 'react';
import Card from '../../../components/ui/Card';
import { useCustomizer } from '../../../context/CustomizerContext';

const ThemeColor = () => {
  const { PRIMARY_PRESETS } = useCustomizer()
  const scales = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Theme Colors</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Customize your application's color palette</p>
        </div>
      </div>

      {/* Current Primary Preview (from CSS variables) */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Current Primary Palette</h3>
        <Card className='p-5'>
          <div className='grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4'>
            {scales.map((s) => (
              <div key={s} className='text-center'>
                <div className='h-12 rounded-lg' style={{ backgroundColor: `var(--color-primary-${s})` }} />
                <div className='mt-1 text-xs text-gray-700 dark:text-gray-300'>var(--color-primary-{s})</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* All Presets with Apply action */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>All Theme Presets</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {Object.entries(PRIMARY_PRESETS).map(([key, preset]) => (
            <Card key={key} className={`p-5 space-y-4 `}>
              <div className='flex items-center justify-between'>
                <div>
                  <h4 className='font-semibold text-gray-800 dark:text-gray-100'>{preset.name}</h4>
                  <div className='text-xs text-gray-500'>{key}</div>
                </div>
              </div>
              <div className='grid grid-cols-5 gap-2'>
                {scales.map((s) => (
                  <>
                    <div>
                      <div key={s} className='rounded h-8' style={{ backgroundColor: preset.colors[s] }} title={`${s}`} />
                      <div key={s} className='text-[10px] my-1 text-center text-gray-600 dark:text-gray-400'>{s}</div>
                    </div>
                  </>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ThemeColor;
