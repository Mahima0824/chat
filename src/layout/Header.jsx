import React, { useState, useEffect, useRef } from 'react';
import { FiMoon, FiSun, FiBell, FiSearch, FiSettings, FiUser, FiLogOut, FiHelpCircle, FiMaximize, FiMinimize, FiChevronDown, FiCommand, FiZap } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import logo_sm from '../assets/logo/logo-sm.png';
import logo_dark from '../assets/logo/logo-dark.png';
import logo_light from '../assets/logo/logo-light.png';
import { RiMenuFold3Line, RiSparklingFill } from 'react-icons/ri';
import Input from '../components/ui/Input';
import Simplebar from 'simplebar-react';
import RightSidebar from './RightSidebar';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const navigate = useNavigate()
  const { toggle, setMode, setOrientation, open, viewportWidth, variant, orientation, mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useSidebar()
  const { theme, toggleTheme } = useTheme()
  const { userData, fullName } = useUser()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const [openDropdown, setOpenDropdown] = useState(null)
  const [openCustomizer, setOpenCustomizer] = useState(false)
  const dropdownRefs = useRef({})
  const isMdUp = viewportWidth >= 1600
  const isVertical = orientation === 'vertical'
  const isHorizontal = orientation === 'horizontal'

  // Pick the right logo depending on orientation/background
  // In horizontal layout, the header sits on a dark primary bar, so use light logo for contrast
  const logoSrc = isHorizontal ? logo_light : (theme === 'dark' ? logo_dark : logo_light)

  // Enhanced dropdown component with better animations
  const CustomDropdown = ({ id, trigger, children, className = "w-80" }) => {
    const isOpen = openDropdown === id

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRefs.current[id] && !dropdownRefs.current[id].contains(event.target)) {
          setOpenDropdown(null)
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [isOpen, id])

    return (
      <div className="position-[unset] 2xs:relative" ref={el => dropdownRefs.current[id] = el}>
        <div onClick={() => setOpenDropdown(isOpen ? null : id)}>
          {trigger}
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className={`absolute ltr:right-0 rtl:left-0 top-full 2xs:mt-3 ${className} bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-lg shadow-2xl border border-gray-200/50 dark:border-gray-700/50 z-[60] overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent dark:from-white/5 pointer-events-none" />
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  const handleClick = () => {
    if (isMdUp) {
      setOrientation('vertical')
      open()
      const next = variant === 'lg' ? 'sm' : 'lg'
      setMode(next)
    } else {
      toggle()
    }
  }

  // Fullscreen toggle functionality
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // Listen for F11 key and fullscreen changes
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'F11') {
        e.preventDefault()
        toggleFullscreen()
      }
    }

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('fullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  // Enhanced notification items
  const notificationItems = [
    {
      id: 1,
      title: 'New message from John Doe',
      message: 'Hey! Can we schedule a meeting for tomorrow?',
      icon: <FiUser className="w-4 h-4 text-primary-500" />,
      time: '2 min ago',
      unread: true,
      type: 'message'
    },
    {
      id: 2,
      title: 'System Update Available',
      message: 'Version 2.1.0 is ready to install with new features',
      icon: <FiSettings className="w-4 h-4 text-green-500" />,
      time: '1 hour ago',
      unread: true,
      type: 'system'
    },
    {
      id: 3,
      title: 'Weekly Report Generated',
      message: 'Your analytics report for this week is ready',
      icon: <FiBell className="w-4 h-4 text-purple-500" />,
      time: '3 hours ago',
      unread: false,
      type: 'report'
    },
    {
      id: 4,
      title: 'New Team Member Added',
      message: 'Sarah Johnson joined the development team',
      icon: <FiUser className="w-4 h-4 text-indigo-500" />,
      time: '5 hours ago',
      unread: false,
      type: 'team'
    },
    {
      id: 5,
      title: 'Security Alert',
      message: 'New login detected from Chrome on Windows',
      icon: <FiSettings className="w-4 h-4 text-red-500" />,
      time: '1 day ago',
      unread: false,
      type: 'security'
    },
  ]

  // User profile dropdown items
  const userMenuItems = [
    { label: 'Profile', icon: <FiUser className="w-4 h-4" />, onClick: () => { setOpenDropdown(null); navigate('/pages/profile'); } },
    { label: 'Settings', icon: <FiSettings className="w-4 h-4" />, onClick: () => {} },
    { label: 'Help & Support', icon: <FiHelpCircle className="w-4 h-4" />, onClick: () => {} },
    { type: 'divider' },
    { label: 'Logout', icon: <FiLogOut className="w-4 h-4" />, onClick: () => { setOpenDropdown(null); navigate('/auth/login'); }, variant: 'danger' },
  ]

  return (
    <div className={`w-full h-full flex items-center justify-between  px-2 py-2.5 ${isHorizontal ? 'max-w-screen-2xl mx-auto' : 'backdrop-blur-xl'} relative`} >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent dark:via-white/2 pointer-events-none" />
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          {
            isHorizontal && (
              <Link to="/dashboard/logistics" className="flex items-center group">
                <motion.div whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0], transition: { duration: 0.5 } }} className="relative">
                  <img src={viewportWidth < 640 ? logo_sm : logoSrc} alt="Fleetyu Logo" className="h-8 w-auto cursor-pointer transition-all duration-300 drop-shadow-sm group-hover:drop-shadow-md" />
                </motion.div>
              </Link>
            )
          }

          {/* Mobile Menu Button - Moved next to logo */}
          {isVertical ? (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="soft" size="sm" onlyIcon leftIcon={<RiMenuFold3Line />} onClick={handleClick} aria-label="Toggle sidebar"/>
            </motion.div>
          ) : (
            !isMdUp && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="soft" size="sm" onlyIcon
                  leftIcon={
                    mobileMenuOpen ? (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <RiMenuFold3Line size={15} className="text-white" />
                    )
                  }
                  onClick={() => {
                    toggleMobileMenu()
                    setOpenDropdown(null)
                  }}
                  aria-label="Toggle mobile menu"
                  className={`ml-2 transition-all duration-200 ${mobileMenuOpen
                    ? 'bg-white/20 hover:bg-white/30 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                />
              </motion.div>
            )
          )}
        </div>

        {/* Vertical Divider */}
        <div className="hidden lg:block h-8 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent dark:via-gray-600" />

        {/* Enhanced Search Bar - Now Centered */}
        <div className="hidden lg:flex items-center relative flex-1 max-w-md">
          <motion.div whileHover={{ scale: 1.01 }} whileFocus={{ scale: 1.01 }} className="relative w-full">
            <div className="relative group">
              <Input name="topbar-search" id="topbar-search" placeholder="Search anything..." variant="soft" color='slate' size="md" leadingIcon={<FiSearch className="w-4 h-4" />} inputClassName="shadow-sm"/>
              {/* Search suggestions indicator */}
              <div className="absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1">
                  <kbd className="inline-flex items-center px-2 py-1 text-xs font-mono bg-gray-100/80 dark:bg-gray-700/80 text-gray-500 dark:text-gray-400 rounded-md border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
                    <FiCommand className="w-3 h-3 mr-1" /> K
                  </kbd>
                </div>
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="w-4 h-4 text-gray-400 dark:text-gray-500">
                  <FiZap className="w-4 h-4" />
                </motion.div>
              </div>
              {/* Floating search suggestions */}
              <div className="absolute top-full left-0 right-0 mt-2 opacity-0 group-focus-within:opacity-100 transition-opacity duration-200 pointer-events-none group-focus-within:pointer-events-auto">
                <div className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-2">
                  <div className="text-xs text-gray-500 dark:text-gray-400 px-3 py-2">Quick suggestions</div>
                  <div className="space-y-1">
                    {['Dashboard', 'Orders', 'Fleet Management', 'Analytics'].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer text-sm">
                        <FiSearch className="w-3 h-3 text-gray-400" />
                        <span className='text-gray-500 dark:text-gray-400'>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Section - Reorganized with Floating Action Bar */}
      <div className="flex items-center gap-3">
        {/* Mobile Search Button - Now opens search dropdown */}
        <div className="lg:hidden">
          <CustomDropdown
            id="mobileSearch"
            className=" w-44 sm:w-72 left-0"
            trigger={
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="soft" color={isHorizontal ? "secondary" : "primary"} size="sm" onlyIcon hoverSwap={false} leftIcon={<FiSearch className="w-4 h-4" />} aria-label="Search" className="relative overflow-hidden group"/>
              </motion.div>
            }
          >
            <div className="p-3">
              <Input name="mobile-topbar-search" id="mobile-topbar-search" placeholder="Search anything..." variant="soft" color="slate" size="md"
                leadingIcon={<FiSearch className="w-4 h-4" />}
              />
            </div>
          </CustomDropdown>
        </div>

        {/* Floating Action Bar - Grouped Controls */}
        <div className="flex items-center gap-2">
          {/* Enhanced Theme Toggle */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="soft" color={isHorizontal ? "secondary" : "primary"} hoverSwap={false} size="sm" onlyIcon
              leftIcon={
                <motion.div
                  animate={{
                    rotate: theme === 'light' ? 0 : 180,
                    scale: theme === 'light' ? 1 : 1.1
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {theme === 'light' ?
                    <FiMoon className="w-4 h-4" /> :
                    <motion.div transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                      <FiSun className="w-4 h-4" />
                    </motion.div>
                  }
                </motion.div>
              }
              onClick={() => toggleTheme("circle-blur", theme === "light" ? "bottom-left" : "bottom-right")}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="relative"
            />
          </motion.div>

          {/* Enhanced Fullscreen Toggle - Hidden on mobile */}
          <div className="hidden md:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="soft" color={isHorizontal ? "secondary" : "primary"} size="sm" hoverSwap={false} onlyIcon
                leftIcon={
                  <motion.div
                    animate={{ rotate: isFullscreen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {isFullscreen ?
                      <FiMinimize className="w-4 h-4" /> :
                      <FiMaximize className="w-4 h-4" />
                    }
                  </motion.div>
                }
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen (F11)" : "Enter fullscreen (F11)"}
                className="relative group"
                title={isFullscreen ? "Exit Fullscreen (F11)" : "Enter Fullscreen (F11)"}
              />
            </motion.div>
          </div>

          {/* Simple Notifications Dropdown */}
          <CustomDropdown id="notifications" className="w-full 2xs:w-80"
            trigger={
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button variant="soft" color={isHorizontal ? "secondary" : "primary"} hoverSwap={false} onlyIcon leftIcon={<FiBell className="w-4 h-4" />} size="sm"
                  className="relative overflow-visible bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
                >
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-[10px] text-white font-medium">
                      {notificationItems.filter(item => item.unread).length}
                    </span>
                  </span>
                </Button>
              </motion.div>
            }
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">Notifications</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {notificationItems.filter(item => item.unread).length} unread
                  </p>
                </div>
                <button className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">Mark all read</button>
              </div>
            </div>

            {/* Notifications List */}
            <Simplebar style={{ height: '320px' }}>
              <div className="py-2">
                {notificationItems.map((item) => (
                  <motion.div key={item.id} whileHover={{ scale: 1.01, x: 2 }}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 cursor-pointer ${item.unread
                      ? (isHorizontal
                        ? 'bg-white/10 dark:bg-primary-900/10'
                        : 'bg-primary-500/10 dark:bg-primary-900/10')
                      : ''
                      }`}
                  >
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${item.type === 'message' ? 'bg-blue-100 dark:bg-blue-900/30' :
                      item.type === 'system' ? 'bg-green-100 dark:bg-green-900/30' :
                        item.type === 'report' ? 'bg-purple-100 dark:bg-purple-900/30' :
                          item.type === 'team' ? 'bg-indigo-100 dark:bg-indigo-900/30' :
                            item.type === 'security' ? 'bg-red-100 dark:bg-red-900/30' :
                              'bg-gray-100 dark:bg-gray-700'
                      }`}>
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className={`text-sm font-medium line-clamp-1 ${item.unread ? 'text-gray-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'
                          }`}>
                          {item.title}
                        </h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{item.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{item.message}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.type === 'message' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                          item.type === 'system' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                            item.type === 'report' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                              item.type === 'team' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300' :
                                item.type === 'security' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                        {item.unread && (
                          <div className="w-2 h-2 bg-primary-500rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Simplebar>

            {/* Footer */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2">
                <Button variant="soft" color="primary" className="flex-1 text-sm" size="sm">View All</Button>
                <Button variant="soft" color="secondary" className="flex-1 text-sm" size="sm">Settings</Button>
              </div>
            </div>
          </CustomDropdown>

          {/* Enhanced Settings Button with Sparkle Effect */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative">
            <Button variant="solid" hoverSwap={false} size="sm" onlyIcon
              leftIcon={
                <motion.div
                  whileHover={{
                    rotate: [0, 90, 180, 270, 360],
                    transition: { duration: 0.6, ease: "easeInOut" }
                  }}
                >
                  <FiSettings className="w-4 h-4" />
                </motion.div>
              }
              className="relative bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden group"
              onClick={() => setOpenCustomizer(true)}
            >
              <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut"
                }}
              />
            </Button>
            {/* Sparkle effects */}
            <motion.div
              className="absolute -top-1 -right-1 w-2 h-2"
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <RiSparklingFill className="w-2 h-2 text-yellow-400" />
            </motion.div>
          </motion.div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block h-8 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent dark:via-gray-600" />

        {/* Enhanced User Profile Dropdown - Now Standalone */}
        <CustomDropdown
          id="userProfile"
          className="w-52"
          trigger={
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-3 py-2 rounded-lg transition-all duration-200 group relative overflow-hidden ${isHorizontal
                ? ''
                : ''
                }`}
            >
              <Avatar src={userData.avatar} name={fullName} size="sm" status="online" />

              <div className="hidden lg:block ltr:text-left rtl:text-right relative z-10">
                <p className={`text-sm font-bold group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors ${isHorizontal ? 'text-white' : 'text-gray-900 dark:text-gray-100'
                  }`}>
                  {fullName}
                </p>
                <p className={`text-xs transition-colors ${isHorizontal ? 'text-white/80' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                  }`}>
                  {userData.jobTitle}
                </p>
              </div>

              <motion.div animate={{ rotate: openDropdown === 'userProfile' ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`hidden lg:block ml-auto relative z-10 ${isHorizontal ? 'text-white' : 'text-gray-400'}`}
              >
                <FiChevronDown className="w-4 h-4" />
              </motion.div>
            </motion.button>
          }
        >
          <div className="relative"></div>
          <div className="">
            {userMenuItems.map((item, index) => {
              if (item.type === 'divider') {
                return (
                  <div key={index} className="my-2 mx-4">
                    <div className="border-t border-gray-200 dark:border-gray-700" />
                  </div>
                )
              }
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={item.onClick}
                  className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-all duration-200 group ${item.variant === 'danger'
                    ? 'text-red-600 dark:text-red-400 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50 dark:hover:from-red-900/20 dark:hover:to-red-800/10'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100/50 dark:hover:from-gray-700/50 dark:hover:to-gray-600/30'
                    }`}
                >
                  <motion.div
                    whileHover={{ rotate: item.variant === 'danger' ? 0 : 5 }}
                    className={`${item.variant === 'danger' ? 'text-red-500' : 'text-gray-500 dark:text-gray-400 group-hover:text-primary-500'}`}
                  >
                    {item.icon}
                  </motion.div>
                  <span className={`font-medium ${item.variant === 'danger' ? '' : 'group-hover:text-primary-600 dark:group-hover:text-primary-400'}`}>
                    {item.label}
                  </span>
                  {item.variant !== 'danger' && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="ml-auto"
                    >
                      <FiChevronDown className="w-3 h-3 rotate-[-90deg] text-gray-400" />
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </CustomDropdown>
      </div>
      <RightSidebar open={openCustomizer} onClose={() => setOpenCustomizer(false)} />
    </div>
  )
}

export default Header;