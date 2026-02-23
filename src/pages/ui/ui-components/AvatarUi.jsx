import React from 'react';
import Avatar from '../../../components/ui/Avatar';
import img1 from '../../../assets/user/avatar-1.jpg';
import img2 from '../../../assets/user/avatar-2.jpg';
import img3 from '../../../assets/user/avatar-3.jpg';
import img4 from '../../../assets/user/avatar-4.jpg';
import img5 from '../../../assets/user/avatar-5.jpg';
import img6 from '../../../assets/user/avatar-6.jpg';
import { FiUser } from 'react-icons/fi';
import Card from '../../../components/ui/Card';

const COLORS = ['primary', 'emerald', 'rose', 'amber', 'cyan', 'slate', 'purple', 'pink', 'teal', 'indigo']
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl']

const AvatarUi = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Avatar Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">User profile images with various sizes and styles</p>
        </div>
      </div>

      <div className='grid md:grid-cols-2 gap-4 sm:gap-6'>
        {/* Default Avatar (Image) */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Default Avatar</h3>
          <div className='flex flex-wrap items-center gap-4'>
            <Avatar src={img1} alt='User 1' />
            <Avatar src={img2} alt='User 2' />
            <Avatar src={img3} alt='User 3' />
            <Avatar src={img4} alt='User 4' />
            <Avatar src={img5} alt='User 5' />
            <Avatar src={img6} alt='User 6' />
          </div>
        </Card>

        {/* Avatar Rounded */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Rounded</h3>
          <div className='flex flex-wrap items-center gap-4'>
            {SIZES.map((s, i) => (
              <Avatar key={s} src={[img1, img2, img3, img4, img5, img6][i % 6]} size={s} rounded={s} />
            ))}
          </div>
        </Card>

        {/* Avatar Border */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Border</h3>
          <div className='flex flex-wrap items-center gap-4'>
            {COLORS.map((c, i) => (
              <Avatar key={i} src={[img1, img2, img3, img4, img5, img6][i % 6]} bordered color={c} />
            ))}
          </div>
        </Card>

        {/* Avatar Sizes (Image) */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Sizes</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {SIZES.map((s, i) => (
              <Avatar key={s} src={[img1, img2, img3][i % 3]} size={s} />
            ))}
          </div>
        </Card>

        {/* Avatar Default Icon (only icon) */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Default Icon</h3>
          <div className='flex items-center gap-4'>
            <Avatar type='icon' />
            <Avatar type='icon' size='lg' />
            <Avatar type='icon' size='xl' />
          </div>
        </Card>

        {/* Avatar Outline Icon */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Outline Icon</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {COLORS.slice(0, 6).map((c) => (
              <Avatar key={`oi-${c}`} type='icon' variant='outline' color={c} icon={<FiUser />} />
            ))}
          </div>
        </Card>

        {/* Avatar Soft Icon */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Soft Icon</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {COLORS.map((c) => (
              <Avatar key={`si-${c}`} type='icon' variant='soft' color={c} icon={<FiUser />} />
            ))}
          </div>
        </Card>

        {/* Avatar Icon Size */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Icon Size</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {SIZES.map((s) => (
              <Avatar key={`is-${s}`} type='icon' size={s} icon={<FiUser />} />
            ))}
          </div>
        </Card>

        {/* Avatar Letter */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Letter</h3>
          <div className='flex items-center gap-4'>
            <Avatar type='letter' name='Mahima' />
            <Avatar type='letter' name='Rohit' />
            <Avatar type='letter' name='Neha' />
          </div>
        </Card>

        {/* Avatar Outline Letter */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Outline Letter</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {COLORS.slice(0, 6).map((c) => (
              <Avatar key={`ol-${c}`} type='letter' letter={c[0].toUpperCase()} variant='outline' color={c} />
            ))}
          </div>
        </Card>

        {/* Avatar Soft Letter */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Soft Letter</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {COLORS.map((c) => (
              <Avatar key={`sl-${c}`} type='letter' letter={c[0].toUpperCase()} variant='soft' color={c} />
            ))}
          </div>
        </Card>

        {/* Avatar Letter Size */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Letter Size</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {SIZES.map((s) => (
              <Avatar key={`ls-${s}`} type='letter' name='Letter' size={s} />
            ))}
          </div>
        </Card>

        {/* Avatar Group */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Avatar Group</h3>
          <div className='flex items-center gap-6 flex-wrap'>
            <Avatar.Group max={4}>
              <Avatar src={img1} />
              <Avatar src={img2} />
              <Avatar src={img3} />
              <Avatar type='icon' variant='soft' color='primary' icon={<FiUser />} />
              <Avatar type='letter' name='Amit' variant='outline' color='rose' />
              <Avatar type='letter' name='Kiran' variant='soft' color='emerald' />
            </Avatar.Group>
            <Avatar.Group max={6} size='lg'>
              <Avatar src={img2} />
              <Avatar src={img3} />
              <Avatar src={img1} />
              <Avatar type='icon' color='indigo' />
              <Avatar type='letter' name='Pooja' />
              <Avatar type='letter' name='Zara' variant='outline' color='purple' />
              <Avatar type='letter' name='Vikram' variant='soft' color='amber' />
            </Avatar.Group>
          </div>
        </Card>

        {/* Status Avatars */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Status Avatars</h3>
          <div className='flex items-center gap-6 flex-wrap'>
            <Avatar src={img1} status='online' />
            <Avatar src={img2} status='idle' />
            <Avatar src={img3} status='busy' />
            <Avatar type='icon' icon={<FiUser />} status='offline' />
            <Avatar type='letter' name='Karan' status='online' />
          </div>
        </Card>

        {/* Solid Rings */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Solid Rings</h3>
          <div className='flex items-center gap-4 flex-wrap'>
            {COLORS.slice(0, 6).map((c, i) => (
              <Avatar key={`rs-${c}`} src={[img1, img2, img3][i % 3]} ring='solid' color={c} />
            ))}
          </div>
        </Card>

        {/* Elevated Avatars */}
        <Card>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Elevated Avatars</h3>
          <div className='flex items-center gap-4'>
            <Avatar src={img1} elevated />
            <Avatar type='icon' elevated />
            <Avatar type='letter' name='Dev' elevated />
          </div>
        </Card>

        {/* Mixed Showcase */}
        <Card className='md:col-span-2'>
          <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Mixed Showcase</h3>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6'>
            <div className='flex items-center gap-3'>
              <Avatar src={img1} size='lg' bordered color='primary' />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Mahima</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>Designer</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Avatar type='icon' size='lg' variant='soft' color='emerald' ring='solid' status='online' />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Rohit</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>Developer</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Avatar type='letter' size='lg' name='Neha' variant='outline' color='rose' ring='gradient' />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Neha</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>PM</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Avatar src={img2} size='lg' rounded='md' status='busy' />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Arjun</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>QA</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Avatar type='icon' size='lg' color='indigo' ring='gradient' elevated />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Tejas</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>Support</div>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <Avatar type='letter' size='lg' name='Zara' bordered color='purple' status='idle' />
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Zara</div>
                <div className='text-xs text-gray-600 dark:text-gray-400'>HR</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default AvatarUi;
