import React from 'react';
import Card from '../../../components/ui/Card';
import img1 from '../../../assets/card-img/img-1.png';
import Button from '../../../components/ui/Button';
import img2 from '../../../assets/card-img/img-2.png';
import img3 from '../../../assets/card-img/img-3.png';
import { FiMessageSquare, FiUsers, FiFolder, FiStar, FiArrowRight, FiCheck, FiX, FiMail, FiPhone, FiClock } from 'react-icons/fi';
import { useCustomizer } from '../../../context/CustomizerContext';
import user1 from '../../../assets/user/avatar-1.jpg';
import user2 from '../../../assets/user/avatar-2.jpg';
import user3 from '../../../assets/user/avatar-3.jpg';

const CardUi = () => {
  const { getRoundedClass } = useCustomizer()
  const contentRounded = getRoundedClass('content', true) || ''
  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Card Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Flexible content containers with multiple variants</p>
        </div>
      </div>

      {/* Basic Image + Content Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
        <Card padding={false} className='overflow-hidden'>
          <div className='aspect-[5/3]'>
            <img src={img1} alt="" className='object-cover w-full h-full' />
          </div>
          <div className='p-5'>
            <h2 className='text-xl font-semibold text-gray-800 dark:text-white'>Card Title</h2>
            <p className='text-gray-600 my-3 dark:text-gray-400'>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            <Button color='primary'>Go to Page</Button>
          </div>
        </Card>
        <Card padding={false} className='overflow-hidden'>
          <div className='p-5'>
            <h2 className='text-xl font-semibold text-gray-800 dark:text-white'>Card Title</h2>
            <p className='text-gray-600 my-3 dark:text-gray-400'>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            <Button color='primary'>Go to Page</Button>
          </div>
          <div className='aspect-[5/3]'>
            <img src={img2} alt="" className='object-cover w-full h-full' />
          </div>
        </Card>
        <Card padding={false}>
          <div className='p-3'>
            <h2 className='text-xl font-semibold text-gray-800 dark:text-white'>Card Title</h2>

          </div>
          <div className='aspect-[5/3]'>
            <img src={img3} alt="" className='object-cover w-full h-full' />
          </div>
          <div className='p-3'>
            <p className='text-gray-600 mt-2 mb-2 dark:text-gray-400'>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            <Button color='primary'>Go to Page</Button>
          </div>
        </Card>
      </div>

      {/* Quote Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Quote Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {[['bg-primary-500/10 dark:bg-primary-500/10', 'text-primary-700 dark:text-primary-200', 'border-primary-500/50 dark:border-primary-500/30'],
          ['bg-emerald-50 dark:bg-emerald-500/10', 'text-emerald-700 dark:text-emerald-200', 'border-emerald-200 dark:border-emerald-500/30'],
          ['bg-rose-50 dark:bg-rose-500/10', 'text-rose-700 dark:text-rose-200', 'border-rose-200 dark:border-rose-500/30']
          ].map((cls, idx) => (
            <Card key={idx} className={`border ${cls[2]} ${cls[0]} `}>
              <FiMessageSquare className={`text-2xl mb-3 ${cls[1]}`} />
              <p className='text-gray-700 dark:text-gray-300 italic'>“Design is not just what it looks like and feels like. Design is how it works.”</p>
              <div className='mt-3 text-sm text-gray-600 dark:text-gray-400'>— Steve Jobs</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Color Cards (solid backgrounds) */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Color Cards</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6'>
          {[
            'from-primary-500 via-primary-500 to-primary-700',
            'from-emerald-500 via-emerald-500 to-emerald-700',
            'from-rose-500 via-rose-500 to-rose-700',
            'from-amber-400 via-amber-500 to-amber-700',
            'from-cyan-500 via-cyan-500 to-cyan-700',
          ].map((grad, i) => (
            <Card key={i} className={` bg-gradient-to-br ${grad}`}>
              <div className='text-sm opacity-90 text-white dark:text-white'>Category</div>
              <div className='text-xl font-semibold mt-1 text-white dark:text-white'>Gradient Card</div>
              <div className='mt-3 text-white/90 text-sm dark:text-white'>Beautiful gradient surfaces for emphasis.</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Card Border & Header Colors */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Card Border & Header Colors</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {/* Top Border Accent */}
          {[['border-t-4 border-primary-500'], ['border-t-4 border-emerald-500'], ['border-t-4 border-rose-500']].map((b, i) => (
            <Card key={`tb-${i}`} className={` ${b[0]} border-primary-500`}>
              <div className=''>
                <div className='text-sm text-gray-500 dark:text-gray-400'>Top Border</div>
                <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Accent Header</div>
                <p className='text-gray-600 mt-2 dark:text-gray-400'>Use a colored top border to signify category.</p>
              </div>
            </Card>
          ))}

          {/* Colored Header Bar */}
          {[['bg-primary-600'], ['bg-emerald-600'], ['bg-rose-600']].map((h, i) => (
            <Card key={`hb-${i}`} padding='false' className='  overflow-hidden'>
              <div className={`h-10 ${h[0]}`}></div>
              <div className='p-5'>
                <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Colored Header</div>
                <p className='text-gray-600 mt-2 dark:text-gray-400'>A small header strip brings strong visual hierarchy.</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Card Groups */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Card Groups</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          <Card>
            <div className='flex items-center gap-3'>
              <div className='h-10 w-10 rounded-full bg-primary-500/15 text-primary-600 dark:text-primary-300 flex items-center justify-center'><FiUsers /></div>
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Users</div>
                <div className='text-sm text-gray-500 dark:text-gray-400'>1,240 new</div>
              </div>
              <div className='pl-4 text-3xl font-bold text-gray-800 dark:text-white ml-auto'>12,438</div>
            </div>
          </Card>
          <Card>
            <div className='flex items-center gap-3'>
              <div className='h-10 w-10 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center'><FiFolder /></div>
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Projects</div>
                <div className='text-sm text-gray-500 dark:text-gray-400'>Active</div>
              </div>
              <div className='pl-4 text-3xl font-bold text-gray-800 dark:text-white ml-auto'>86</div>
            </div>
          </Card>
          <Card>
            <div className='flex items-center gap-3'>
              <div className='h-10 w-10 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center'><FiStar /></div>
              <div>
                <div className='font-semibold text-gray-800 dark:text-gray-100'>Reviews</div>
                <div className='text-sm text-gray-500 dark:text-gray-400'>This week</div>
              </div>
              <div className='pl-4 text-3xl font-bold text-gray-800 dark:text-white ml-auto'>4.8</div>
            </div>
          </Card>
        </div>
      </div>

      {/* Icon Header Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Icon Header Cards</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6'>
          {[
            ['bg-primary-500/15 text-primary-600 dark:text-primary-300', 'Users', 'Manage team members'],
            ['bg-emerald-500/15 text-emerald-600 dark:text-emerald-300', 'Success', 'Completed tasks'],
            ['bg-amber-500/15 text-amber-600 dark:text-amber-300', 'Warnings', 'Pending reviews'],
            ['bg-rose-500/15 text-rose-600 dark:text-rose-300', 'Alerts', 'Security checks'],
          ].map((c, i) => (
            <Card key={i} className='p-5'>
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${c[0]}`}>
                <FiStar className={`${c[1].includes('Users') ? 'rotate-0' : 'rotate-12'}`} />
              </div>
              <div className='mt-4 text-lg font-semibold text-gray-800 dark:text-gray-100'>{c[1]}</div>
              <div className='text-sm text-gray-600 dark:text-gray-400'>{c[2]}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Horizontal Media Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Horizontal Media Cards</h3>
        <div className='grid grid-cols-1 gap-4 sm:gap-6'>
          <Card padding='false' className='w-full overflow-hidden md:flex md:flex-row'>
            <img src={img1} alt='' className='w-full md:w-1/3 h-80 md:h-auto object-cover' />
            <div className='p-5 flex-1'>
              <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Beautiful Landscape</div>
              <p className='text-gray-600 dark:text-gray-400 mt-1'>Crisp horizontal card suited for article previews and media items.</p>
              <ul className='divide-y dark:divide-gray-700 divide-gray-200'>
                {['Ravi', 'Neha', 'Karan', 'Meera'].map((n, i) => (
                  <li key={i} className='p-4 flex items-center gap-3'>
                    <span className='h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs text-gray-700 dark:text-gray-200'>{n[0]}</span>
                    <div className='flex-1 text-gray-800 dark:text-gray-100'>{n}</div>
                    <Button size='sm' variant='outline'>View</Button>
                  </li>
                ))}
              </ul>
              <div className='mt-3'>
                <Button variant='outline' rightIcon={<FiArrowRight />}>Read more</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Profile Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Profile Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {[
            [user1, 'Aarav Patel', 'Product Designer'],
            [user2, 'Isha Gupta', 'Frontend Engineer'],
            [user3, 'Vikram Rao', 'Project Manager'],
          ].map((p, i) => (
            <Card key={i} className=' p-5 text-center'>
              <img src={p[0]} alt='' className='h-20 w-20 rounded-full mx-auto object-cover' />
              <div className='mt-3 text-lg font-semibold text-gray-800 dark:text-gray-100'>{p[1]}</div>
              <div className='text-sm text-gray-600 dark:text-gray-400'>{p[2]}</div>
              <div className='mt-4 flex items-center justify-center gap-2'>
                <Button size='sm' variant='soft' leftIcon={<FiMail />}>Email</Button>
                <Button size='sm' variant='outline' leftIcon={<FiPhone />}>Call</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Pricing Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {[
            ['Starter', 'Free', 'For personal use', 'border-t-4 border-gray-300'],
            ['Pro', '$12/mo', 'For growing teams', 'border-t-4 border-indigo-500'],
            ['Enterprise', 'Custom', 'For large orgs', 'border-t-4 border-emerald-500'],
          ].map((t, i) => (
            <Card key={i} className={` ${t[3]}`}>
              <div className=''>
                <div className='text-sm text-gray-500 dark:text-gray-400'>{t[0]}</div>
                <div className='text-3xl font-bold mt-1 text-gray-800 dark:text-white'>{t[1]}</div>
                <div className='text-sm text-gray-600 dark:text-gray-400 mt-1'>{t[2]}</div>
                <div className='mt-4'>
                  <div className='flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300'><FiCheck className='text-emerald-500' /> Unlimited projects</div>
                  <div className='flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300'><FiCheck className='text-emerald-500' /> Team collaboration</div>
                  <div className='flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300'><FiX className='text-rose-500' /> Dedicated support</div>
                </div>
                <div className='mt-5'>
                  <Button block color={i === 1 ? 'primary' : 'secondary'} variant={i === 1 ? 'gradient' : 'outline'}>Choose Plan</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* List Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>List Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
          <Card>
            <div className='flex items-center justify-between'>
              <div className='font-semibold text-gray-800 dark:text-gray-100'>Team</div>
              <span className='text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full'>4</span>
            </div>
            <ul className='divide-y dark:divide-gray-700 divide-gray-200'>
              {['Ravi', 'Neha', 'Karan', 'Meera'].map((n, i) => (
                <li key={i} className='p-4 flex items-center gap-3'>
                  <span className='h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs text-gray-700 dark:text-gray-200'>{n[0]}</span>
                  <div className='flex-1 text-gray-800 dark:text-gray-100'>{n}</div>
                  <Button size='sm' variant='outline'>View</Button>
                </li>
              ))}
            </ul>
          </Card>

          {/* Tasks card */}
          <Card >
            <div className=' border-b dark:border-gray-700 border-gray-200 flex items-center justify-between'>
              <div className='font-semibold text-gray-800 dark:text-gray-100'>Tasks</div>
              <span className='text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full'>3</span>
            </div>
            <ul className='divide-y dark:divide-gray-700 divide-gray-200'>
              {[
                ['Design review at 3PM', 'Today', 'emerald'],
                ['Update docs', 'Tomorrow', 'indigo'],
                ['Team retro', 'Fri', 'amber'],
              ].map((t, i) => (
                <li key={i} className='p-4 flex items-center gap-3'>
                  <span className={`h-2.5 w-2.5 rounded-full bg-${t[2]}-500`}></span>
                  <div className='flex-1'>
                    <div className='text-gray-800 dark:text-gray-100 text-sm'>{t[0]}</div>
                    <div className='text-xs text-gray-500 dark:text-gray-400'>{t[1]}</div>
                  </div>
                  <Button size='sm' variant='soft'>Open</Button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      {/* Gradient Outline Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Gradient Outline Cards</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6'>
          {[
            'from-primary-500 via-primary-500 to-primary-700',
            'from-emerald-500 via-emerald-500 to-emerald-700',
            'from-rose-500 via-rose-500 to-rose-700',
          ].map((grad, i) => (
            <Card key={i} className={` p-[1px] bg-gradient-to-br ${grad} `}>
              <div className={`${contentRounded} h-full w-full bg-white dark:bg-gray-800/60 p-5`}>
                <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Gradient Border</div>
                <p className='text-gray-600 dark:text-gray-400 mt-1'>Use a 1px gradient wrapper to simulate gradient borders.</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Glass Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Glass Cards</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6'>
          <Card className=' bg-white/40 dark:bg-white/10 backdrop-blur p-5 '>
            <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Frosted Glass</div>
            <p className='text-gray-700 dark:text-gray-300 mt-1'>Use translucency + blur for a glassy look.</p>
          </Card>
          <Card className=' bg-gradient-to-br from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 backdrop-blur p-5'>
            <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Gradient Glass</div>
            <p className='text-gray-700 dark:text-gray-300 mt-1'>Blend translucency with gradients for depth.</p>
          </Card>
        </div>
      </div>

      {/* Overlay Image Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Overlay Image Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {[img1, img2, img3].map((im, i) => (
            <Card key={i} padding='false' className='relative  overflow-hidden'>
              <img src={im} alt='' className='w-full h-44 object-cover' />
              <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
              <div className='absolute bottom-3 left-3 right-3 text-white'>
                <div className='text-sm opacity-90 flex items-center gap-2'><FiClock /> 5 min read</div>
                <div className='text-lg font-semibold'>Exploring UI Patterns</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Badge Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Badge Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {[
            ['New', 'bg-emerald-600'],
            ['Sale', 'bg-rose-600'],
            ['Featured', 'bg-indigo-600'],
          ].map((b, i) => (
            <Card key={i} padding='p-5' className=' relative'>
              <span className={`absolute top-3 ltr:right-3 rtl:left-3 text-xs text-white px-2 py-0.5 rounded-full ${b[1]}`}>{b[0]}</span>
              <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Card with Badge</div>
              <p className='text-gray-600 dark:text-gray-400 mt-1'>Use badges to highlight state.</p>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Cards */}
      <div className='space-y-3'>
        <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>CTA Cards</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
          <Card padding='p-5' >
            <div className='text-lg font-semibold text-gray-800 dark:text-gray-100'>Get Started Today</div>
            <p className='text-gray-600 dark:text-gray-400 mt-1'>Kickstart your next project with our UI kit.</p>
            <div className='mt-4 flex gap-2'>
              <Button leftIcon={<FiArrowRight />}>Start</Button>
              <Button variant='outline'>Learn More</Button>
            </div>
          </Card>
          <Card padding='p-5' className='text-white  bg-gradient-to-br from-primary-500 via-primary-600 to-primary-600'>
            <div className='text-lg font-semibold'>Upgrade to Pro</div>
            <p className='text-white/90 mt-1'>Unlock premium components and templates.</p>
            <div className='mt-4'>
              <Button color='primary' variant='gradient' rightIcon={<FiArrowRight />}>Upgrade</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>

  )
}

export default CardUi;
