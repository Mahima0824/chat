import React, { useState } from 'react';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';

const Section = ({ title, children }) => (
  <Card className='space-y-3 p-5'>
  <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='flex flex-wrap gap-4'>
      {children}
    </div>
  </Card>
)

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']
const VARIANTS = ['soft', 'outline', 'solid', 'glass']
const SIZES = ['sm', 'md', 'lg', 'xl']
const TRANSITIONS = ['scale', 'fade', 'slide-up']

const ModalUi = () => {
  const [open, setOpen] = useState(false)
  const [cfg, setCfg] = useState({
    title: 'Sample Modal',
    description: 'Use the buttons to preview different combinations.',
    color: 'indigo',
    variant: 'soft',
    size: 'md',
    position: 'center',
    transition: 'scale',
  })

  const launch = (overrides = {}) => {
    setCfg(prev => ({ ...prev, ...overrides }))
    setOpen(true)
  }

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Modal Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Dialog boxes and overlays for user interactions</p>
        </div>
      </div>

      <Section title='Basic Examples'>
        <Button onClick={() => launch({ title: 'Basic Modal', color: 'primary', variant: 'soft', size: 'md', position: 'center', transition: 'scale' })}>Open Basic</Button>
        <Button color='success' variant='outline' onClick={() => launch({ title: 'Success', color: 'success', variant: 'outline' })}>Success Outline</Button>
        <Button color='danger' onClick={() => launch({ title: 'Danger Action', color: 'danger', variant: 'solid' })}>Danger Solid</Button>
        <Button color='purple' variant='soft' onClick={() => launch({ title: 'Glass Top', color: 'purple', variant: 'glass', position: 'top', transition: 'slide-up' })}>Glass Top</Button>
      </Section>

      <Section title='All Variants (click to preview)'>
        {VARIANTS.map(v => (
          <Button key={v} variant={v === 'solid' ? 'solid' : v === 'outline' ? 'outline' : 'soft'} onClick={() => launch({ title: `${v} variant`, variant: v })}>
            {v}
          </Button>
        ))}
      </Section>

      <Section title='Colors (soft variant)'>
        {COLORS.map(c => (
          <Button key={`soft-${c}`} color={c} variant='soft' onClick={() => launch({ title: `${c} / soft`, color: c, variant: 'soft' })}>{c}</Button>
        ))}
      </Section>

      <Section title='Colors (outline variant)'>
        {COLORS.map(c => (
          <Button key={`out-${c}`} color={c} variant='outline' onClick={() => launch({ title: `${c} / outline`, color: c, variant: 'outline' })}>{c}</Button>
        ))}
      </Section>

      <Section title='Colors (solid variant)'>
        {COLORS.map(c => (
          <Button key={`solid-${c}`} color={c} variant='solid' onClick={() => launch({ title: `${c} / solid`, color: c, variant: 'solid' })}>{c}</Button>
        ))}
      </Section>

      <Section title='Sizes'>
        {SIZES.map(s => (
          <Button key={s} onClick={() => launch({ title: `Size ${s}`, size: s })}>{s.toUpperCase()}</Button>
        ))}
      </Section>

      <Section title='Positions & Transitions'>
        <Button onClick={() => launch({ title: 'Centered / Scale', position: 'center', transition: 'scale' })}>Center / Scale</Button>
        <Button color='info' variant='soft' onClick={() => launch({ title: 'Centered / Fade', position: 'center', transition: 'fade', color: 'info' })}>Center / Fade</Button>
        <Button color='warning' variant='outline' onClick={() => launch({ title: 'Top / Slide-up', position: 'top', transition: 'slide-up', color: 'warning' })}>Top / Slide-up</Button>
      </Section>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={cfg.title}
        description={cfg.description}
        color={cfg.color}
        variant={cfg.variant}
        size={cfg.size}
        position={cfg.position}
        transition={cfg.transition}
        primaryAction={{ label: 'Confirm', color: cfg.color, onClick: () => setOpen(false) }}
        secondaryAction={{ label: 'Cancel', variant: 'outline', color: cfg.color, onClick: () => setOpen(false) }}
      >
        <p className='text-gray-700 dark:text-gray-300'>
          This is a demo modal. You can configure color, variant, size, position and transition using the buttons above.
        </p>
      </Modal>
    </div>
  )
}

export default ModalUi;
