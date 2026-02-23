import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import { useCustomizer } from "../context/CustomizerContext";
import sidebarData from "../data/sidebar-data.json";
import SimpleBar from "simplebar-react";
import { SiOpenlayers } from "react-icons/si";
import { HiChatAlt2, HiCalendar, HiMail, HiPlay, HiCurrencyDollar, HiShieldCheck, HiExclamation, HiOfficeBuilding } from "react-icons/hi";
import { TbTruckDelivery, TbTable, TbTruck } from "react-icons/tb";
import { BsGrid3X3Gap, BsLayers } from "react-icons/bs";
import { IoMdAnalytics } from "react-icons/io";
import { MdDynamicForm } from "react-icons/md";
import { FaChartLine, FaPalette } from "react-icons/fa";
import { ImUserTie } from "react-icons/im";
import { RiDashboardFill, RiFileListFill } from "react-icons/ri";
import { FiChevronDown } from "react-icons/fi";

import logo_sm from '../assets/logo/logo-sm.png';
import logo_light from '../assets/logo/logo-light.png';

// Icon mapping for different icon libraries
const iconMap = {
  SiOpenlayers: SiOpenlayers,
  HiChatAlt2: HiChatAlt2,
  HiCalendar: HiCalendar,
  HiMail: HiMail,
  HiPlay: HiPlay,
  HiCurrencyDollar: HiCurrencyDollar,
  HiShieldCheck: HiShieldCheck,
  HiExclamation: HiExclamation,
  HiOfficeBuilding: HiOfficeBuilding,
  TbTruckDelivery: TbTruckDelivery,
  TbTable: TbTable,
  TbTruck: TbTruck,
  BsGrid3X3Gap: BsGrid3X3Gap,
  BsLayers: BsLayers,
  IoMdAnalytics: IoMdAnalytics,
  MdDynamicForm: MdDynamicForm,
  FaChartLine: FaChartLine,
  FaPalette: FaPalette,
  ImUserTie: ImUserTie,
  RiDashboardFill: RiDashboardFill,
  RiFileListFill: RiFileListFill
};
export default function Sidebar({ onClose }) {
  const [openId, setOpenId] = useState(null);
  const location = useLocation();
  const { sidebarColor, sidebarStyle } = useCustomizer();
  const submenuRefs = useRef({});
  const itemRefs = useRef({});
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const [visibleItems, setVisibleItems] = useState([]);
  const [hiddenItems, setHiddenItems] = useState([]);
  const { variant, orientation, viewportWidth, close, hoverExpand, setHoverExpand, mobileMenuOpen, closeMobileMenu } = useSidebar();
  const isVertical = orientation === 'vertical';
  const isHorizontal = orientation === 'horizontal';
  const isMdUp = viewportWidth >= 1600;
  const isCompact = isMdUp && isVertical && variant === 'sm' && !hoverExpand;
  const showLabels = isVertical && (
    !isMdUp || variant === 'lg' || (variant === 'sm' && hoverExpand)
  );

  // Function to check if a menu item is active based on current URL
  const isItemActive = (item) => {
    const currentPath = location.pathname;

    // Match item link directly or by prefix (for index pages like /email)
    if (item.link) {
      // Special-case: Inbox should only be active on exact '/email'
      if (item.link === '/email/inbox') {
        return currentPath === '/email/inbox';
      }
      if (currentPath === item.link) return true;
      // Treat links ending with trailing slash equivalently
      const normalized = item.link.endsWith('/') ? item.link.slice(0, -1) : item.link;
      if (currentPath.startsWith(normalized + '/')) return true;
    }

    // Check if any child item matches current path (supports prefix rules below)
    if (item.children) {
      return item.children.some((child) => isChildActive(child));
    }

    return false;
  };

  // Function to check if a child item is active
  const isChildActive = (child) => {
    const currentPath = location.pathname;
    if (!child.link) return false;

    // Special handling: Email Details should be active for /email/:id
    if (child.link === '/email/Email_Details/:id') {
      return currentPath.startsWith('/email/Email_Details') && currentPath !== '/email';
    }

    // Default: exact or prefix match (so parent/section stays active on subpaths)
    if (currentPath === child.link) return true;
    const normalized = child.link.endsWith('/') ? child.link.slice(0, -1) : child.link;
    return currentPath.startsWith(normalized + '/');
  };

  // Enhanced overflow detection for horizontal layout
  useEffect(() => {
    if (isHorizontal && navRef.current) {
      const calculateOverflow = () => {
        const navWidth = navRef.current.offsetWidth;
        const padding = 32;
        const spacing = 8;
        const moreButtonWidth = 120;
        const availableWidth = navWidth - padding - moreButtonWidth;

        let totalWidth = 0;
        let visibleCount = 0;

        sidebarData.sidebar.forEach((item, index) => {
          const estimatedWidth = item.label.length * 8 + 80;
          const itemWithSpacing = totalWidth > 0 ? estimatedWidth + spacing : estimatedWidth;

          if (totalWidth + itemWithSpacing <= availableWidth) {
            totalWidth += itemWithSpacing;
            visibleCount++;
          }
        });

        // Ensure at least 2 items are visible, and if all fit, show all
        const minVisible = Math.min(2, sidebarData.sidebar.length);
        const maxVisible = Math.max(minVisible, visibleCount);
        const finalVisible = maxVisible >= sidebarData.sidebar.length ? sidebarData.sidebar.length : maxVisible;

        setVisibleItems(sidebarData.sidebar.slice(0, finalVisible));
        setHiddenItems(sidebarData.sidebar.slice(finalVisible));
      };

      calculateOverflow();

      // Recalculate on window resize
      const handleResize = () => calculateOverflow();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [isHorizontal, viewportWidth]);

  const getMenuItemClasses = (isActive, isOpen) => {
    const isDarkSidebar = sidebarStyle === 'dark';
    const isGlassSidebar = sidebarStyle === 'glass';

    // 🟢 Active / Open State
    if (isActive || isOpen) {
      if (isDarkSidebar) {
        return 'dark:text-white text-gray-900';
      }
      if (isGlassSidebar) {
        return 'dark:text-white text-gray-900';
      }
      // Light sidebar active
      return 'text-gray-900 dark:text-white';
    }

    // 🌑 Dark or Glass (non-active)
    if (isDarkSidebar || isGlassSidebar) {
      return 'text-white/80 hover:text-white';
    }

    // ⚪ Light sidebar (non-active)
    return 'text-white/80 hover:text-white';
  };

  // Helper function to get chevron classes based on sidebar style
  const getChevronClasses = (isActive, isOpen) => {
    const isDarkSidebar = sidebarStyle === 'dark';
    const isGlassSidebar = sidebarStyle === 'glass';

    if (isActive || isOpen) {
      return isDarkSidebar || isGlassSidebar ? 'text-white' : 'text-gray-900 dark:text-white';
    }
    if (isDarkSidebar || isGlassSidebar) {
      return 'text-white/90 group-hover:text-white';
    }
    return 'text-white/80 group-hover:text-white';
  };

  // Helper function to get submenu child classes based on sidebar style
  const getSubmenuChildClasses = (isChildActive) => {
    const isDarkSidebar = sidebarStyle === 'dark';
    const isGlassSidebar = sidebarStyle === 'glass';

    if (isChildActive) {
      return isDarkSidebar || isGlassSidebar ? "text-white" : "text-white";
    }
    if (isDarkSidebar || isGlassSidebar) {
      return "text-white/70 hover:text-white";
    }
    return "text-white/70 hover:text-white";
  };

  // Helper function to get submenu border classes
  const getSubmenuBorderClasses = () => {
    return sidebarStyle === 'dark' || sidebarStyle === 'glass' ? 'border-white/50' : 'border-gray-300';
  };

  // Helper function to get submenu child dot classes
  const getSubmenuChildDotClasses = (isActive) => {
    if (!isActive) return "bg-transparent";
    return sidebarStyle === 'glass' ? 'bg-white' : 'bg-gray-200';
  };

  const renderIcon = (iconName, isActive = false, context = 'default') => {
    const IconComponent = iconMap[iconName];
    if (!IconComponent) return null;

    // For More dropdown (white background) - Priority over horizontal check
    if (context === 'dropdown') {
      return (
        <IconComponent
          className={`w-5 h-5 transition-colors duration-200 ${isActive
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-gray-500 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400'
            }`}
        />
      );
    }

    // For horizontal navigation (top bar) - use white, turn primary on hover
    if (isHorizontal) {
      return (
        <IconComponent
          className={`w-5 h-5 transition-colors duration-200 ${isActive
              ? 'text-white'
              : 'text-white/80 group-hover:text-primary-300'
            }`}
        />
      );
    }

    // For vertical navigation - adapt to sidebar style
    const isDarkSidebar = sidebarStyle === 'dark';
    const isGlassSidebar = sidebarStyle === 'glass';
    return <IconComponent className={`${isCompact ? 'w-4 h-4' : 'w-5 h-5'
      } transition-colors duration-200 ${isActive
        ? isDarkSidebar || isGlassSidebar ? 'dark:text-white text-gray-900' : 'text-gray-900 dark:text-white'
        : isDarkSidebar || isGlassSidebar
          ? 'text-white/90 hover:text-white'
          : 'text-white/80 hover:text-white'
      }`} />;
  };

  const handleMenuClick = (itemId, hasChildren, link) => {
    if (hasChildren) {
      setOpenId(openId === itemId ? null : itemId);
    } else if (link) {
      if (!isMdUp) {
        close();
      }
      // Close dialog if onClose is provided (for mobile dialog)
      if (onClose) {
        onClose();
      }
    }
  };
  // Enable hover-based expand in vertical mode on md+ screens when variant is 'sm'
  const enableHoverExpand = isMdUp && isVertical && variant === 'sm'

  useEffect(() => {
    if (!enableHoverExpand && hoverExpand) {
      setHoverExpand(false)
    }
  }, [enableHoverExpand, hoverExpand])

  // Auto-open dropdown for active menu item on page load/refresh
  useEffect(() => {
    if (isVertical) {
      const activeItem = sidebarData.sidebar.find(item => isItemActive(item));
      if (activeItem && activeItem.children && activeItem.children.length > 0) {
        setOpenId(activeItem.id);
      }
    }
  }, [location.pathname, isVertical]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (!isHorizontal || isMdUp) return;

    const handleClickOutside = (event) => {
      if (mobileMenuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        closeMobileMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen, isHorizontal, isMdUp, closeMobileMenu])
  // Get background class based on sidebarStyle
  const getSidebarBgClass = () => {
    if (!isVertical) return '';
    if (sidebarStyle === 'dark') return 'bg-gray-800';
    if (sidebarStyle === 'glass')
      return 'bg-gradient-to-br from-primary-500  to-orange-400';
    return 'bg-primary-600';
  };

  // Sections for vertical sidebar, driven by `section` field in sidebar-data.json
  const verticalSections = [
    { title: 'Dashboard', key: 'Logistics' },
    { title: 'Apps', key: 'Apps' },
    { title: 'Pages', key: 'Pages' },
    { title: 'UI Components', key: 'UI Components' },
  ]

  const renderVerticalSection = (section) => {
    const items = sidebarData.sidebar.filter((item) => item.section === section.key)
    if (!items.length) return null

    return (
      <>
        {showLabels && (
          <li className={`px-4 pt-3 pb-2 text-[10px] uppercase tracking-widest font-bold ${sidebarStyle === 'dark' || sidebarStyle === 'glass' ? 'text-white/60' : 'text-white/60'}`}>
            {section.title}
          </li>
        )}

        {items.map((item) => {
          const hasChildren = item.children && item.children.length > 0
          const isOpen = openId === item.id
          const isActive = isItemActive(item)

          // Items WITHOUT children: simple link row
          if (!hasChildren) {
            return (
              <li key={item.id} className="relative z-10"
                ref={(el) => {
                  if (el) itemRefs.current[item.id] = el
                }}
              >
                <div className="group relative ">
                  {(isActive || isOpen) && (
                    <div className="absolute bg-gray-100 dark:bg-gray-900 ltr:rounded-l-3xl rtl:rounded-r-3xl z-0 ltr:left-1 rtl:right-1 h-full w-full">
                      <svg className="svg-corner absolute ltr:right-1 rtl:left-1 top-[-29px] ltr:rotate-[180deg] rtl:rotate-[-90deg] bottom-0 corner-slider-button-one text-gray-100 dark:text-gray-900" width="30" height="30" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
                      <svg className="svg-corner absolute ltr:right-1 rtl:left-1 bottom-[-30px] ltr:rotate-[90deg] corner-slider-button-one text-gray-100 dark:text-gray-900" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
                    </div>
                  )}

                  <Link
                    to={item.link}
                    className={`w-full flex relative z-10 items-center rounded-xl transition-all ${getMenuItemClasses(isActive, isOpen)} duration-200 ${showLabels
                        ? `relative justify-start gap-3 px-6 py-3`
                        : `justify-center ${isCompact ? 'p-3.5' : 'px-0 py-2'}`
                      }`}
                    onClick={() => {
                      setOpenId((v) => (v === item.id ? null : item.id))
                      requestAnimationFrame(() => {
                        try {
                          itemRefs.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                        } catch { }
                      })
                      // Close dialog if onClose is provided (for mobile dialog)
                      if (onClose && item.link) {
                        onClose();
                      }
                    }}
                    title={!showLabels ? item.label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <div className={`shrink-0 transition-transform duration-200 ${isActive || isOpen ? '' : ''}`}>
                      {renderIcon(item.icon, isActive || isOpen)}
                    </div>
                    {showLabels && (
                      <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                    )}
                  </Link>

                  {/* Tooltip when labels hidden */}
                  {!showLabels && (
                    <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg z-50">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                      {item.label}
                    </div>
                  )}
                </div>
              </li>
            )
          }

          // Items WITH children: expandable group
          return (
            <li key={item.id} className="relative"
              ref={(el) => {
                if (el) itemRefs.current[item.id] = el
              }}
            >
              <div className="group relative">
                {(isActive || isOpen) && (
                  <div className="absolute bg-gray-100 dark:bg-gray-900 ltr:rounded-l-3xl rtl:rounded-r-3xl z-0 ltr:left-1 rtl:right-1 h-full w-full">
                    <svg className="svg-corner absolute ltr:right-1 rtl:left-1 top-[-30px] ltr:rotate-[180deg] rtl:rotate-[-90deg] bottom-0 corner-slider-button-one text-gray-100 dark:text-gray-900" width="30" height="30" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
                    <svg className="svg-corner absolute ltr:right-1 rtl:left-1 bottom-[-30px] ltr:rotate-[90deg] corner-slider-button-one text-gray-100 dark:text-gray-900" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
                  </div>
                )}

                <button type="button"
                  className={`w-full flex relative z-10 items-center rounded-xl transition-all ${getMenuItemClasses(isActive, isOpen)} duration-200 ${showLabels
                      ? `relative justify-start gap-3 px-6 py-3`
                      : `justify-center ${isCompact ? 'p-3.5' : 'px-0 py-2'}`
                    }`}
                  onClick={() => {
                    setOpenId((v) => (v === item.id ? null : item.id))
                    requestAnimationFrame(() => {
                      try {
                        itemRefs.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                      } catch { }
                    })
                  }}
                  title={!showLabels ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <div className={`shrink-0 transition-transform duration-200 ${isActive || isOpen ? '' : ''}`}>
                    {renderIcon(item.icon, isActive || isOpen)}
                  </div>
                  {showLabels && (
                    <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                  )}
                  {showLabels && item.children?.length ? (
                    <FiChevronDown
                      className={`ltr:ml-auto rtl:mr-auto transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : 'rotate-0'
                        } ${getChevronClasses(isActive, isOpen)}`}
                    />
                  ) : null}
                </button>

                {/* Tooltip when labels hidden */}
                {!showLabels && (
                  <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg z-50">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                    {item.label}
                  </div>
                )}
              </div>

              {/* Submenu for children */}
              {hasChildren && !isCompact && (
                <div className="overflow-hidden transition-all duration-300 ease-in-out"
                  ref={(el) => (submenuRefs.current[item.id] = el)}
                  style={{
                    maxHeight: isOpen
                      ? `${submenuRefs.current[item.id]?.scrollHeight}px`
                      : '0px',
                  }}
                >
                  <ul>
                    {(() => {
                      const activeIndex = Array.isArray(item.children)
                        ? item.children.findIndex((ch) => isChildActive(ch))
                        : -1

                      return item.children.map((child, idx) => (
                        <li key={child.id}
                          className={`relative ltr:pl-5 rtl:pr-5 py-1 transition-all duration-300 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                            }`}
                          style={{
                            transitionDelay: isOpen
                              ? `${Math.min(idx * 50, 250)}ms`
                              : '0ms',
                          }}
                        >
                          <Link
                            to={child.link || '#'}
                            aria-selected={isChildActive(child)}
                            className={`w-full text-left flex items-center gap-2 rounded-lg text-sm font-medium transition-all duration-200 px-3 py-1 ${getSubmenuChildClasses(
                              isChildActive(child)
                            )}`}
                            onClick={() => {
                              if (!isMdUp) close()
                              // Close dialog if onClose is provided (for mobile dialog)
                              if (onClose) {
                                onClose();
                              }
                            }}
                          >
                            <span
                              className={`inline-flex w-3 h-3 rounded-full border items-center justify-center ${getSubmenuBorderClasses()}`}
                            >
                              <span
                                className={`block w-1.5 h-1.5 rounded-full ${getSubmenuChildDotClasses(
                                  isChildActive(child)
                                )}`}
                              ></span>
                            </span>
                            {child.label}
                          </Link>
                        </li>
                      ))
                    })()}
                  </ul>
                </div>
              )}
            </li>
          )
        })}
      </>
    )
  }

  return (
    <div className={`${isVertical ? `h-screen flex flex-col overflow-hidden border-gray-200 dark:border-gray-700 ${getSidebarBgClass()}` : 'w-full'} select-none`}
      onMouseEnter={() => enableHoverExpand && setHoverExpand(true)}
      onMouseLeave={() => enableHoverExpand && setHoverExpand(false)}>

      {/* Fixed Logo Header */}
      {isVertical && (
        <Link to="/dashboard/logistics" className="relative h-18 flex items-center justify-center flex-shrink-0 cursor-pointer">
          {isMdUp ? (
            <>
              <img src={sidebarStyle === 'dark' || sidebarStyle === 'glass' ? logo_light : logo_light} alt="logo"
                className={`transition-all ${sidebarStyle === 'glass' && " "} duration-300 ease-out ${variant === 'lg' || hoverExpand ? 'opacity-100 scale-100 w-48' : 'opacity-0 scale-95 w-48'}`}
              />
              <img src={logo_sm} alt="logo-compact"
                className={`absolute inset-0 ${sidebarStyle === 'glass' && ""} m-auto h-9 transition-all duration-300 ease-out ${variant === 'lg' || hoverExpand ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
              />
            </>
          ) : (
            <img src={sidebarStyle === 'dark' || sidebarStyle === 'glass' ? logo_light : logo_light}
              alt="logo-compact" className={`${sidebarStyle === 'glass' && ""} h-9`}
            />
          )}
        </Link>
      )}

      {/* Navigation Menu */}
      <nav className={`${isVertical ? 'flex-1 overflow-hidden' : ''} ${isHorizontal && isMdUp ? 'max-w-screen-2xl mx-auto' : ''}`} ref={navRef}>
        {isHorizontal ? (
          isMdUp ? (
            <ul className="flex gap-2 py-2">
              {/* Visible Items */}
              {(visibleItems.length > 0 ? visibleItems : sidebarData.sidebar).map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isOpen = openId === item.id;
                const isActive = isItemActive(item);

                return (
                  <li key={item.id} className="relative group">
                    {/* Main Menu Item */}
                    <div
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-all duration-200 ${isActive
                        ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                        : 'text-white/80 hover:bg-white/10 hover:text-primary-300 hover:shadow-md'
                        }`}
                      style={isActive ? { backgroundColor: `${sidebarColor}20` } : {}}
                      onClick={() => handleMenuClick(item.id, hasChildren, item.link)}
                      onMouseEnter={() => hasChildren && setOpenId(item.id)}
                      onMouseLeave={() => hasChildren && setOpenId(null)}
                    >
                      <div className={`transition-transform duration-200 ${isActive ? '' : ''}`}>
                        {renderIcon(item.icon, isActive)}
                      </div>
                      {hasChildren ? (
                        <span className="font-semibold text-sm tracking-wide">{item.label}</span>
                      ) : (
                        <Link to={item.link} className="font-semibold text-sm tracking-wide transition-colors" onClick={() => { }}>
                          {item.label}
                        </Link>
                      )}
                      {hasChildren && (
                        <FiChevronDown className={`ltr:ml-1 rtl:mr-1 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : "rotate-0"}`} />
                      )}
                    </div>

                    {/* Enhanced Submenu */}
                    {hasChildren && (
                      <div
                        ref={(el) => (submenuRefs.current[item.id] = el)}
                        className={`absolute top-full ltr:left-0 rtl:right-0  bg-white dark:bg-gray-900 max-h-80 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 min-w-56 z-50 transition-all duration-300 ease-in-out transform backdrop-blur-sm ${isOpen
                          ? 'opacity-100 translate-y-0 scale-100'
                          : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
                          }`}
                        onMouseEnter={() => setOpenId(item.id)}
                        onMouseLeave={() => setOpenId(null)}
                      >
                        <SimpleBar style={{ maxHeight: '320px' }}>
                          <ul className="p-3 space-y-1">
                            {item.children.map((child) => {
                              const childActive = isChildActive(child);
                              return (
                                <li key={child.id} className="group">
                                  <Link
                                    to={child.link}
                                    className={`relative flex items-center gap-3 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${childActive
                                      ? 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 shadow-sm'
                                      : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                      }`}
                                    onClick={() => {
                                      // Keep dropdown open when child link is clicked on desktop
                                      // Only close on mobile devices
                                      if (!isMdUp) {
                                        close();
                                      }
                                    }}
                                  >
                                    <span className={`h-2 w-2 rounded-full transition-colors duration-200 ${isChildActive ? 'bg-primary-500/100' : 'bg-gray-300 dark:bg-gray-600 group-hover:bg-primary-400'
                                      }`}></span>
                                    <span className={`transition-transform duration-200 ${isChildActive ? '' : 'group-hover:translate-x-0.5'}`}>
                                      {child.label}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </SimpleBar>
                      </div>
                    )}
                  </li>
                );
              })}

              {/* Enhanced More Dropdown */}
              {hiddenItems.length > 0 && (
                <li className="relative">
                  {(() => {
                    const isMoreActive = hiddenItems.some(item => isItemActive(item));
                    return (
                      <div
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-all duration-200 ${isMoreActive || openId === 'more'
                          ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                          : 'text-white/80 hover:bg-white/10 hover:text-primary-300 hover:shadow-md'
                          }`}
                        onMouseEnter={() => setOpenId('more')}
                        onMouseLeave={() => setOpenId(null)}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                        <span className="font-semibold text-sm tracking-wide">More</span>
                        <FiChevronDown className={`ltr:ml-1 rtl:mr-1 transition-transform duration-300 ease-out ${openId === 'more' ? "rotate-180" : "rotate-0"}`} />
                      </div>
                    );
                  })()}

                  {/* Enhanced More Dropdown Menu */}
                  <div
                    className={`absolute top-full ltr:right-0 rtl:left-0  bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 min-w-64 z-50 transition-all duration-300 ease-in-out transform backdrop-blur-sm ${openId === 'more'
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
                      }`}
                    onMouseEnter={() => setOpenId('more')}
                    onMouseLeave={() => setOpenId(null)}
                  >

                    <ul className="p-3 space-y-1">
                      {hiddenItems.map((item) => {
                        const hasChildren = item.children && item.children.length > 0;
                        return (
                          <li key={item.id} className="relative group">
                            {(() => {
                              const itemActive = isItemActive(item);
                              return (
                                <div className={`flex items-center justify-between py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${itemActive
                                  ? 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 shadow-sm'
                                  : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                  }`}>
                                  <div className="flex items-center gap-3">
                                    <div className={`transition-transform duration-200  ${itemActive ? '' : ''}`}>
                                      {renderIcon(item.icon, itemActive, 'dropdown')}
                                    </div>
                                    {hasChildren ? (
                                      <span>{item.label}</span>
                                    ) : (
                                      <Link to={item.link}
                                        onClick={() => {
                                          // Keep dropdown open when child link is clicked on desktop
                                          // Only close on mobile devices
                                          if (!isMdUp) {
                                            close();
                                          }
                                        }}
                                      >
                                        {item.label}
                                      </Link>
                                    )}
                                  </div>
                                  {hasChildren && (
                                    <FiChevronDown className="w-4 h-4 transition-transform duration-300 ease-out rotate-[-90deg]" />
                                  )}
                                </div>
                              );
                            })()}

                            {/* Enhanced Responsive Nested Submenu */}
                            {hasChildren && (
                              <div className={`absolute right-full top-0 ltr:ml-1 rtl:mr-1 bg-white dark:bg-gray-900 max-h-80 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 min-w-48 z-[60] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out transform pointer-events-none group-hover:pointer-events-auto backdrop-blur-sm ${viewportWidth < 1024
                                ? 'right-full mr-1 -translate-x-2 group-hover:translate-x-0'
                                : 'right-full translate-x-2 group-hover:translate-x-0'
                                }`}>
                                <SimpleBar style={{ maxHeight: '320px' }}>
                                  <ul className="p-3 space-y-1">
                                    {item.children.map((child) => {
                                      const childActive = isChildActive(child);
                                      return (
                                        <li key={child.id} className="group">
                                          <Link to={child.link}
                                            className={`relative flex items-center gap-3 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${childActive
                                              ? 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 shadow-sm'
                                              : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                              }`}
                                            onClick={() => {
                                              // Keep dropdown open when child link is clicked on desktop
                                              // Only close on mobile devices
                                              if (!isMdUp) {
                                                close();
                                              }
                                            }}
                                          >
                                            <span className={`h-2 w-2 rounded-full transition-colors duration-200 ${childActive ? 'bg-primary-500/100' : 'bg-gray-300 dark:bg-gray-600 group-hover:bg-primary-400'
                                              }`}></span>
                                            <span className={`transition-transform duration-200 ${childActive ? '' : 'group-hover:translate-x-0.5'}`}>
                                              {child.label}
                                            </span>
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </SimpleBar>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              )}
            </ul>
          ) : (
            /* Mobile Menu Dropdown */
            <div ref={mobileMenuRef} className="relative w-full">
              <div
                className={`fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full  mx-auto z-[100] transition-all duration-300 ease-in-out transformrm ${mobileMenuOpen
                  ? 'opacity-100 translate-y-0 '
                  : 'opacity-0 -translate-y-4 pointer-events-none'
                  }`}
              >
                <SimpleBar style={{ maxHeight: '70vh' }}>
                  <ul className="p-3 space-y-1">
                    {sidebarData.sidebar.map((item) => {
                      const hasChildren = item.children && item.children.length > 0;
                      const isActive = isItemActive(item);
                      const isOpen = openId === item.id;

                      return (
                        <li key={item.id} className="relative">
                          <div
                            className={`flex items-center justify-between py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${isActive
                              ? 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 shadow-sm'
                              : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                              }`}
                            onClick={() => {
                              if (hasChildren) {
                                setOpenId(openId === item.id ? null : item.id);
                              } else if (item.link) {
                                closeMobileMenu();
                              }
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`transition-transform duration-200 ${isActive ? '' : ''}`}>
                                {renderIcon(item.icon, isActive, 'dropdown')}
                              </div>
                              {hasChildren ? (
                                <span>{item.label}</span>
                              ) : (
                                <Link to={item.link} onClick={closeMobileMenu}>
                                  {item.label}
                                </Link>
                              )}
                            </div>
                            {hasChildren && (
                              <FiChevronDown className={`w-4 h-4 transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}/>
                            )}
                          </div>

                          {/* Submenu */}
                          {hasChildren && (
                            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                              <ul className="ltr:pl-4 rtl:pr-4 mt-1 space-y-1">
                                {item.children.map((child) => {
                                  const childActive = isChildActive(child);
                                  return (
                                    <li key={child.id}>
                                      <Link to={child.link}
                                        className={`flex items-center gap-3 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${childActive
                                          ? 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300 shadow-sm'
                                          : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                          }`}
                                        onClick={closeMobileMenu}
                                      >
                                        <span
                                          className={`h-2 w-2 rounded-full transition-colors duration-200 ${childActive
                                            ? 'bg-primary-500'
                                            : 'bg-gray-300 dark:bg-gray-600'
                                            }`}
                                        ></span>
                                        <span>{child.label}</span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </SimpleBar>
              </div>
            </div>
          )
        ) : (
          <SimpleBar style={{ maxHeight: '100%' }} className="h-full">
            <ul className={`space-y-2 ltr:pl-3 rtl:pr-3 ${isCompact && 'mt-5'}`}>
              {verticalSections.map((section) => (
                <React.Fragment key={section.key}>
                  {renderVerticalSection(section)}
                </React.Fragment>
              ))}
            </ul>
          </SimpleBar>
        )}
      </nav>
    </div>
  );
}
