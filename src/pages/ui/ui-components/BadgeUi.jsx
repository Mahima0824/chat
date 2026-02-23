import React from 'react';
import Badges from '../../../components/ui/Badges';
import Button from '../../../components/ui/Button';
import Avatar from '../../../components/ui/Avatar';
import img1 from '../../../assets/user/avatar-1.jpg';
import Card from '../../../components/ui/Card';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']

const BadgeUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Badge Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Small count and labeling components</p>
        </div>
      </div>

      <div className='grid md:grid-cols-2 gap-4 sm:gap-6'>
        {/* Default Badges */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Default Badges</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`b-${c}`} color={c}>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Rounded Pill */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Rounded Pill</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`bp-${c}`} color={c} rounded='pill'>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Outline */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Outline</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`bo-${c}`} variant='outline' color={c}>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Outline Rounded Pill */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Outline Rounded Pill</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`bor-${c}`} variant='outline' color={c} rounded='pill'>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Soft */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Soft</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`bs-${c}`} variant='soft' color={c}>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Soft Rounded Pill */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Soft Rounded Pill</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            {COLORS.map(c => (
              <Badges key={`bsr-${c}`} variant='soft' color={c} rounded='pill'>{c}</Badges>
            ))}
          </div>
        </Card>

        {/* Badges Size */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Size</h3>
          <div className='flex items-center gap-3 flex-wrap'>
            <Badges size='sm'>Small</Badges>
            <Badges size='md'>Medium</Badges>
            <Badges size='lg'>Large</Badges>
            <Badges size='lg' rounded='pill' variant='soft' color='primary'>Pill Large</Badges>
          </div>
        </Card>

        {/* Badges With Button */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges With Button</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            <Button variant='soft' color='primary' rightIcon={<span className='inline-block w-2 h-2 bg-primary rounded-full' />}>Notify <Badges className='ml-2' variant='solid' color='danger'>9</Badges></Button>
            <Button variant='outline' color='secondary'>Requests <Badges className='ml-2' variant='soft' color='info'>4</Badges></Button>
            <Button variant='solid' color='success'>Completed <Badges className='ml-2' rounded='pill' variant='solid' color='secondary'>24</Badges></Button>
          </div>
        </Card>

        {/* Badges Positioned */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Positioned</h3>
          <div className='flex items-center gap-8 flex-wrap'>
            <Badges.Positioned content={<Badges rounded='pill' variant='solid' color='danger'>9</Badges>}>
              <Button variant='solid' color='primary'>Inbox</Button>
            </Badges.Positioned>
            <Badges.Positioned position='top-left' content={<Badges variant='soft' color='warning'>New</Badges>}>
              <Button variant='outline' color='secondary'>Projects</Button>
            </Badges.Positioned>
            <Badges.Positioned position='bottom-right' content={<Badges variant='soft' color='success'>Pro</Badges>}>
              <Button variant='gradient' color='primary'>Upgrade</Button>
            </Badges.Positioned>
          </div>
        </Card>

        {/* Badges Dot Positioned */}
        <Card className="space-y-3">
          <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badges Dot Positioned</h3>
          <div className='flex items-center gap-8 flex-wrap'>
            <Badges.Positioned content={<Badges dot color='success' rounded='pill' />}>
              <Avatar src={img1} />
            </Badges.Positioned>
            <Badges.Positioned content={<Badges dot color='danger' rounded='pill' />} position='bottom-right'>
              <Avatar type='icon' />
            </Badges.Positioned>
            <Badges.Positioned content={<Badges dot color='warning' rounded='pill' />} position='top-left'>
              <Avatar type='letter' name='Mahima' />
            </Badges.Positioned>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default BadgeUi;
