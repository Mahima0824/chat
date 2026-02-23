import React, { useEffect, useMemo, useState } from 'react';
import SimpleBar from 'simplebar-react';
import { FiSearch } from 'react-icons/fi';
import DropDown from '../../components/ui/DropDown';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';

// Map of label -> module path for dynamic import
const PACKS = [
  { key: 'fi', label: 'Feather (fi)', path: 'react-icons/fi' },
  { key: 'fa', label: 'FontAwesome (fa)', path: 'react-icons/fa' },
  { key: 'md', label: 'Material Design (md)', path: 'react-icons/md' },
  { key: 'ai', label: 'Ant Design (ai)', path: 'react-icons/ai' },
  { key: 'bi', label: 'Bootstrap (bi)', path: 'react-icons/bi' },
  { key: 'bs', label: 'Boxicons (bs)', path: 'react-icons/bs' },
  { key: 'cg', label: 'css.gg (cg)', path: 'react-icons/cg' },
  { key: 'hi', label: 'Heroicons (hi)', path: 'react-icons/hi' },
  { key: 'io', label: 'Ionicons v4 (io)', path: 'react-icons/io' },
  { key: 'io5', label: 'Ionicons v5 (io5)', path: 'react-icons/io5' },
  { key: 'ri', label: 'Remix (ri)', path: 'react-icons/ri' },
  { key: 'si', label: 'Simple Icons (si)', path: 'react-icons/si' },
  { key: 'tb', label: 'Tabler (tb)', path: 'react-icons/tb' },
  { key: 'ti', label: 'Typicons (ti)', path: 'react-icons/ti' },
  { key: 'vsc', label: 'VSCode (vsc)', path: 'react-icons/vsc' },
]

// Use explicit dynamic imports so Vite can pre-bundle these modules
const LOADERS = {
  'react-icons/fi': () => import('react-icons/fi'),
  'react-icons/fa': () => import('react-icons/fa'),
  'react-icons/md': () => import('react-icons/md'),
  'react-icons/ai': () => import('react-icons/ai'),
  'react-icons/bi': () => import('react-icons/bi'),
  'react-icons/bs': () => import('react-icons/bs'),
  'react-icons/cg': () => import('react-icons/cg'),
  'react-icons/hi': () => import('react-icons/hi'),
  'react-icons/io': () => import('react-icons/io'),
  'react-icons/io5': () => import('react-icons/io5'),
  'react-icons/ri': () => import('react-icons/ri'),
  'react-icons/si': () => import('react-icons/si'),
  'react-icons/tb': () => import('react-icons/tb'),
  'react-icons/ti': () => import('react-icons/ti'),
  'react-icons/vsc': () => import('react-icons/vsc'),
}

const Icons = () => {
  const [pack, setPack] = useState(PACKS[0])
  const [icons, setIcons] = useState({})
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState('')
  const [toast, setToast] = useState({ show: false, text: '' })
  const [preview, setPreview] = useState({ size: 28, color: '' })

  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        setLoading(true)
        const loader = LOADERS[pack.path]
        if (!loader) throw new Error(`No loader for ${pack.path}`)
        const mod = await loader()
        if (!mounted) return
        setIcons(mod)
      } catch (err) {
        console.error('Failed to load icon pack', pack, err)
        if (mounted) setIcons({})
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [pack])

  const list = useMemo(() => {
    const items = Object.entries(icons)
      .filter(([name, Comp]) => typeof Comp === 'function')
      .map(([name, Comp]) => ({ name, Comp }))
    if (!q.trim()) return items
    const term = q.toLowerCase()
    return items.filter(it => it.name.toLowerCase().includes(term))
  }, [icons, q])

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      setToast({ show: true, text })
      setTimeout(() => { setCopied(''); setToast({ show: false, text: '' }) }, 1400)
    } catch { }
  }

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      <div className="grid md:grid-cols-12 gap-4 sm:gap-6">
        {/* Left control panel */}
        <div className="md:col-span-4 lg:col-span-3">
          <Card className='h-full'>
            <div className="space-y-5">
              <div>
                <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Icon Pack</div>
                {(() => {
                  const items = PACKS.map(p => ({ label: p.label, value: p.key }))
                  const selectedItem = items.find(i => i.value === pack.key) || items[0]
                  return (
                    <DropDown className="w-full" items={items} selectedItem={selectedItem} placeholder="Icon pack" block variant='soft'
                      onSelect={(item) => item && setPack(PACKS.find(p => p.key === item.value) || PACKS[0])}
                    />
                  )
                })()}
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">Search</div>
                <div className="relative">
                  <Input value={q} onChange={(e) => setQ(e.target.value)} leadingIcon={<FiSearch />} placeholder="Search icons..." fullWidth className="" />
                </div>
                <div className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">{loading ? 'Searching…' : `${list.length.toLocaleString()} matches`}</div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Preview Size</span>
                    <span className="text-[11px] text-gray-600 dark:text-gray-300">{preview.size}px</span>
                  </div>
                  <input type="range" min="16" max="64" step="1"
                    value={preview.size}
                    onChange={(e) => setPreview(p => ({ ...p, size: Number(e.target.value) }))}
                    className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-200 hover:[&::-webkit-slider-thumb]:scale-110"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Color</span>
                    <span className="text-[11px] text-gray-600 dark:text-gray-300">{preview.color || '#4b5563'}</span>
                  </div>
                  <div className="relative group inline-flex">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-800 rounded-lg -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                    <input type="color" value={preview.color || '#4b5563'} onChange={(e) => setPreview(p => ({ ...p, color: e.target.value }))} title="Icon color"
                      className="h-10 w-10 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right results area */}
        <div className="md:col-span-8 lg:col-span-9">
          <Card>
            <div className="sticky top-0 z-10 -mx-4 px-4 pt-2 pb-3backdrop-blur supports-[backdrop-filter]:backdrop-blur ">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Results</div>
                  <div className="text-sm text-gray-700 dark:text-gray-200">{loading ? 'Loading icons…' : `${list.length.toLocaleString()} icons`}</div>
                </div>
              </div>
            </div>

            <div className="h-[70vh] mt-3">
              <SimpleBar className="h-full">
                <div className="grid xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {loading && (
                    <div className="col-span-full flex items-center justify-center py-16">
                      <Spinner type="dual-ring" size="lg" color="primary" showLabel label="Loading icons…" />
                    </div>
                  )}

                  {!loading && list.map(({ name, Comp }) => {
                    const importLine = `import { ${name} } from '${pack.path}'`
                    const jsxLine = `<${name} size={${preview.size}}${preview.color ? ` color=\"${preview.color}\"` : ''} />`
                    return (
                      <div key={name} className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 hover:border-primary-300 dark:hover:border-primary-700 transition-shadow shadow-sm hover:shadow-md">
                        <div className="p-4">
                          <div className="flex items-center justify-center h-16">
                            <Comp style={{ color: preview.color || undefined }} className="text-gray-700 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors" size={preview.size} />
                          </div>
                        </div>
                        <div className="px-4 pb-3">
                          <div className="truncate text-xs text-gray-700 dark:text-gray-300" title={name}>{name}</div>
                        </div>

                        {/* Hover actions */}
                        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <button onClick={() => copy(importLine)} className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 hover:border-primary-300">Copy import</button>
                            <button onClick={() => copy(jsxLine)} className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 hover:border-primary-300">Copy JSX</button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </SimpleBar>
            </div>

            {/* Toast */}
            {toast.show && (
              <div className="pointer-events-none absolute top-3 ltr:right-3 rtl:left-3 bg-gray-900/90 text-white text-xs px-3 py-2 rounded-lg shadow-lg border border-white/10 animate-in fade-in zoom-in duration-150">
                Copied!
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Icons;