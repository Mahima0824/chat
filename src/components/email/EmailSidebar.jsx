import React from 'react';
import Button from '../ui/Button';
import Badges from '../ui/Badges';
import { FiInbox, FiMail, FiPlus, FiSend, FiArchive, FiTrash2, FiStar, FiFilter } from 'react-icons/fi';
import Card from '../ui/Card';

const EmailSidebar = ({ setComposeOpen, sampleEmails }) => {
  const unread = Array.isArray(sampleEmails) ? sampleEmails.filter(e => e.unread).length : 0
  const starred = Array.isArray(sampleEmails) ? sampleEmails.filter(e => e.starred).length : 0

  return (
    <Card className="h-full flex flex-col">
      {/* Profile header */}
      <div className="flex items-center gap-3 mb-3 border-b border-gray-200 dark:border-gray-700 pb-3">
        <div className="h-9 w-9 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-semibold">M</div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">MiBold Mail</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">hello@mibold.app</div>
        </div>
      </div>

      {/* Compose */}
      <Button onClick={() => setComposeOpen(true)} leftIcon={<FiPlus className="h-5 w-5" />} block round="pill">Compose</Button>

      {/* Quick filters */}
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <Badges variant="soft" color="secondary" rounded="pill" size="sm" leftIcon={<FiFilter className="w-3.5 h-3.5" />}>All</Badges>
        <Badges variant="soft" color="warning" rounded="pill" size="sm">Unread {unread}</Badges>
        <Badges variant="soft" color="indigo" rounded="pill" size="sm" leftIcon={<FiStar className="w-3.5 h-3.5" />}>Starred {starred}</Badges>
      </div>

      {/* Folders */}
      <nav className="space-y-1 text-sm my-3">
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100" href="#">
          <FiInbox /> Inbox
          <span className="ml-auto text-[11px] px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">{sampleEmails.length}</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800" href="#">
          <FiMail /> Draft
          <span className="ml-auto text-[11px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">32</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800" href="#"><FiSend /> Sent</a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800" href="#"><FiArchive /> Archive</a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800" href="#"><FiTrash2 /> Trash</a>
      </nav>

      {/* Labels */}
      <div className="pt-2 border-t border-gray-200 dark:border-gray-800">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Labels</p>
        <ul className="space-y-1 text-sm">
          {[{ n: 'Updates', c: '#3b82f6', k: 'updates' }, { n: 'Friends', c: '#10b981', k: 'friends' }, { n: 'Family', c: '#06b6d4', k: 'family' }, { n: 'Social', c: '#8b5cf6', k: 'social' }, { n: 'Important', c: '#f59e0b', k: 'important' }, { n: 'Promotions', c: '#f43f5e', k: 'promotions' }].map(x => (
            <li key={x.k} className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-800/60">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: x.c }} />
              <span className="text-gray-700 dark:text-gray-300 flex-1">{x.n}</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">—</span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">{Math.floor(Math.random()*9)+1}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Storage card */}
      <Card className="rounded-xl border mt-auto border-gray-200 dark:border-gray-800 p-3 text-xs bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between mb-1">
          <span className="text-gray-500 dark:text-gray-400">Storage</span>
          <span className="text-gray-600 dark:text-gray-300">7.02 GB / 15 GB</span>
        </div>
        <div className="h-2 rounded bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div className="h-full bg-primary-600" style={{ width: '46%' }} />
        </div>
        <div className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">Tip: Clean trash to free up space.</div>
      </Card>
    </Card>
  )
}

export default EmailSidebar;
