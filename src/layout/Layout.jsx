import React, { Fragment, useEffect, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import { useSidebar } from '../context/SidebarContext';
import { Dialog, Transition } from '@headlessui/react';
import useScrollToTop from '../hooks/useScrollToTop';

const Layout = () => {
    useScrollToTop()
    const { isOpen, variant, orientation, mode, setMode, setOrientation, toggle, hoverExpand, viewportWidth, close, open, mobileMenuOpen, closeMobileMenu } = useSidebar()

    const [isScrolled, setIsScrolled] = useState(false)
    const isVertical = orientation === 'vertical'
    const isHorizontal = orientation === 'horizontal'
    const isMdUp = viewportWidth >= 1600

    // Sidebar container here is only positional; visual styles are applied inside Sidebar component
    const sidebarBase = 'fixed z-40 transition-all  duration-300 bg-transparent ease-in-out'
    const verticalIsLgNow = isMdUp && isVertical && isOpen && (variant === 'lg' || (variant === 'sm' && hoverExpand))
    const verticalWidthCls = isMdUp
        ? (verticalIsLgNow ? 'w-72' : (variant === 'lg' ? 'w-72' : 'w-20'))
        : 'w-72'
    const sidebarVerticalCls = `${sidebarBase} top-0   bottom-0 ltr:left-0 rtl:right-0 ${verticalWidthCls} ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
    const sidebarHorizontalCls = `sticky z-40 top-0 px-3 ltr:left-0 rtl:right-0 transition-colors duration-300 ${isScrolled
            ? 'bg-primary-800 backdrop-blur-md shadow-sm'
            : 'dark:bg-gray-900/20 bg-white/5'
        } ${isOpen ? 'translate-y-0' : '-translate-y-full'}`

    const contentTopPadCls = isMdUp
        ? (isVertical ? 'pt-16' : (isOpen ? (variant === 'lg' ? 'pt-28' : 'pt-28') : 'pt-16'))
        : 'pt-16'

    const contentLeftPadCls = isMdUp && isVertical && isOpen
        ? (verticalIsLgNow ? 'ltr:pl-72 rtl:pr-72' : (variant === 'lg' ? 'ltr:pl-72 rtl:pr-72' : 'ltr:pl-20 rtl:pr-20'))
        : 'ltr:pl-0 rtl:pr-0'


    useEffect(() => {
        if (isMdUp && isVertical && !isOpen) {
            open()
            return
        }
        if (!isMdUp && isVertical && isOpen) {
            close()
            return
        }
        if (!isMdUp && !isVertical && !isOpen) {
            open()
            return
        }

    }, [isMdUp, isVertical, close, isVertical, open])

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY > 10
            if (scrolled !== isScrolled) {
                setIsScrolled(scrolled)
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [isScrolled])

    return (
        <div className='w-full relative z-10 '>
            {isHorizontal &&
                <>
                    <div className='absolute z-0 top-0 left-0 w-full h-64 bg-primary-800 backdrop-blur'></div>
                </>
            }
        
            {/* Sidebar */}
            {isVertical ? (
                isMdUp ? (
                    <div className={sidebarVerticalCls} >
                        <Sidebar />
                    </div>
                ) : (
                    <Transition show={isOpen} as={Fragment}>
                        <Dialog as="div" className="relative z-50" onClose={close}>
                            {/* Overlay */}
                            <Transition.Child as={Fragment} enter="transition-opacity ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="transition-opacity ease-in duration-150" leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0" />
                            </Transition.Child>

                            <div className="fixed inset-0 overflow-hidden">
                                <div className="absolute inset-y-0 ltr:left-0 rtl:right-0 flex max-w-full">
                                    <Transition.Child as={Fragment} enter="transform transition ease-in-out duration-300" enterFrom="ltr:-translate-x-full rtl:translate-x-full" enterTo="translate-x-0" leave="transform transition ease-in-out duration-200" leaveFrom="translate-x-0" leaveTo="ltr:-translate-x-full rtl:translate-x-full">
                                        <Dialog.Panel className="w-72 h-full shadow-xl">
                                            <Sidebar onClose={close} />
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                )
            ) : (
                <>
                    {/* Overlay for mobile menu */}
                    {!isMdUp && mobileMenuOpen && (
                        <div 
                            className="fixed inset-0 bg-gray-900/40 z-40 transition-opacity duration-200"
                            onClick={closeMobileMenu}
                        />
                    )}
                    <div className={sidebarHorizontalCls}>
                        <Sidebar />
                    </div>
                </>
            )}
            <div className='z-10 relative  dark:bg-gray-900 bg-gray-100'>
            <div
                className={`h-16  z-50 transition-all duration-300 ease-in-out ${isMdUp || !isVertical
                    ? (isVertical
                        ? (isOpen ? (verticalIsLgNow ? 'ltr:ml-72 rtl:mr-72 fixed top-0 left-4 right-4' : (variant === 'lg' ? 'ltr:ml-72 rtl:mr-72 fixed top-0 left-4 right-4' : 'ltr:ml-20 rtl:mr-20 fixed top-0 left-4 right-4')) : 'fixed top-0 left-4 right-4')
                        : ' xl:relative sticky w-full top-0 bg-primary-800')
                    : 'fixed top-0 left-1 sm:left-4 right-1 sm:right-4'
                    }`}
            >
                <div className="w-full h-full">
                    <Header />
                </div>
            </div>
            {/* Main content */}
            <div className={`${isHorizontal ? 'max-w-screen-2xl mx-auto xl:pt-0 ' : `${contentTopPadCls} ${contentLeftPadCls}`} relative z-10  flex flex-col min-h-screen flex-1 transition-all duration-300 `}>
                <main className={`flex-1 flex flex-col`}>
                    <div className={`flex-1 ${isHorizontal ? 'mt-4 mx-2' : 'mx-2 mb-0'} px-2 sm:px-4 pt-2`}>
                        <Outlet />
                    </div>
                    <div className="mt-auto">
                        <Footer />
                    </div>
                </main>
            </div>
            </div>

          
        </div>
    )
}

export default Layout;
