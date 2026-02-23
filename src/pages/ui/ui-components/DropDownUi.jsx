import React from 'react';
import DropDown from '../../../components/ui/DropDown';
import Card from '../../../components/ui/Card';
import { FiEdit2, FiTrash2, FiShare2, FiDownload, FiLink, FiCopy } from 'react-icons/fi';

const Section = ({ title, children }) => (
  <div className='space-y-3 mb-6 sm:mb-8'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='flex flex-wrap gap-4 sm:gap-6'>
      {children}
    </div>
  </div>
)

const sampleItems = [
  { id: 'edit', label: 'Edit', icon: <FiEdit2 /> },
  { id: 'share', label: 'Share', icon: <FiShare2 /> },
  { id: 'copyLink', label: 'Copy Link', icon: <FiLink /> },
  { id: 'duplicate', label: 'Duplicate', icon: <FiCopy /> },
  { id: 'download', label: 'Download', icon: <FiDownload /> },
  { id: 'delete', label: 'Delete', icon: <FiTrash2 />, danger: true },
]

const DropDownUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dropdown Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Toggleable contextual overlays for displaying lists</p>
        </div>
      </div>

      <Card className=''>
        <Section title='Variants (Soft, Solid, Outline, Ghost)'>
          <DropDown label='Soft / Primary' color='primary' variant='soft' items={sampleItems} />
          <DropDown label='Solid / Secondary' color='secondary' variant='solid' items={sampleItems} />
          <DropDown label='Outline / Success' color='success' variant='outline' items={sampleItems} />
          <DropDown label='Ghost / Indigo' color='indigo' variant='ghost' items={sampleItems} />
        </Section>

        {/* All colors for each variant */}
        <Section title='Soft Variant — All Colors'>
          <DropDown label='Primary' color='primary' variant='soft' items={sampleItems} />
          <DropDown label='Secondary' color='secondary' variant='soft' items={sampleItems} />
          <DropDown label='Success' color='success' variant='soft' items={sampleItems} />
          <DropDown label='Danger' color='danger' variant='soft' items={sampleItems} />
          <DropDown label='Warning' color='warning' variant='soft' items={sampleItems} />
          <DropDown label='Info' color='info' variant='soft' items={sampleItems} />
          <DropDown label='Purple' color='purple' variant='soft' items={sampleItems} />
          <DropDown label='Pink' color='pink' variant='soft' items={sampleItems} />
          <DropDown label='Teal' color='teal' variant='soft' items={sampleItems} />
          <DropDown label='Indigo' color='indigo' variant='soft' items={sampleItems} />
        </Section>

        <Section title='Solid Variant — All Colors'>
          <DropDown label='Primary' color='primary' variant='solid' items={sampleItems} />
          <DropDown label='Secondary' color='secondary' variant='solid' items={sampleItems} />
          <DropDown label='Success' color='success' variant='solid' items={sampleItems} />
          <DropDown label='Danger' color='danger' variant='solid' items={sampleItems} />
          <DropDown label='Warning' color='warning' variant='solid' items={sampleItems} />
          <DropDown label='Info' color='info' variant='solid' items={sampleItems} />
          <DropDown label='Purple' color='purple' variant='solid' items={sampleItems} />
          <DropDown label='Pink' color='pink' variant='solid' items={sampleItems} />
          <DropDown label='Teal' color='teal' variant='solid' items={sampleItems} />
          <DropDown label='Indigo' color='indigo' variant='solid' items={sampleItems} />
        </Section>

        <Section title='Outline Variant — All Colors'>
          <DropDown label='Primary' color='primary' variant='outline' items={sampleItems} />
          <DropDown label='Secondary' color='secondary' variant='outline' items={sampleItems} />
          <DropDown label='Success' color='success' variant='outline' items={sampleItems} />
          <DropDown label='Danger' color='danger' variant='outline' items={sampleItems} />
          <DropDown label='Warning' color='warning' variant='outline' items={sampleItems} />
          <DropDown label='Info' color='info' variant='outline' items={sampleItems} />
          <DropDown label='Purple' color='purple' variant='outline' items={sampleItems} />
          <DropDown label='Pink' color='pink' variant='outline' items={sampleItems} />
          <DropDown label='Teal' color='teal' variant='outline' items={sampleItems} />
          <DropDown label='Indigo' color='indigo' variant='outline' items={sampleItems} />
        </Section>

        <Section title='Ghost-like Variant — All Colors'>
          {/* Button has no ghost; we map to soft in trigger. Menu list still tints per color. */}
          <DropDown label='Primary' color='primary' variant='ghost' items={sampleItems} />
          <DropDown label='Secondary' color='secondary' variant='ghost' items={sampleItems} />
          <DropDown label='Success' color='success' variant='ghost' items={sampleItems} />
          <DropDown label='Danger' color='danger' variant='ghost' items={sampleItems} />
          <DropDown label='Warning' color='warning' variant='ghost' items={sampleItems} />
          <DropDown label='Info' color='info' variant='ghost' items={sampleItems} />
          <DropDown label='Purple' color='purple' variant='ghost' items={sampleItems} />
          <DropDown label='Pink' color='pink' variant='ghost' items={sampleItems} />
          <DropDown label='Teal' color='teal' variant='ghost' items={sampleItems} />
          <DropDown label='Indigo' color='indigo' variant='ghost' items={sampleItems} />
        </Section>

        <Section title='Sizes and Rounding'>
          <DropDown label='Small' size='sm' round='default' items={sampleItems} />
          <DropDown label='Medium' size='md' round='default' items={sampleItems} />
          <DropDown label='Large Pill' size='lg' round='pill' items={sampleItems} />
        </Section>

        <Section title='Placements'>
          <DropDown label='Bottom Start' placement='bottom-start' items={sampleItems} />
          <DropDown label='Bottom End' placement='bottom-end' items={sampleItems} />
          <DropDown label='Top Start' placement='top-start' items={sampleItems} />
          <DropDown label='Top End' placement='top-end' items={sampleItems} />
        </Section>

        <Section title='Transitions'>
          <DropDown label='Scale' transition='scale' items={sampleItems} />
          <DropDown label='Fade' transition='fade' items={sampleItems} />
          <DropDown label='Slide' transition='slide' items={sampleItems} />
        </Section>

        <Section title='Color Themes'>
          <DropDown label='Primary' color='primary' items={sampleItems} />
          <DropDown label='Success' color='success' items={sampleItems} />
          <DropDown label='Danger' color='danger' items={sampleItems} />
          <DropDown label='Indigo' color='indigo' items={sampleItems} />
        </Section>
      </Card>
    </div>
  )
}

export default DropDownUi;
