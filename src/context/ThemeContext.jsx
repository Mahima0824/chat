import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
// Context create
const ThemeContext = createContext()
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark")
  const [mounted, setMounted] = useState(false)
  const styleId = "theme-transition-styles"
  // ---- animation helpers ----
  const getPositionCoords = (position) => {
    switch (position) {
      case "top-left": return { cx: "0", cy: "0" }
      case "top-right": return { cx: "40", cy: "0" }
      case "bottom-left": return { cx: "0", cy: "40" }
      case "bottom-right": return { cx: "40", cy: "40" }
      default: return null
    }
  }
  const generateSVG = (variant, start) => {
    if (start === "center") return
    const pos = getPositionCoords(start)
    if (!pos) return ""
    const { cx, cy } = pos
    if (variant === "circle") {
      return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="${cx}" cy="${cy}" r="20" fill="black"/></svg>`
    }
    if (variant === "circle-blur") {
      return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="${cx}" cy="${cy}" r="18" fill="black" filter="url(%23blur)"/></svg>`
    }
    return ""
  }
  const getTransformOrigin = (start, end) => {
    switch (start) {
      case "top-left": return "top left"
      case "top-right": return "top right"
      case "bottom-left": return "bottom left"
      case "bottom-right": return "bottom right"
      default: return "center"
    }
  }
  const createAnimation = (variant, start, end, url = "") => {
    const svg = generateSVG(variant, start)
    const transformOrigin = getTransformOrigin(start, end)
    return {
      name: `${variant}-${start}`,
      css: `
        ::view-transition-group(root) {
          animation-timing-function: var(--expo-out);
        }
        ::view-transition-new(root) {
          mask: url('${svg}') ${start.replace("-", " ")} / 0 no-repeat;
          animation: scale-${start} 1.2s both;
          transform-origin: ${transformOrigin};
        }
        ::view-transition-old(root),
        .dark::view-transition-old(root) {
          animation: scale-${start} 1.2s both;
          transform-origin: ${transformOrigin};
          z-index: -1;
        }
        @keyframes scale-${start} {
          from {
            mask-size: 0;
          }
          to {
            mask-size: 350vmax;
          }
        }
      `,
    }
  }
  const updateStyles = useCallback((css) => {
    let styleElement = document.getElementById(styleId)
    if (!styleElement) {
      styleElement = document.createElement("style")
      styleElement.id = styleId
      document.head.appendChild(styleElement)
    }
    styleElement.textContent = css
  }, [])
  // ---- normal theme mount ----
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark"
    setTheme(savedTheme)
    document.documentElement.classList.toggle("dark", savedTheme === "dark")
    setMounted(true)
  }, [])

  // Apply theme immediately on mount (before React renders)
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark"
    document.documentElement.classList.toggle("dark", savedTheme === "dark")
  }, [])
  const toggleTheme = (variant = "circle-blur", start = "top-left", end = "top-right", url = "") => {
    const animation = createAnimation(variant, start, end, url)
    updateStyles(animation.css)
    const switchTheme = () => {
      const newTheme = theme === "light" ? "dark" : "light"
      setTheme(newTheme)
      localStorage.setItem("theme", newTheme)
      document.documentElement.classList.toggle("dark", newTheme === "dark")
    }
    if (!document.startViewTransition) {
      switchTheme()
      return
    }
    document.startViewTransition(switchTheme)
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
export default ThemeContext;