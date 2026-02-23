import React from 'react';
import Card from '../../../components/ui/Card';
import Spinner from '../../../components/ui/Spinner';

const Section = ({ title, children }) => (
  <Card className='space-y-3'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='flex flex-wrap gap-6 items-center'>
      {children}
    </div>
  </Card>
)

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']
const TYPES = ['ring', 'dual-ring', 'dots', 'bounce', 'bars', 'pulse', 'ripple', 'cube', 'grid', 'wave', 'flip', 'orbit', 'comet', 'hourglass', 'infinity', 'circle-dots', 'arc', 'radar', 'helix', 'aurora']

const SpinnerUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Spinner Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading indicators with various animations</p>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
        <Section title='Basics'>
          <Spinner type='ring' color='indigo' />
          <Spinner type='dual-ring' color='primary' />
          <Spinner type='dots' color='success' />
          <Spinner type='bars' color='warning' />
          <Spinner type='pulse' color='danger' />
        </Section>

        {TYPES.map(type => (
          <Section key={type} title={`${type.charAt(0).toUpperCase() + type.slice(1)} - All Colors`}>
            {COLORS.map(c => (
              <div key={c} className='flex flex-col items-center gap-2'>
                <Spinner type={type} color={c} />
                <div className='text-xs text-gray-600 dark:text-gray-400'>{c}</div>
              </div>
            ))}
          </Section>
        ))}

        <Section title='Sizes'>
          <Spinner type='ring' size='xs' color='info' />
          <Spinner type='ring' size='sm' color='info' />
          <Spinner type='ring' size='md' color='info' />
          <Spinner type='ring' size='lg' color='info' />
          <Spinner type='ring' size='xl' color='info' />
        </Section>

        <Section title='Colors (ring)'>
          {COLORS.map(c => (
            <div key={c} className='flex flex-col items-center gap-2'>
              <Spinner type='ring' color={c} />
              <div className='text-xs text-gray-600 dark:text-gray-400'>{c}</div>
            </div>
          ))}
        </Section>

        <Section title='With Label'>
          <Spinner type='dual-ring' color='purple' showLabel label='Loading...' />
          <Spinner type='dots' color='teal' showLabel />
        </Section>
      </div>
    </div>
  )
}

export default SpinnerUi;
