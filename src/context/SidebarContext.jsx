import { createContext } from "react";
import { useContext, useMemo, useState, useCallback, useEffect } from "react";

const SidebarContext = createContext(null);

export const SidebarProvider = ({ children }) => {
  const initialVW = typeof window !== 'undefined' ? window.innerWidth : 0;
  const [isOpen, setIsOpen] = useState(initialVW >= 768);
  const [orientation, setOrientation] = useState("vertical");
  const [mode, setMode] = useState("lg");
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lgBreakpoint = 1024;

  const [hoverExpand, setHoverExpand] = useState(false);
  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);
  const openMobileMenu = useCallback(() => setMobileMenuOpen(true), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((v) => !v), []);

  const isDesktop = useMemo(() => viewportWidth >= lgBreakpoint, [viewportWidth]);
  const autoVariant = isDesktop ? "lg" : "sm";
  const variant = mode === "auto" ? autoVariant : mode;

  const value = useMemo(
    () => ({
      // state
      isOpen,
      orientation,
      mode,
      variant,
      viewportWidth,
      isDesktop,
      hoverExpand,
      mobileMenuOpen,
      // actions
      open,
      close,
      toggle,
      setOrientation,
      setMode,
      setHoverExpand,
      openMobileMenu,
      closeMobileMenu,
      toggleMobileMenu,
    }),
    [isOpen, orientation, mode, variant, viewportWidth, isDesktop, hoverExpand, mobileMenuOpen, open, close, toggle, openMobileMenu, closeMobileMenu, toggleMobileMenu]
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
};

export const useSidebar = () => {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    // Fallback to avoid invalid hook call crashes if provider isn't mounted yet
    if (typeof console !== 'undefined') {
      // eslint-disable-next-line no-console
      console.warn('useSidebar called without provider. Using fallback values.');
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 0;
    return {
      // state
      isOpen: vw >= 768,
      orientation: 'vertical',
      mode: 'auto',
      variant: vw >= 1024 ? 'lg' : 'sm',
      viewportWidth: vw,
      isDesktop: vw >= 1024,
      hoverExpand: false,
      mobileMenuOpen: false,
      // actions (no-ops)
      open: () => { },
      close: () => { },
      toggle: () => { },
      setOrientation: () => { },
      setMode: () => { },
      setHoverExpand: () => { },
      openMobileMenu: () => { },
      closeMobileMenu: () => { },
      toggleMobileMenu: () => { },
    };
  }
  return ctx;
};

export default SidebarContext;