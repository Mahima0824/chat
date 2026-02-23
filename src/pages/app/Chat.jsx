import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { FiMenu, FiPaperclip, FiSend, FiMoreHorizontal, FiFileText, FiImage, FiVideo, FiMic, FiX, FiCornerUpRight, FiCopy, FiTrash2, FiMoreVertical, FiShare, FiCheck, FiSearch, FiArchive, FiVolumeX, FiUserPlus, FiInfo, FiUser, FiPhone, FiMessageSquare } from 'react-icons/fi';
import ChatSidebar from '../../components/chat/ChatSidebar';
import DropDown from '../../components/ui/DropDown';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import SimpleBar from 'simplebar-react';
import { MdOutlinePhoneCallback, MdOutlineVideoCall } from 'react-icons/md';
import Card from '../../components/ui/Card';

import { FaRegSmileWink } from 'react-icons/fa';
import EmojiPicker from 'emoji-picker-react';
import { useRTL } from '../../context/RTLContext';

import avatar1 from "../../assets/user/avatar-1.jpg";
import avatar2 from "../../assets/user/avatar-2.jpg";
import avatar3 from "../../assets/user/avatar-3.jpg";
import avatar4 from "../../assets/user/avatar-4.jpg";
import avatar5 from "../../assets/user/avatar-5.jpg";
import avatar6 from "../../assets/user/avatar-6.jpg";
import avatar7 from "../../assets/user/avatar-7.jpg";
import avatar8 from "../../assets/user/avatar-8.jpg";

const sampleChats = [
  { id: '1', name: 'John Driver', avatar: avatar8, last: 'Truck loaded, ready for delivery', time: '15:23', unread: 2 },
  { id: '2', name: 'Sarah Warehouse', avatar: avatar2, last: 'Inventory updated for shipment #1234', time: '17:12' },
  { id: '3', name: 'Mike Fleet Manager', avatar: avatar3, last: 'Route optimized for tomorrow', time: '17:00' },
  { id: '4', name: 'Logistics Supplier', avatar: avatar4, last: 'Parts delivered on time', time: '13:05', seen: true },
  { id: '5', name: 'Anna Dispatcher', avatar: avatar5, last: 'New order assigned to driver', time: '12:33' },
  { id: '6', name: 'Tom Maintenance', avatar: avatar6, last: 'Vehicle inspection completed', time: '12:33' },
  { id: '7', name: 'Lisa Customer Service', avatar: avatar7, last: 'Client inquiry about tracking', time: '12:33' },
  { id: '8', name: 'Fleet Admin', avatar: avatar8, last: 'Can you approve overtime for drivers?', time: '12:33' },
  { id: '9', name: 'Order Coordinator', avatar: avatar1, last: 'Urgent: Delay in shipment #5678', time: '12:33' },
  { id: '10', name: 'Driver Support', avatar: avatar2, last: 'Fuel card issue resolved', time: '12:33' },
  { id: '11', name: 'Inventory Manager', avatar: avatar3, last: 'Stock levels low for item X', time: '12:33' },
  { id: '12', name: 'Route Planner', avatar: avatar4, last: 'New route added for efficiency', time: '12:33' },
]

const sampleGroups = [
  { id: 'g1', name: 'Fleet Drivers', avatar: avatar5, last: 'John: Route completed successfully', time: '09:40', members: 8, unread: 3 },
  { id: 'g2', name: 'Warehouse Team', avatar: avatar6, last: 'Sarah: New inventory protocols', time: 'Yesterday', members: 15 },
]

const sampleCalls = [
  { id: 'c1', name: 'Emergency Dispatcher', avatar: avatar7, callType: 'voice', outcome: 'missed', time: '08:21' },
  { id: 'c2', name: 'Supplier Hotline', avatar: avatar8, callType: 'video', outcome: 'incoming', duration: '03:12', time: 'Yesterday' },
]

const Chat = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [voiceOpen, setVoiceOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)
  const [attachOpen, setAttachOpen] = useState(false)
  const [active, setActive] = useState(sampleChats[0].id)
  const [message, setMessage] = useState('')
  const [replyTo, setReplyTo] = useState(null) // { id, from, text }
  const [forwardOpen, setForwardOpen] = useState(false)
  const [forwardMsg, setForwardMsg] = useState(null)
  const [forwardTo, setForwardTo] = useState([]) // array of chat ids
  const [newChatOpen, setNewChatOpen] = useState(false)
  const [newChatData, setNewChatData] = useState({ name: '', phone: '', message: '' })
  const [newChatErrors, setNewChatErrors] = useState({})

  const handleNewChatChange = (field, value) => {
    setNewChatData(prev => ({ ...prev, [field]: value }))
  }

  const handleStartChat = () => {
    const errors = {}
    if (!newChatData.name) errors.name = 'Name is required'
    if (!newChatData.phone) errors.phone = 'Phone number is required'

    if (Object.keys(errors).length > 0) {
      setNewChatErrors(errors)
      return
    }
    
    setNewChatOpen(false)
    setNewChatErrors({})
    setNewChatData({ name: '', phone: '', message: '' })
  }
  const onEmojiClick = (emojiData/*, event*/) => {
    const emoji = emojiData?.emoji || ''
    if (!emoji) return
    // Only insert into input; do not auto-send
    setMessage(prev => (prev ?? '') + emoji)
  }

  // Seed demo messages: make each chat different (text/photos/pdfs/audio/mixed)
  const seedMessagesFor = (chat) => {
    const idx = sampleChats.findIndex(c => c.id === chat.id)
    const t = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
    switch (idx % 5) {
      // Text-focused thread
      case 0:
        return [
          { id: `${chat.id}-t1`, from: 'them', text: `Hey ${chat.name.split(' ')[0]}, is the delivery on schedule?`, time: t(9, 5) },
          { id: `${chat.id}-t2`, from: 'me', text: 'Yes, truck is en route, ETA 2 PM.', time: t(9, 7) },
          { id: `${chat.id}-t3`, from: 'them', text: 'Great, client is waiting.', time: t(9, 9) },
        ]
      // Photos-only share
      case 1:
        return [
          { id: `${chat.id}-t1`, from: 'them', text: 'Sending photos of the loaded cargo 📦', time: t(10, 12) },
          {
            id: `${chat.id}-p1`, from: 'them', photos: [
              { url: avatar3, name: 'cargo-1.jpg' },
              { url: avatar4, name: 'cargo-2.jpg' },
            ], time: t(10, 13)
          },
        ]
      // PDFs/documents
      case 2:
        return [
          { id: `${chat.id}-t1`, from: 'me', text: 'Please review this shipment manifest.', time: t(11, 30) },
          {
            id: `${chat.id}-d1`, from: 'me', pdfs: [
              { url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', name: 'Shipment-Manifest.pdf' },
            ], time: t(11, 31)
          },
          { id: `${chat.id}-t2`, from: 'them', text: 'Approved, proceed with dispatch.', time: t(11, 40) },
        ]
      // Voice note
      case 3:
        return [
          { id: `${chat.id}-a1`, from: 'them', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', time: t(12, 2) },
          { id: `${chat.id}-t1`, from: 'me', text: 'Got it, route update noted!', time: t(12, 5) },
        ]
      // Mixed: text + photos + pdf
      default:
        return [
          { id: `${chat.id}-t1`, from: 'them', text: 'Sharing delivery details below.', time: t(14, 10) },
          {
            id: `${chat.id}-p1`, from: 'them', photos: [
              { url: avatar5, name: 'delivery-1.jpg' },
              { url: avatar6, name: 'delivery-2.jpg' },
            ], time: t(14, 12)
          },
          {
            id: `${chat.id}-d1`, from: 'them', pdfs: [
              { url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', name: 'Invoice.pdf' },
            ], time: t(14, 15)
          },
        ]
    }
  }

  const [messages, setMessages] = useState(() => {
    const map = Object.fromEntries(sampleChats.map(c => [c.id, seedMessagesFor(c)]))
    return map
  })
  const msgEndRef = useRef(null)
  const [pendingPhotos, setPendingPhotos] = useState([]) // [{url,name}]
  const [pendingPdfs, setPendingPdfs] = useState([]) // [{url,name,size}]
  // controller to manage attachment dropdown programmatically
  const attachDdRef = useRef(null)

  // Initialize and cleanup Fancybox for image gallery per active chat
  useEffect(() => {
    try { Fancybox?.destroy?.(); } catch { }
    const timer = setTimeout(() => {
      try {
        Fancybox?.bind?.(`[data-fancybox="chat-gallery-${active}"]`, {
          Toolbar: {
            display: {
              left: ["infobar"],
              middle: [],
              right: ["iterateZoom", "slideshow", "fullscreen", "download", "thumbs", "close"]
            }
          },
          Thumbs: { autoStart: true },
          infinite: true,
          wheel: "slide",
          on: {
            error: (fancybox, slide) => {
              console.error('Fancybox error:', slide)
            }
          }
        })
      } catch { }
    }, 100)
    return () => { clearTimeout(timer); try { Fancybox?.destroy?.() } catch { } }
  }, [messages, active])
  const { isRTL } = useRTL()

  // Resolve current selected item across Chats, Groups, and Calls
  const current = useMemo(() => {
    const inChats = sampleChats.find(c => c.id === active)
    if (inChats) return inChats
    const inGroups = sampleGroups.find(g => g.id === active)
    if (inGroups) return inGroups
    const inCalls = sampleCalls.find(c => c.id === active)
    return inCalls || sampleChats[0]
  }, [active])

  // Compute sidebar chats with latest message summary
  const chatsForSidebar = useMemo(() => {
    return sampleChats.map(c => {
      const list = messages[c.id] || []
      const last = list[list.length - 1]
      let lastText = c.last || ''
      let lastTime = c.time || ''
      if (last) {
        if (last.text) lastText = last.text
        else if (last.photos?.length) lastText = last.photos.length > 1 ? `${last.photos.length} photos` : 'Photo'
        else if (last.pdfs?.length) lastText = last.pdfs.length > 1 ? `${last.pdfs.length} PDFs` : 'PDF'
        else if (last.video) lastText = 'Video'
        else if (last.audio) lastText = 'Voice note'
        lastTime = last.time || lastTime
      }
      return { ...c, last: lastText, time: lastTime }
    })
  }, [messages])

  const nowHM = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  // Turn URLs in plain text into clickable anchors
  const linkifyText = (text) => {
    if (!text) return null
    const parts = text.split(/(https?:\/\/[^\s]+|www\.[^\s]+)/g)
    return parts.map((part, i) => {
      if (/^(https?:\/\/|www\.)/i.test(part)) {
        const href = part.startsWith('http') ? part : `https://${part}`
        return (
          <a key={i} href={href} target="_blank" rel="noreferrer" className="text-sky-400 underline break-all">
            {part}
          </a>
        )
      }
      return <span key={i}>{part}</span>
    })
  }

  const send = () => {
    const hasText = !!message.trim()
    const hasPending = pendingPhotos.length > 0 || pendingPdfs.length > 0
    if (!hasText && !hasPending) return
    const payload = {}
    if (hasText) payload.text = message.trim()
    if (pendingPhotos.length) payload.photos = pendingPhotos
    if (pendingPdfs.length) payload.pdfs = pendingPdfs
    const base = { id: String(Date.now()), from: 'me', ...payload, time: nowHM() }
    const newMsg = replyTo ? { ...base, replyTo: { id: replyTo.id, from: replyTo.from, text: replyTo.text } } : base
    setMessages(prev => ({ ...prev, [active]: [...(prev[active] || []), newMsg] }))
    setMessage('')
    setReplyTo(null)
    // clear pending AFTER sending (do not revoke blob URLs since messages render them)
    setPendingPhotos([])
    setPendingPdfs([])
    queueMicrotask(() => { msgEndRef.current?.scrollIntoView({ behavior: 'smooth' }) })
  }

  const addPhotoAttachments = (files) => {
    if (!files?.length) return
    const urls = Array.from(files).map(f => ({ url: URL.createObjectURL(f), name: f.name }))
    setPendingPhotos(prev => [...prev, ...urls])
    // close the attach dropdown
    attachDdRef.current?.close?.()
  }

  const addPdfAttachments = (files) => {
    if (!files?.length) return
    const pdfs = Array.from(files).map(f => ({ url: URL.createObjectURL(f), name: f.name, size: f.size }))
    setPendingPdfs(prev => [...prev, ...pdfs])
    attachDdRef.current?.close?.()
  }

  // Immediate audio attach -> create a voice note message
  const addAudioAttachments = (files) => {
    if (!files?.length) return
    const url = URL.createObjectURL(files[0])
    const base = { id: String(Date.now()), from: 'me', audio: url, time: nowHM() }
    setMessages(prev => ({ ...prev, [active]: [...(prev[active] || []), base] }))
    attachDdRef.current?.close?.()
  }

  // Immediate video attach -> create a video message (first selected)
  const addVideoAttachments = (files) => {
    if (!files?.length) return
    const url = URL.createObjectURL(files[0])
    const base = { id: String(Date.now()), from: 'me', video: url, time: nowHM() }
    setMessages(prev => ({ ...prev, [active]: [...(prev[active] || []), base] }))
    attachDdRef.current?.close?.()
  }

  const cancelPending = () => {
    // Revoke object URLs to avoid leaks
    pendingPhotos.forEach(p => URL.revokeObjectURL(p.url))
    pendingPdfs.forEach(p => URL.revokeObjectURL(p.url))
    setPendingPhotos([])
    setPendingPdfs([])
  }

  const confirmPending = () => {
    if (!pendingPhotos.length && !pendingPdfs.length) return
    const payload = {}
    if (pendingPhotos.length) payload.photos = pendingPhotos
    if (pendingPdfs.length) payload.pdfs = pendingPdfs
    const base = { id: String(Date.now()), from: 'me', ...payload, time: nowHM() }
    const newMsg = replyTo ? { ...base, replyTo: { id: replyTo.id, from: replyTo.from, text: replyTo.text } } : base
    setMessages(prev => ({ ...prev, [active]: [...(prev[active] || []), newMsg] }))
    // Do NOT revoke object URLs when confirming; the message needs them to render
    setPendingPhotos([])
    setPendingPdfs([])
    setReplyTo(null)
    queueMicrotask(() => { msgEndRef.current?.scrollIntoView({ behavior: 'smooth' }) })
  }

  // Message actions
  const handleReply = (msg) => {
    setReplyTo({ id: msg.id, from: msg.from, text: msg.text || (msg.photos ? 'Photos' : msg.pdfs ? 'PDFs' : msg.audio ? 'Voice note' : '') })
  }
  const handleCopy = async (msg) => {
    try {
      const text = msg.text ?? (msg.photos ? '[Photos]' : msg.pdfs ? '[PDFs]' : msg.audio ? '[Voice note]' : '')
      if (text) await navigator.clipboard.writeText(text)
    } catch { }
  }
  const handleDelete = (id) => {
    setMessages(prev => ({ ...prev, [active]: (prev[active] || []).filter(m => m.id !== id) }))
  }

  // Forward flow
  const openForward = (msg) => {
    setForwardMsg(msg)
    setForwardTo([])
    setForwardOpen(true)
  }
  const toggleForwardTarget = (id) => {
    setForwardTo(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  const confirmForward = () => {
    if (!forwardMsg || !forwardTo.length) return
    const mkPayloadFrom = (msg) => {
      const payload = {}
      if (msg.text) payload.text = msg.text
      if (msg.photos) payload.photos = msg.photos
      if (msg.pdfs) payload.pdfs = msg.pdfs
      if (msg.audio) payload.audio = msg.audio
      return payload
    }
    const newTime = nowHM()
    setMessages(prev => {
      const next = { ...prev }
      forwardTo.forEach(cid => {
        const list = next[cid] || []
        list.push({ id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 6), from: 'me', ...mkPayloadFrom(forwardMsg), time: newTime, forwarded: true })
        next[cid] = list
      })
      return next
    })
    setForwardOpen(false)
    setForwardMsg(null)
    setForwardTo([])
  }

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Chat</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Connect with your team and contacts</p>
        </div>
      </div>

      <Card className="grid grid-cols-1 md:grid-cols-12 min-h-[80vh] h-full" padding='0'>
        {/* Sidebar on >= md */}
        <div className="hidden md:block md:col-span-4 xl:col-span-3 h-full">

          <div className="h-full overflow-hidden ltr:border-r rtl:border-l border-gray-100 dark:border-gray-800">
            <ChatSidebar
              items={chatsForSidebar}
              chatsItems={chatsForSidebar}
              groupsItems={sampleGroups}
              callsItems={sampleCalls}
              activeId={active}
              onSelect={(c) => setActive(c.id)}
              onCompose={() => setNewChatOpen(true)}
            />
          </div>
        </div>

        {/* Main column */}
        <div className="col-span-1 md:col-span-8 xl:col-span-9 h-full">
          <div className="h-full relative flex flex-col overflow-hidden">
            {/* Header with actions */}
            <div className="h-auto md:h-16 px-3 md:px-5 py-3 md:py-0 flex items-center justify-between gap-2 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-transparent to-primary-50/50 dark:to-primary-900/10">
              <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
                <div className='md:hidden block'>
                  <Button onClick={() => setSidebarOpen(true)} title="Menu" onlyIcon leftIcon={<FiMenu />}></Button>
                </div>
                <Avatar src={current.avatar} name={current.name} size="sm" className="md:w-10 md:h-10" variant="soft" rounded="full" status="online" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-sm md:text-base text-gray-900 dark:text-white flex items-center gap-1 md:gap-2">
                    {typeof current.members === 'number' && (
                      <span className="px-1.5 py-0.5 rounded-full bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 text-[10px] border border-primary-500/50 dark:border-primary-800 shrink-0">Group</span>
                    )}
                    <span className="truncate">{current.name}</span>
                  </p>
                  <p className="text-[10px] md:text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    {typeof current.members === 'number' ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> {current.members} members
                      </>
                    ) : current.callType ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> <span className="hidden sm:inline">{current.callType === 'video' ? 'Video contact' : 'Voice contact'}</span>
                      </>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> <span className="hidden sm:inline">online</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 md:gap-2 text-gray-500 shrink-0">
                <Button onClick={() => setVoiceOpen(true)} onlyIcon size="sm" leftIcon={<MdOutlinePhoneCallback />} title="Voice call"></Button>
                <Button onClick={() => setVideoOpen(true)} onlyIcon size="sm" leftIcon={<MdOutlineVideoCall />} title="Video call"></Button>
                <DropDown onlyIcon variant="primary" color="primary" size="sm" placement="bottom-end" round="default"
                  icon={<FiMoreHorizontal />}
                  items={[
                    { label: 'Search', icon: <FiSearch />, onClick: () => { } },
                    { label: 'View contact info', icon: <FiInfo />, onClick: () => { } },
                    { label: 'Add to group', icon: <FiUserPlus />, onClick: () => { } },
                    { label: 'Mute notifications', icon: <FiVolumeX />, onClick: () => { } },
                    { label: 'Archive chat', icon: <FiArchive />, onClick: () => { } },
                  ]}
                />
              </div>
            </div>

            {/* Messages */}
            <SimpleBar style={{ height: 'calc(100vh - 250px)' }} className="px-2 md:px-4">
              <div className="flex-1 relative py-4 space-y-3">
                {(messages[active] || []).map(m => (
                  <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[95%] sm:max-w-[85%] md:max-w-[80%] flex items-start gap-1.5 md:gap-2 ${m.from === 'me' ? 'flex-row-reverse' : ''}`}>
                      <Avatar src={m.from === "me" ? avatar1 : current.avatar} name={current.name} size="xs" className="md:w-8 md:h-8" variant="soft" rounded="full" />
                      <div className="min-w-0 group/message relative">
                        {/* Name + time */}
                        <div className={`mb-1 flex items-center gap-2 ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                          {
                            m.from === "me" && <span className={`opacity-100 ${m.from === 'me' ? 'justify-end' : 'justify-start'} transition`}>
                              <DropDown onlyIcon variant="ghost" size="sm" placement={m.from === 'me' ? 'bottom-end' : 'bottom-start'}
                                icon={<FiMoreVertical />}
                                items={[
                                  { label: 'Reply', icon: <FiCornerUpRight />, onClick: () => handleReply(m) },
                                  { label: 'Copy', icon: <FiCopy />, onClick: () => handleCopy(m) },
                                  { label: 'Delete', icon: <FiTrash2 />, onClick: () => handleDelete(m.id) },
                                  { label: 'Forward', icon: <FiShare />, onClick: () => openForward(m) },
                                ]}
                              />
                            </span>
                          }
                          <span className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{m.from === 'me' ? 'You' : current.name}</span>
                          <span className="text-[10px] text-gray-400">{m.time}</span>
                          {/* 3-dot dropdown */}
                          {m.from !== "me" && <DropDown
                            onlyIcon
                            variant="ghost"
                            size="sm"
                            placement={m.from === 'me' ? 'bottom-end' : 'bottom-start'}
                            round="full"
                            icon={<FiMoreVertical />}
                            items={[
                              { label: 'Reply', icon: <FiCornerUpRight />, onClick: () => handleReply(m) },
                              { label: 'Copy', icon: <FiCopy />, onClick: () => handleCopy(m) },
                              { label: 'Delete', icon: <FiTrash2 />, onClick: () => handleDelete(m.id) },
                              { label: 'Forward', icon: <FiShare />, onClick: () => openForward(m) },
                            ]}
                          />}
                        </div>
                        {/* Reply header inside bubble */}
                        {m.replyTo && (
                          <div className="mb-1 px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/50 text-gray-700 dark:text-gray-200">
                            <span className="opacity-70">Replying to </span>
                            <span className="font-medium">{m.replyTo.from === 'me' ? 'You' : current.name}</span>
                            {m.replyTo.text && <span className="opacity-70">: {m.replyTo.text}</span>}
                          </div>
                        )}
                        {/* Bubble */}
                        {m.text && (
                          <div className={`px-2.5 md:px-3 py-1.5 md:py-2 text-sm md:text-base break-words rounded-lg shadow-sm ring-1 transition-transform duration-150 hover:-translate-y-0.5 ${m.from === 'me' ? 'bg-gradient-to-br from-primary-600 to-primary-500 text-white ring-primary-400/40 rounded-tr-md' : 'bg-white/90 dark:bg-gray-800/70 backdrop-blur-sm text-gray-800 dark:text-gray-100 ring-black/5 dark:ring-white/10 border border-transparent rounded-tl-md'}`}>{linkifyText(m.text)}</div>
                        )}
                        {m.photos && (
                          <div className="p-1.5 md:p-2 grid grid-cols-2 gap-2 md:gap-3 bg-black/5 dark:bg-white/5">
                            {m.photos.slice(0, 4).map((ph, i) => {
                              const isOverlay = i === 3 && m.photos.length > 4
                              const remaining = Math.max(0, m.photos.length - 4)
                              return (
                                <a key={i} href={ph.url} data-fancybox={`chat-gallery-${active}`} data-caption={ph.name}
                                  className="relative block overflow-hidden rounded-lg bg-primary-500/10 dark:bg-primary-500/15"
                                >
                                  <img src={ph.url} alt={ph.name} className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-cover" />
                                  {isOverlay && (
                                    <div className="absolute inset-0 bg-black/60 text-white flex items-center justify-center text-xs md:text-sm font-semibold">
                                      +{remaining}
                                    </div>
                                  )}
                                </a>
                              )
                            })}
                            {/* Hidden anchors to include all images in the gallery */}
                            <div className="hidden">
                              {m.photos.slice(3).map((ph, idx) => (
                                <a key={`hidden-${idx}`} href={ph.url} data-fancybox={`chat-gallery-${active}`} data-caption={ph.name}>{ph.name}</a>
                              ))}
                            </div>
                          </div>
                        )}
                        {m.pdfs && (
                          <div className="p-2 space-y-2 bg-black/5 dark:bg-white/5">
                            {m.pdfs.map((pf, i) => (
                              <a key={i} href={pf.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70">
                                <FiFileText className="text-primary-600" />
                                <div className="min-w-0">
                                  <div className="truncate text-sm font-medium text-gray-900 dark:text-white">{pf.name}</div>
                                  <div className="text-[10px] text-gray-500 dark:text-gray-400">PDF</div>
                                </div>
                              </a>
                            ))}
                          </div>
                        )}
                        {m.audio && (
                          <div className="p-2 bg-black/5 dark:bg-white/5 rounded-lg">
                            <audio controls src={m.audio} className="w-64">
                              Your browser does not support the audio element.
                            </audio>
                          </div>
                        )}
                        {m.video && (
                          <div className="p-2 bg-black/5 dark:bg-white/5 rounded-lg">
                            <video controls src={m.video} className="w-64 rounded">
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={msgEndRef} />


              </div>
            </SimpleBar>
            {/* Composer */}
            <div className='border-t p-2 md:p-3 bg-white/80 dark:bg-gray-900/70 absolute w-full bottom-0 border-gray-100 dark:border-gray-800'>

              {/* Pending attachments overlay (above composer) */}
              {/* Reply preview */}
              {replyTo ? (
                <div className="mx-2 md:mx-3 mb-2 rounded-xl border border-primary-500 dark:border-primary-800 bg-primary-500/10 dark:bg-primary-900/10">
                  <div className="px-2 md:px-3 py-2 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-primary-700 dark:text-primary-300 font-medium mr-1">Replying to</span>
                      <span className="text-gray-700 dark:text-gray-200">{replyTo.from === 'me' ? 'You' : current.name}</span>
                      {replyTo.text && <span className="text-gray-500 dark:text-gray-400">: {replyTo.text}</span>}
                    </div>
                    <button onClick={() => setReplyTo(null)} className="p-1.5 rounded-md border border-primary-500/50/70 dark:border-primary-800/60 text-primary-700 dark:text-primary-300"><FiX /></button>
                  </div>
                </div>
              ) : null}
              {(pendingPhotos.length || pendingPdfs.length) ? (
                <div className="mx-3 mb-2 rounded-xl border border-primary-500 dark:border-primary-800 bg-primary-500/10 dark:bg-primary-900/20">
                  <div className="px-3 py-2 flex items-center justify-between">
                    <div className="text-sm font-medium text-primary-700 dark:text-primary-300">Attachments preview</div>
                    <button onClick={cancelPending} className="p-1.5 rounded-md border border-primary-500/50/70 dark:border-primary-800/60 text-primary-700 dark:text-primary-300"><FiX /></button>
                  </div>
                  {/* Photos (preview styled like in-chat photos) */}
                  {pendingPhotos.length ? (
                    <div className="px-3 pb-2">
                      <div className="p-2 flex flex-wrap gap-6 rounded-lg">
                        {pendingPhotos.map((ph, i) => (
                          <div key={i} className="relative group overflow-hidden rounded-lg">
                            <img src={ph.url} alt={ph.name} className="w-28 h-28 object-cover" />
                            <Button onlyIcon color='danger' onClick={() => { URL.revokeObjectURL(ph.url); setPendingPhotos(prev => prev.filter((_, idx) => idx !== i)) }} className="absolute top-1 right-1 " size='xs' leftIcon={<FiX />} ></Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {/* PDFs */}
                  {pendingPdfs.length ? (
                    <div className="px-3 pb-2 space-y-2">
                      {pendingPdfs.map((pf, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70">
                          <FiFileText className="text-primary-600" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium text-gray-900 dark:text-white">{pf.name}</div>
                            <div className="text-[10px] text-gray-500 dark:text-gray-400">PDF</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {/* Action buttons removed: sending happens via Send button */}
                </div>
              ) : null}

              <div className="flex items-center gap-1.5 md:gap-2">
                <DropDown onlyIcon size="sm" className="md:w-auto" variant="gradient" color="primary" placement="top-start"
                  icon={<FaRegSmileWink />}
                  customPanel={
                    <div className="p-1">
                      <EmojiPicker onEmojiClick={onEmojiClick} />
                    </div>
                  }
                />
                <DropDown onlyIcon size="sm" className="md:w-auto" variant="gradient" color="primary" placement="top-start"
                  icon={<FiPaperclip />}
                  controllerRef={attachDdRef}
                  customPanel={
                    <div className="p-2 w-[240px] sm:w-[280px] grid grid-cols-2 gap-2">
                      {/* Photos */}
                      <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-center hover:border-primary-400">
                        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => addPhotoAttachments(e.target.files)} />
                        <div className="flex flex-col items-center gap-1">
                          <FiImage className="text-primary-500" />
                          <div className="font-medium text-sm text-gray-900 dark:text-white">Photos</div>
                          <div className="text-[10px] text-gray-500">PNG, JPG</div>
                        </div>
                      </label>
                      {/* PDF */}
                      <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-center hover:border-primary-400">
                        <input type="file" accept="application/pdf" multiple className="hidden" onChange={(e) => addPdfAttachments(e.target.files)} />
                        <div className="flex flex-col items-center gap-1">
                          <FiFileText className="text-primary-500" />
                          <div className="font-medium text-sm text-gray-900 dark:text-white">PDF</div>
                          <div className="text-[10px] text-gray-500">Max 10 MB</div>
                        </div>
                      </label>
                      {/* Video */}
                      <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-center hover:border-primary-400">
                        <input type="file" accept="video/*" className="hidden" onChange={(e) => addVideoAttachments(e.target.files)} />
                        <div className="flex flex-col items-center gap-1">
                          <FiVideo className="text-primary-500" />
                          <div className="font-medium text-sm text-gray-900 dark:text-white">Video</div>
                          <div className="text-[10px] text-gray-500">MP4, MOV</div>
                        </div>
                      </label>
                      {/* Audio */}
                      <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-center hover:border-primary-400">
                        <input type="file" accept="audio/*" className="hidden" onChange={(e) => addAudioAttachments(e.target.files)} />
                        <div className="flex flex-col items-center gap-1">
                          <FiMic className="text-primary-500" />
                          <div className="font-medium text-sm text-gray-900 dark:text-white">Audio</div>
                          <div className="text-[10px] text-gray-500">MP3, WAV</div>
                        </div>
                      </label>
                    </div>
                  }
                />
                <Input placeholder="Type a message..." value={message} size="sm" className="text-sm md:text-base"
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                />
                <Button color="primary" size="sm" hideTextOnMobile className="md:text-base w-16 h-8 md:h-auto md:w-28" onClick={send} rightIcon={<FiSend className="w-4 h-4" />}>
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Mobile Sidebar Drawer */}
      <Modal open={sidebarOpen} showClose={true} mode={isRTL ? "drawer-left" : "drawer-right"} 
        onClose={() => setSidebarOpen(false)}
        title="Messages"
      >
        <div className="-mx-3">
          <ChatSidebar
            items={chatsForSidebar}
            activeId={active}
            onSelect={(c) => { setActive(c.id); setSidebarOpen(false) }}
            onCompose={() => setNewChatOpen(true)}
          />
        </div>
      </Modal>

      {/* Voice Call Modal */}
      <Modal open={voiceOpen} size="sm" variant="soft"
        onClose={() => setVoiceOpen(false)}
        title="Voice Call"
        description={`Calling ${current.name} ...`}
      >
        <div className="py-4">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-primary-600/10 to-primary-500/5 dark:from-primary-900/20 dark:to-primary-700/10 ring-1 ring-primary-400/20 dark:ring-primary-700/30">
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/10 blur-3xl" />

            <div className="relative px-6 py-6 flex flex-col items-center text-center">
              {/* Avatar with animated ring */}
              <div className="relative">
                <span className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary-400/30 to-primary-600/30 blur-lg" />
                <span className="absolute inset-0 rounded-full animate-ping bg-primary-400/20" />
                <div className="relative p-[3px] rounded-full bg-gradient-to-br from-primary-400 to-primary-600">
                  <div className="h-24 w-24 rounded-full overflow-hidden ring-2 ring-white/60 dark:ring-white/10">
                    <img src={current.avatar} className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Name + status */}
              <div className="mt-4">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{current.name}</div>
                <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Calling…
                  </span>
                  <span className="opacity-60">•</span>
                  <span className="tabular-nums">00:15</span>
                </div>
              </div>

              {/* Tiny waveform bars */}
              <div className="mt-4 flex items-end gap-1 h-6">
                {[6, 10, 14, 10, 6].map((h, i) => (
                  <span key={i} className="w-1.5 bg-primary-500/70 rounded-sm animate-pulse" style={{ height: h, animationDelay: `${i * 120}ms` }} />
                ))}
              </div>

              {/* End/Cancel */}
              <div className="mt-5 flex items-center justify-center gap-3">
                <Button variant="outline" color="secondary" onClick={() => setVoiceOpen(false)}>Cancel</Button>
                <Button variant="gradient" color="danger" onClick={() => setVoiceOpen(false)} leftIcon={<FiX />}>End Call</Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Video Call Modal */}
      <Modal open={videoOpen} size="xl" variant="soft"
        onClose={() => setVideoOpen(false)}
        title="Video Call"
      >
        {/* Video Surface */}
        <div className="relative aspect-video w-full rounded-[1.25rem] overflow-hidden ring-1 ring-white/10 bg-black shadow-2xl">
          {/* Remote participant full image */}
          <img src={current.avatar} className="absolute inset-0 w-full h-full object-cover scale-[1.02]" />
          {/* Readability overlays */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(59,130,246,0.08),transparent)]" />
          {/* Subtle noise texture */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\' viewBox=\'0 0 60 60\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />

          {/* Top bar: avatar + name + connection + timer */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-3">
            <div className="px-2.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-sm ring-1 ring-white/15 inline-flex items-center gap-2">
              <span className="h-6 w-6 rounded-full overflow-hidden ring-1 ring-white/30"><img src={current.avatar} className="h-full w-full object-cover" /></span>
              <span className="opacity-90 font-medium truncate max-w-[22ch]">{current.name}</span>
              <span className="ml-1 inline-flex items-center gap-0.5 text-[10px] opacity-80">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span className="w-1.5 h-1 rounded-full bg-emerald-400" />
                <span className="w-2 h-1 rounded-full bg-emerald-400" />
              </span>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs ring-1 ring-white/15 tabular-nums shadow-sm">00:15</div>
          </div>

          {/* Self preview (bottom-right) */}
          <div className="absolute bottom-20 right-3 group">
            <div className="h-20 w-28 overflow-hidden rounded-xl ring-1 ring-white/40 bg-black/20 backdrop-blur-[2px] shadow-lg">
              <img src={avatar1} className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform" />
            </div>
            <div className="mt-1 px-2 py-0.5 w-fit rounded-full bg-white/15 backdrop-blur text-[10px] text-white ring-1 ring-white/20">You</div>
          </div>

          {/* Single control: End button */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-rose-500/30 blur-xl" />
              <Button variant="gradient" color="danger" onClick={() => setVideoOpen(false)} leftIcon={<FiX />}>End Call</Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Attachments Modal */}
      <Modal open={attachOpen} size="md" variant="soft"
        onClose={() => setAttachOpen(false)}
        title="Attach files"
        description="Share photos or PDFs"
      >
        <div className="grid grid-cols-2 gap-3">
          <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center hover:border-primary-400">
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { addPhotoAttachments(e.target.files); setAttachOpen(false) }} />
            <div className="font-medium">Photos</div>
            <div className="text-xs text-gray-500">PNG, JPG</div>
          </label>
          <label className="cursor-pointer rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center hover:border-primary-400">
            <input type="file" accept="application/pdf" multiple className="hidden" onChange={(e) => { addPdfAttachments(e.target.files); setAttachOpen(false) }} />
            <div className="font-medium">PDF</div>
            <div className="text-xs text-gray-500">Max 10 MB</div>
          </label>
        </div>
      </Modal>

      {/* Forward Modal */}
      <Modal open={forwardOpen} size="md" variant="soft"
        onClose={() => setForwardOpen(false)}
        title="Forward message"
        description={forwardMsg?.text ? `“${forwardMsg.text}”` : forwardMsg?.photos ? 'Photos' : forwardMsg?.pdfs ? 'PDFs' : forwardMsg?.audio ? 'Voice note' : ''}
      >
        <div className="space-y-3">
          <div className="text-sm text-gray-600 dark:text-gray-400">Select contacts</div>
          <SimpleBar style={{ maxHeight: '288px' }}>
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {sampleChats.map(c => {
                const checked = forwardTo.includes(c.id)
                return (
                  <li key={c.id} className="py-2 flex items-center gap-3">
                    <button type="button" onClick={() => toggleForwardTarget(c.id)} role="checkbox" aria-checked={checked}
                      className={`inline-flex items-center justify-center w-4 h-4 rounded-md border transition-colors duration-150 ${checked ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-transparent hover:border-primary-400 dark:hover:border-primary-500'}`}
                    >
                      <FiCheck className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => toggleForwardTarget(c.id)} className="flex items-center gap-3 cursor-pointer select-none flex-1 text-left">
                      <Avatar src={c.avatar} name={c.name} size="sm" variant="soft" rounded="full" />
                      <span className="text-sm text-gray-800 dark:text-gray-200">{c.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </SimpleBar>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setForwardOpen(false)}>Cancel</Button>
            <Button color="primary" onClick={confirmForward} disabled={!forwardTo.length}>Forward</Button>
          </div>
        </div>
      </Modal>

      {/* New Chat Modal */}
      <Modal open={newChatOpen} size="md" variant="soft"
        onClose={() => setNewChatOpen(false)}
        title="Start New Chat"
        description="Enter contact details to start a conversation" 
      >
        <div className="space-y-4">
          <Input label="Contact Name" placeholder="John Doe" variant="soft" color="primary" size="md"
            leadingIcon={<FiUser />}
            required
            value={newChatData.name}
            onChange={(e) => { handleNewChatChange('name', e.target.value); setNewChatErrors(prev => ({ ...prev, name: '' })); }}
            error={newChatErrors.name}
          />
          <Input label="Phone Number" type="tel" placeholder="+1 234 567 8900" variant="soft" color="primary" size="md"
            leadingIcon={<FiPhone />}
            required
            value={newChatData.phone}
            onChange={(e) => { handleNewChatChange('phone', e.target.value); setNewChatErrors(prev => ({ ...prev, phone: '' })); }}
            error={newChatErrors.phone}
          />
          <Input label="Initial Message (Optional)" type="textarea" rows={3} placeholder="Hi! I'd like to connect with you..." variant="soft" color="primary" size="md"
            leadingIcon={<FiMessageSquare />}
            value={newChatData.message}
            onChange={(e) => handleNewChatChange('message', e.target.value)}
          />
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setNewChatOpen(false)}>Cancel</Button>
            <Button color="primary" leftIcon={<FiMessageSquare />} onClick={handleStartChat}>Start Chat</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Chat;
