import React from 'react';
import Accordion from '../../../components/ui/Accordion';
import Badges from '../../../components/ui/Badges';
import { FiUser, FiBell, FiSettings, FiImage, FiShield, FiMail } from 'react-icons/fi';
import img1 from '../../../assets/card-img/img-1.png';
import img2 from '../../../assets/card-img/img-2.png';
import img3 from '../../../assets/card-img/img-3.png';
import Card from '../../../components/ui/Card';

const badge = (text, color) => (
  <Badges size='sm' color={color} variant='soft' rounded='pill'>{text}</Badges>
)

const AccordionUi = () => {
  const COLORS = ['primary', 'indigo', 'emerald', 'rose', 'amber', 'cyan', 'slate', 'purple', 'pink', 'teal']

  const defaultItems = [
    { id: 1, title: 'What is Accordion?', content: 'An accordion is a vertically stacked list of headers that reveal or hide content.' },
    { id: 2, title: 'Why use it?', content: 'Great for organizing large amounts of content and improving UX.' },
    { id: 3, title: 'Accessibility', content: 'We use buttons and aria-expanded for better accessibility.' },
  ]

  const iconItems = [
    { id: 'a', title: 'Profile', content: 'Update your personal details and avatar.', icon: <FiUser /> },
    { id: 'b', title: 'Notifications', content: 'Manage email and push notifications.', icon: <FiBell /> },
    { id: 'c', title: 'Security', content: 'Set up 2FA and change your password.', icon: <FiShield /> },
  ]

  const badgeItems = [
    { id: 'i', title: 'Inbox', content: 'You have unread messages waiting.', icon: <FiMail />, badge: badge('5 new', 'indigo') },
    { id: 'u', title: 'Updates', content: 'Two components have updates available.', icon: <FiSettings />, badge: badge('2', 'amber') },
    { id: 'r', title: 'Reports', content: 'Download your latest monthly reports.', badge: badge('New', 'emerald') },
  ]

  const mediaItems = [
    { id: 'm1', title: 'Gallery item 1', content: 'Crisp mountain view at sunrise.', media: <img src={img1} alt='' className='w-full h-40 object-cover' />, icon: <FiImage /> },
    { id: 'm2', title: 'Gallery item 2', content: 'A peaceful lake at dusk.', media: <img src={img2} alt='' className='w-full h-40 object-cover' />, icon: <FiImage /> },
    { id: 'm3', title: 'Gallery item 3', content: 'City skyline with evening lights.', media: <img src={img3} alt='' className='w-full h-40 object-cover' />, icon: <FiImage /> },
  ]

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Accordion Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Collapsible content panels for organizing information</p>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
        {/* Default Accordion */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Default Accordion</h3>
          <Accordion items={defaultItems} defaultOpenIds={[1]} rounded='lg' variant='default' />
        </Card>
        {/* Accordion with Icons - FIXED: allowMultiple={true} or removed */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Accordion with Icons</h3>
          <Accordion items={iconItems} defaultOpenIds={['a']} rounded='lg' variant='default' />
        </Card>
        {/* Accordion with Badges */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Accordion with Badges</h3>
          <Accordion items={badgeItems} rounded='lg' variant='bordered' />
        </Card>

        {/* Accordion with Images/Media */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Accordion with Images / Media</h3>
          <Accordion items={mediaItems} rounded='xl' variant='shadow' />
        </Card>

        {/* Flush Accordion (no borders/dividers) */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Flush Accordion</h3>
          <Accordion items={defaultItems} rounded='md' variant='flush' />
        </Card>

        {/* Ghost Accordion (hover emphasis) */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Ghost Accordion</h3>
          <Accordion items={defaultItems} rounded='lg' variant='ghost' />
        </Card>

        {/* Soft Color Accordion (multiple colors) */}
        <Card className='lg:col-span-2'>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Soft Color Accordions (All Colors)</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {COLORS.map(c => (
              <Accordion
                key={`soft-${c}`}
                items={[
                  { id: `${c}-1`, title: `${c} palette`, content: 'Soft header color with subtle border.' },
                  { id: `${c}-2`, title: 'Usage', content: 'Good for colored sections without heavy emphasis.' },
                ]}
                rounded='lg'
                variant='soft-color'
                color={c}
              />
            ))}
          </div>
        </Card>

        {/* Left Accent Accordion (colored left border) */}
        <Card className='lg:col-span-2' >
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Left Accent Accordions</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {COLORS.slice(0, 6).map(c => (
              <Accordion
                key={`accent-${c}`}
                items={[
                  { id: `${c}-a`, title: 'Accent header', content: 'Left border accent for category emphasis.' },
                  { id: `${c}-b`, title: 'Great for lists', content: 'Works nicely for grouped settings.' },
                ]}
                rounded='md'
                variant='left-accent'
                color={c}
              />
            ))}
          </div>
        </Card>

        {/* Gradient Header Accordions */}
        <Card className='lg:col-span-2'>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Gradient Header Accordions</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {COLORS.slice(0, 6).map(c => (
              <Accordion
                key={`grad-${c}`}
                items={[
                  { id: `${c}-g1`, title: 'Gradient header', content: 'Vibrant gradient header with white text.' },
                  { id: `${c}-g2`, title: 'Dark-mode friendly', content: 'Gradients pop on dark backgrounds too.' },
                ]}
                rounded='xl'
                variant='gradient'
                color={c}
              />
            ))}
          </div>
        </Card>

        {/* Single Open Example - This one should keep allowMultiple={false} */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Single Open Accordion (Radio-style)</h3>
          <Accordion items={iconItems} defaultOpenIds={['a']} rounded='lg' variant='bordered' allowMultiple={false} color='indigo'/>
        </Card>

        {/* Disabled items + Single-open example */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Disabled Items & Single Open</h3>
          <Accordion rounded='lg' variant='bordered' allowMultiple={false} color='slate'
            items={[
              { id: 'd1', title: 'Enabled Item', content: 'This one can be toggled normally.' },
              { id: 'd2', title: 'Disabled Item', content: 'This content is disabled.', disabled: true },
              { id: 'd3', title: 'Another Enabled', content: 'Only one stays open at a time in this section.' },
            ]}
          />
        </Card>

        {/* Density Showcase */}
        <Card className='lg:col-span-2'>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Density (Spacing)</h3>
          <div className='grid md:grid-cols-3 gap-6'>
            <div>
              <h4 className='mb-2 text-sm font-medium text-gray-600 dark:text-gray-300'>Compact</h4>
              <Accordion items={defaultItems} rounded='md' variant='default' density='sm' />
            </div>
            <div>
              <h4 className='mb-2 text-sm font-medium text-gray-600 dark:text-gray-300'>Comfortable</h4>
              <Accordion items={defaultItems} rounded='md' variant='default' density='md' />
            </div>
            <div>
              <h4 className='mb-2 text-sm font-medium text-gray-600 dark:text-gray-300'>Spacious</h4>
              <Accordion items={defaultItems} rounded='md' variant='default' density='lg' />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default AccordionUi;