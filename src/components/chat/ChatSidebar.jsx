import React, { useEffect, useRef, useState } from 'react';
import { FiSearch, FiPhone, FiVideo } from 'react-icons/fi';
import { BsCheck2All } from 'react-icons/bs';
import Input from '../ui/Input';
import Avatar from '../ui/Avatar';
import Tab from '../ui/Tab';
import DropDown from '../ui/DropDown';
import SimpleBar from 'simplebar-react';

const ChatSidebar = ({ items = [], activeId, onSelect, onCompose, profile, tabsEnabled = true, chatsItems, groupsItems, callsItems }) => {
  const renderList = (list = []) => {
    const containerRef = useRef(null)
    const itemRefs = useRef([])
    const [indicator, setIndicator] = useState({ top: 0, height: 0, visible: false })

    const activeIndex = list.findIndex(c => c.id === activeId)

    const update = () => {
      const el = itemRefs.current[activeIndex]
      const wrap = containerRef.current
      if (!el || !wrap) { setIndicator(s => ({ ...s, visible: false })); return }
      const top = el.offsetTop
      const height = el.offsetHeight
      setIndicator({ top, height, visible: true })
    }

    useEffect(() => { requestAnimationFrame(update) }, [activeIndex, list.length])
    useEffect(() => {
      const onResize = () => update()
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }, [])

    return (
      <SimpleBar style={{ maxHeight: 'calc(100vh - 390px)' }}>
        <div ref={containerRef} className="flex-1 overflow-auto relative">
          {indicator.visible && (
            <div className="absolute left-0 right-0 rounded-xl bg-primary-500/20 dark:bg-primary-500/20 pointer-events-none transition-all duration-200"
              style={{ top: indicator.top, height: indicator.height }}
            />
          )}
          {list.map((c, idx) => {
            const active = c.id === activeId
            return (
              <React.Fragment key={c.id}>
                <button ref={el => (itemRefs.current[idx] = el)} onClick={() => onSelect && onSelect(c)} aria-selected={active}
                  className={`group relative w-full text-left p-3 flex items-center gap-3 rounded-xl transition-all duration-200 hover:bg-white/50 dark:hover:bg-gray-800/30`}
                >
                  <span className={`absolute inset-y-2 left-1 w-1 rounded-full transition ${active ? 'bg-primary-500' : 'bg-transparent group-hover:bg-primary-500/70'}`} />
                  <Avatar src={c.avatar} name={c.name} size="md" rounded="full" variant="soft" color="primary" bordered={false} status={c.status} />
                  <div className="min-w-0 relative flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate font-medium text-gray-800 dark:text-gray-100 flex items-center gap-1.5">
                        {typeof c.members === 'number' && (
                          <span className="px-1.5 py-0.5 rounded-full bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 text-[10px] border border-primary-500/20 dark:border-primary-800 shrink-0">Group</span>
                        )}
                        <span className="truncate">{c.name}</span>
                      </div>
                      <span className={`shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] border ${c.unread ? 'bg-primary-500/10 text-primary-700 border-primary-500/20 dark:bg-primary-900/20 dark:text-primary-300 dark:border-primary-800' : 'text-gray-500 border-gray-200 dark:text-gray-400 dark:border-gray-700'}`}>{c.time}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 truncate">
                      {(() => {
                        // Calls view
                        if (c.callType) {
                          const CallIcon = c.callType === 'video' ? FiVideo : FiPhone
                          const miss = c.outcome === 'missed'
                          const incoming = c.outcome === 'incoming'
                          const color = miss ? 'text-rose-600' : incoming ? 'text-emerald-600' : 'text-gray-600'
                          return (
                            <span className={`inline-flex items-center gap-1 ${color}`}>
                              <CallIcon className="shrink-0" />
                              <span className="truncate">{miss ? 'Missed call' : incoming ? 'Incoming call' : 'Call'}</span>
                              {c.duration && <span className="text-[10px] opacity-70">• {c.duration}</span>}
                            </span>
                          )
                        }
                        // Groups view
                        if (typeof c.members === 'number') {
                          return (
                            <>
                              <span className="px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-[10px]">{c.members} members</span>
                              {c.last && <span className="truncate">{c.last}</span>}
                            </>
                          )
                        }
                        // Default chats
                        if (c.typing) {
                          return <span className="text-primary-600 dark:text-primary-400">typing •••</span>
                        }
                        return (
                          <>
                            {c.seen && <BsCheck2All className="text-primary-500 shrink-0" />}
                            {c.last && <span className="truncate">{c.last}</span>}
                          </>
                        )
                      })()}
                    </div>
                  </div>
                  {c.unread ? (
                    <span className="ml-auto absolute right-3 bottom-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-primary-600 text-white text-[10px] shadow ring-2 ring-primary-600/20">{c.unread}</span>
                  ) : null}
                </button>
              </React.Fragment>
            )
          })}
          {!list.length && (
            <div className="px-3 py-6 text-center text-sm text-gray-500 dark:text-gray-400">No conversations</div>
          )}
        </div>
      </SimpleBar>
    )
  }
  return (
    <div className="h-full flex flex-col">
      {/* Header / Profile */}
      {profile ? (
        <div className="px-4 pt-4 pb-3 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/70 to-primary-500/40 dark:from-gray-900/60 dark:to-primary-900/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar src={profile.avatar} name={profile.name} status={profile.status || 'online'} size="md" variant="soft" />
              <div className="min-w-0">
                <div className="truncate font-semibold text-gray-900 dark:text-gray-100">{profile.name}</div>
                {profile.handle && <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{profile.handle}</div>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {profile.badge && <span className="px-2 py-1 text-[10px] rounded-full bg-amber-100 text-amber-700 border border-amber-300">{profile.badge}</span>}
              <button onClick={onCompose} className="px-3 py-1.5 rounded-full bg-primary-600 text-white text-xs hover:bg-primary-700">New</button>
              <DropDown onlyIcon variant="ghost" color="secondary" placement="bottom-end"
                items={[
                  { label: 'Set status: Online', onClick: ()=>{} },
                  { label: 'Profile & Account', onClick: ()=>{} },
                  { label: 'New chat', onClick: onCompose },
                  { label: 'Preferences', onClick: ()=>{} },
                ]}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 pt-4 pb-3 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">Messages</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{items.length} chats</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onCompose} className="px-3 py-1.5 rounded-full bg-primary-600 text-white text-xs hover:bg-primary-700">New</button>
            <DropDown onlyIcon variant="ghost" color="secondary" placement="bottom-end"
              items={[
                { label: 'Import contacts', onClick: ()=>{} },
                { label: 'Settings', onClick: ()=>{} },
              ]}
            />
          </div>
        </div>
      )}

      {/* Search */}
      <div className="px-4 py-3">
        <div className="">
          <Input placeholder="Search or start new chat" fullWidth leadingIcon={<FiSearch />} color="primary" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0">
        {tabsEnabled ? (
          <div className="h-full px-3 flex flex-col">
            <Tab variant="solid" color="primary" size="md" fullWidth justify='center'
              items={[
                { label: 'Chats', content: renderList(chatsItems || items) },
                { label: 'Groups', content: renderList(groupsItems || []) },
                { label: 'Calls', content: renderList(callsItems || []) },
              ]}
            />

          </div>
        ) : (
          renderList(items)
        )}
      </div>
    </div>
  )
}

export default ChatSidebar;
