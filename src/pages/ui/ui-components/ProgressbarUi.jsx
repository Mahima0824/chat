import React, { useState } from 'react';
import Card from '../../../components/ui/Card';
import Progress from '../../../components/ui/Progress';

const Section = ({ title, children }) => (
  <Card className='space-y-3'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='flex flex-col gap-5'>
      {children}
    </div>
  </Card>
)

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']

const ProgressbarUi = () => {
  const [val, setVal] = useState(45)
  const [buf, setBuf] = useState(70)

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Progress Bar Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Visual indicators for task completion and loading states</p>
        </div>
      </div>

      <Section title='Colors (Solid)'>
        <div className='grid gap-4 md:grid-cols-2'>
          {COLORS.map(c => (
            <div key={c} className='space-y-1'>
              <div className='text-sm text-gray-600 dark:text-gray-300'>{c}</div>
              <Progress value={60} color={c} />
            </div>
          ))}
        </div>
      </Section>

      <Section title='Variants (Linear)'>
        <div className='grid gap-4 md:grid-cols-2'>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Soft</div>
            <Progress value={65} color='indigo' variant='soft' />
          </div>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Striped</div>
            <Progress value={50} color='teal' variant='striped' />
          </div>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Gradient</div>
            <Progress value={75} color='purple' variant='gradient' />
          </div>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Rounded Pill</div>
            <Progress value={40} color='success' rounded='pill' />
          </div>
        </div>
      </Section>

      <Section title='Sizes'>
        <Progress value={55} size='sm' color='info' />
        <Progress value={55} size='md' color='info' />
        <Progress value={55} size='lg' color='info' />
      </Section>

      <Section title='Buffer & Indeterminate'>
        <div className='grid gap-4 md:grid-cols-2'>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Buffer</div>
            <Progress value={val} buffer={buf} color='warning' />
          </div>
          <div>
            <div className='text-sm mb-1 text-gray-600 dark:text-gray-300'>Indeterminate</div>
            <Progress indeterminate color='secondary' />
          </div>
        </div>
      </Section>

      <Section title='With Label'>
        <Progress value={72} color='danger' showLabel label='72%' />
        <Progress value={33} color='teal' showLabel rounded='pill' label='33%' />
      </Section>

      <Section title='Stacked Segments'>
        <div className='grid gap-4 md:grid-cols-2'>
          <Progress segments={[{ value: 30, color: 'primary' }, { value: 20, color: 'warning' }, { value: 50, color: 'success' }]} rounded='pill' />
          <Progress segments={[{ value: 10, color: 'danger' }, { value: 40, color: 'info' }, { value: 50, color: 'purple' }]} />
        </div>
      </Section>

      <Section title='Steps'>
        <div className='grid gap-4 md:grid-cols-2'>
          <Progress steps={5} currentStep={2} color='indigo' />
          <Progress steps={6} currentStep={4} color='success' />
        </div>
      </Section>

      <Section title='Inside Label'>
        <Progress value={68} color='primary' showLabel labelPosition='inside' />
      </Section>
    </div>
  )
}

export default ProgressbarUi;
