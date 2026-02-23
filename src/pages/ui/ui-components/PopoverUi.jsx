import React from 'react';
import Card from '../../../components/ui/Card';
import Popover from '../../../components/ui/Popover';

const Section = ({ title, children }) => (
  <div className='space-y-3 mb-6 sm:mb-8'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='flex flex-wrap gap-4 sm:gap-6'>
      {children}
    </div>
  </div>
)

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']
const VARIANTS = ['soft', 'outline', 'solid', 'glass']
const PLACEMENTS = ['bottom-start', 'bottom-end', 'top-start', 'top-end', 'left', 'right']
const TRANSITIONS = ['scale', 'fade', 'slide']

const DemoContent = () => (
  <div>
    <p className='text-sm'>Lightweight popover content with any React nodes.</p>
    <ul className='mt-2 text-sm list-disc pl-4 text-gray-600 dark:text-gray-300'>
      <li>Keyboard accessible</li>
      <li>Dark mode ready</li>
      <li>Headless UI under the hood</li>
    </ul>
  </div>
)

const PopoverUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Popover Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Floating content containers triggered by user interaction</p>
        </div>
      </div>

      <Card>
        <Section title='Basic Usage'>
          <Popover label='Open Popover' title='Hello' description='This is a simple popover.' color='primary'>
            <DemoContent />
          </Popover>
          <Popover label='Success / Outline' title='Done' description='Operation finished.' color='success' variant='outline'>
            <DemoContent />
          </Popover>
          <Popover label='Danger / Solid' title='Warning' description='Are you sure?' color='danger' variant='solid'>
            <DemoContent />
          </Popover>
          <Popover label='Glass / Indigo' title='Frosted' description='Subtle glass effect.' color='indigo' variant='glass'>
            <DemoContent />
          </Popover>
        </Section>

        <Section title='Placements'>
          {PLACEMENTS.map(p => (
            <Popover key={p} label={p} placement={p} color='secondary'>
              <DemoContent />
            </Popover>
          ))}
        </Section>

        <Section title='Transitions'>
          {TRANSITIONS.map(t => (
            <Popover key={t} label={t} transition={t} color='teal'>
              <DemoContent />
            </Popover>
          ))}
        </Section>

        <Section title='Variants'>
          {VARIANTS.map(v => (
            <Popover key={v} label={v} variant={v} color='purple' title={v.toUpperCase()} description={`Variant: ${v}`}>
              <DemoContent />
            </Popover>
          ))}
        </Section>

        <Section title='Colors (Soft Variant)'>
          {COLORS.map(c => (
            <Popover key={`soft-${c}`} label={c} color={c} variant='soft' title={c.toUpperCase()}>
              <DemoContent />
            </Popover>
          ))}
        </Section>

        <Section title='Actions Footer'>
          <Popover
            label='With Actions'
            title='Confirm Action'
            description='Choose an option below.'
            color='warning'
            actions={[
              { label: 'Cancel', variant: 'outline', color: 'secondary', onClick: () => { } },
              { label: 'Confirm', variant: 'solid', color: 'warning', onClick: () => { } },
            ]}
          >
            <p className='text-sm'>You can add primary/secondary actions in the footer.</p>
          </Popover>
        </Section>
      </Card>
    </div>
  )
}

export default PopoverUi;
