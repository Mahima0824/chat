import React from 'react';
import Card from '../../../components/ui/Card';
import Tab from '../../../components/ui/Tab';
import { FiHome, FiUser, FiSettings } from 'react-icons/fi';

const Section = ({ title, children }) => (
  <div className='space-y-3 mb-6'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <Card>
      <div className='flex flex-col gap-6'>
        {children}
      </div>
    </Card>
  </div>
)

const sampleContent = (label) => (
  <div className='text-sm text-gray-700 dark:text-gray-200'>
    Content for <span className='font-medium'>{label}</span>
  </div>
)

const baseItems = [
  { label: 'Home', icon: <FiHome />, count: 3, content: sampleContent('Home') },
  { label: 'Profile', icon: <FiUser />, content: sampleContent('Profile') },
  { label: 'Settings', icon: <FiSettings />, content: sampleContent('Settings') },
]

const TabUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tab Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Organize content into separate views with tabs</p>
        </div>
      </div>

      <Card className=''>
        <Section title='Underline (Default)'>
          <Tab items={baseItems} variant='underline' color='indigo' />
        </Section>

        <Section title='Pill & Soft'>
          <Tab items={baseItems} variant='pill' color='primary' />
          <Tab items={baseItems} variant='soft' color='success' />
        </Section>

        <Section title='Solid & Outline'>
          <Tab items={baseItems} variant='solid' color='danger' />
          <Tab items={baseItems} variant='outline' color='secondary' />
        </Section>

        <Section title='Segmented (Group)'>
          <Tab items={baseItems} variant='segmented' color='indigo' />
        </Section>

        <Section title='Sizes'>
          <Tab items={baseItems} size='sm' variant='underline' color='teal' />
          <Tab items={baseItems} size='md' variant='underline' color='teal' />
          <Tab items={baseItems} size='lg' variant='underline' color='teal' />
        </Section>

        <Section title='Disabled & Counters'>
          <Tab
            items={[
              { label: 'Active', count: 12, content: sampleContent('Active') },
              { label: 'Disabled', disabled: true, count: 0, content: sampleContent('Disabled') },
              { label: 'Other', count: 7, content: sampleContent('Other') },
            ]}
            variant='pill'
            color='warning'
          />
        </Section>

        <Section title='Vertical Tabs'>
            <Tab
              items={baseItems}
              variant='pill'
              color='primary'
              vertical
              className='md:col-span-2'
            />
        </Section>

        <Section title='Fitted (Full-width)'>
          <Tab items={baseItems} fitted variant='underline' color='primary' />
        </Section>
      </Card>
    </div>
  )
}

export default TabUi;
