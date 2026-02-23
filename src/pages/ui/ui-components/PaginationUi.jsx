import React, { useState } from 'react';
import Pagination from '../../../components/ui/Pagination';
import Card from '../../../components/ui/Card';

const Section = ({ title, children }) => (
  <Card className='space-y-3'>
  <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='grid gap-5 sm:grid-cols-1'>
      {children}
    </div>
  </Card>
)

const PaginationUi = () => {
  const total = 196
  const pageSize = 10
  const [pBasic, setPBasic] = useState(1)
  const [pOutline, setPOutline] = useState(2)
  const [pPill, setPPill] = useState(3)
  const [pSoft, setPSoft] = useState(4)
  const [pSolid, setPSolid] = useState(5)
  const [pMinimal, setPMinimal] = useState(6)
  const [pBordered, setPBordered] = useState(7)
  const [pCompact, setPCompact] = useState(8)
  const [pIcons, setPIcons] = useState(9)
  const [pSegmented, setPSegmented] = useState(10)
  // Toolbar demo state
  const [toolPage, setToolPage] = useState(1)
  const [toolSize, setToolSize] = useState(10)
  const totalPages = Math.ceil(total / toolSize)
  const startIdx = (toolPage - 1) * toolSize + 1
  const endIdx = Math.min(total, toolPage * toolSize)

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pagination Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Navigate through pages of content</p>
        </div>
      </div>

      <div className='grid lg:grid-cols-2 gap-4 sm:gap-6'>
        <Section title='Basic'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pBasic}</span>
            <Pagination total={total} pageSize={pageSize} page={pBasic} onChange={setPBasic} variant='basic' color='primary' />
          </div>
        </Section>

        <Section title='Outline'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pOutline}</span>
            <Pagination total={total} pageSize={pageSize} page={pOutline} onChange={setPOutline} variant='outline' color='primary' />
          </div>
        </Section>

        <Section title='Pill'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pPill}</span>
            <Pagination total={total} pageSize={pageSize} page={pPill} onChange={setPPill} variant='pill' color='teal' />
          </div>
        </Section>

        <Section title='Soft'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pSoft}</span>
            <Pagination total={total} pageSize={pageSize} page={pSoft} onChange={setPSoft} variant='soft' color='secondary' />
          </div>
        </Section>

        <Section title='Solid'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pSolid}</span>
            <Pagination total={total} pageSize={pageSize} page={pSolid} onChange={setPSolid} variant='solid' color='success' />
          </div>
        </Section>

        <Section title='Minimal (Tab-like)'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pMinimal}</span>
            <Pagination total={total} pageSize={pageSize} page={pMinimal} onChange={setPMinimal} variant='minimal' color='purple' />
          </div>
        </Section>

        <Section title='Bordered'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pBordered}</span>
            <Pagination total={total} pageSize={pageSize} page={pBordered} onChange={setPBordered} variant='bordered' color='info' />
          </div>
        </Section>

        <Section title='Compact'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pCompact}</span>
            <Pagination total={total} pageSize={pageSize} page={pCompact} onChange={setPCompact} variant='compact' color='warning' size='sm' />
          </div>
        </Section>

        <Section title='Icons'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pIcons}</span>
            <Pagination total={total} pageSize={pageSize} page={pIcons} onChange={setPIcons} variant='icons' color='danger' showFirstLast />
          </div>
        </Section>

        <Section title='Segmented (grouped)'>
          <div className='flex items-center justify-between flex-wrap gap-4 w-70 overflow-x-auto md:w-auto'>
            <span className='text-sm text-gray-600 dark:text-gray-300'>Page {pSegmented}</span>
            <Pagination total={total} pageSize={pageSize} page={pSegmented} onChange={setPSegmented} variant='segmented' color='indigo' showFirstLast />
          </div>
        </Section>
      </div>
    </div>
  )
}

export default PaginationUi;
