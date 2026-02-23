import React, { useState } from 'react';
import { FiPlus, FiDownload, FiBox, FiPackage, FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiSearch, FiTag, FiLayers, FiClock, FiTruck, FiRefreshCw, FiDollarSign, FiActivity, FiHash } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badges from '../../components/ui/Badges';
import Progress from '../../components/ui/Progress';
import DataTable from '../../components/tables/DataTable';
import BasicTables from '../../components/tables/BasicTables';
import Modal from '../../components/ui/Modal';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import CountUp from 'react-countup';
import DropDown from '../../components/ui/DropDown';
import ChartTooltip from '../dashboard/ChartTooltip';

const Inventory = () => {
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    category: 'Electronics',
    quantity: '',
    reorderPoint: '',
    unitPrice: '',
    supplier: '',
    location: '',
    notes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const [errors, setErrors] = useState({});

  const handleAddItem = () => {
    const newErrors = {};
    if (!formData.sku) newErrors.sku = 'SKU is required';
    if (!formData.name) newErrors.name = 'Item name is required';
    if (!formData.quantity) newErrors.quantity = 'Quantity is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setAddItemOpen(false);
    setErrors({});
    
    // Reset form
    setFormData({
      sku: '',
      name: '',
      category: 'Electronics',
      quantity: '',
      reorderPoint: '',
      unitPrice: '',
      supplier: '',
      location: '',
      notes: ''
    });
  };
  // Mock KPI data
  const kpis = [
    {
      title: 'Total Items',
      value: '12,480',
      change: '+3.1%',
      positive: true,
      icon: <FiBox className="w-5 h-5" />,
      progress: 72,
      chart: [
        { name: 'Mon', v: 40 },
        { name: 'Tue', v: 45 },
        { name: 'Wed', v: 50 },
        { name: 'Thu', v: 48 },
        { name: 'Fri', v: 55 },
        { name: 'Sat', v: 60 },
        { name: 'Sun', v: 62 }
      ]
    },
    {
      title: 'Low Stock',
      value: '148',
      change: '-1.8%',
      positive: false,
      icon: <FiAlertTriangle className="w-5 h-5" />,
      progress: 28,
      chart: [
        { name: 'Mon', v: 22 },
        { name: 'Tue', v: 24 },
        { name: 'Wed', v: 21 },
        { name: 'Thu', v: 20 },
        { name: 'Fri', v: 19 },
        { name: 'Sat', v: 18 },
        { name: 'Sun', v: 17 }
      ]
    },
    {
      title: 'Inbound',
      value: '1,204',
      change: '+12.4%',
      positive: true,
      icon: <FiTrendingUp className="w-5 h-5" />,
      progress: 64,
      chart: [
        { name: 'Mon', v: 80, stroke: 'var(--color-primary)' },
        { name: 'Tue', v: 85, stroke: 'var(--color-primary)' },
        { name: 'Wed', v: 70, stroke: 'var(--color-primary)' },
        { name: 'Thu', v: 90, stroke: 'var(--color-primary)' },
        { name: 'Fri', v: 110, stroke: 'var(--color-primary)' },
        { name: 'Sat', v: 120, stroke: 'var(--color-primary)' },
        { name: 'Sun', v: 125, stroke: 'var(--color-primary)' }
      ]
    },
    {
      title: 'Outbound',
      value: '1,036',
      change: '+6.7%',
      positive: true,
      icon: <FiTrendingDown className="w-5 h-5" />,
      progress: 58,
      chart: [
        { name: 'Mon', v: 70, stroke: 'var(--color-primary)' },
        { name: 'Tue', v: 72, stroke: 'var(--color-primary)' },
        { name: 'Wed', v: 68, stroke: 'var(--color-primary)' },
        { name: 'Thu', v: 74, stroke: 'var(--color-primary)' },
        { name: 'Fri', v: 88, stroke: 'var(--color-primary)' },
        { name: 'Sat', v: 92, stroke: 'var(--color-primary)' },
        { name: 'Sun', v: 96, stroke: 'var(--color-primary)' }
      ]
    }
  ]

  // Filters state (local, mock)
  const [search, setSearch] = React.useState('')
  const [category, setCategory] = React.useState('All')
  const [status, setStatus] = React.useState('All')

  // Inventory data (mock)
  const data = [
    { id: 1, item: 'Wireless Mouse', sku: 'EL-MSE-001', category: 'Electronics', stock: 320, reorder: 100, status: 'In Stock', inbound: 120, outbound: 80, updated: '2025-09-28' },
    { id: 2, item: 'Keyboard Pro', sku: 'EL-KBD-112', category: 'Electronics', stock: 88, reorder: 120, status: 'Low Stock', inbound: 50, outbound: 70, updated: '2025-09-27' },
    { id: 3, item: 'Running Shoes', sku: 'FS-SHO-909', category: 'Fashion', stock: 540, reorder: 200, status: 'In Stock', inbound: 230, outbound: 140, updated: '2025-09-29' },
    { id: 4, item: 'Cotton T-Shirt', sku: 'FS-TSH-245', category: 'Fashion', stock: 45, reorder: 80, status: 'Low Stock', inbound: 40, outbound: 60, updated: '2025-09-30' },
    { id: 5, item: 'Vitamin C 1000mg', sku: 'HL-VIT-501', category: 'Health', stock: 0, reorder: 50, status: 'Out of Stock', inbound: 0, outbound: 10, updated: '2025-09-24' },
    { id: 6, item: 'Eco Notebook', sku: 'ST-NBK-710', category: 'Stationery', stock: 260, reorder: 120, status: 'In Stock', inbound: 100, outbound: 60, updated: '2025-09-28' },
    { id: 7, item: 'Water Bottle 1L', sku: 'HL-WBT-333', category: 'Health', stock: 110, reorder: 80, status: 'In Stock', inbound: 40, outbound: 30, updated: '2025-09-26' },
    { id: 8, item: 'USB-C Cable 2m', sku: 'EL-CAB-203', category: 'Electronics', stock: 450, reorder: 150, status: 'In Stock', inbound: 200, outbound: 120, updated: '2025-09-29' },
    { id: 9, item: 'Bluetooth Headphones', sku: 'EL-HDP-445', category: 'Electronics', stock: 65, reorder: 100, status: 'Low Stock', inbound: 80, outbound: 95, updated: '2025-09-28' },
    { id: 10, item: 'Laptop Stand', sku: 'EL-STD-789', category: 'Electronics', stock: 180, reorder: 80, status: 'In Stock', inbound: 90, outbound: 45, updated: '2025-09-30' },
    { id: 11, item: 'Denim Jeans', sku: 'FS-JNS-334', category: 'Fashion', stock: 220, reorder: 150, status: 'In Stock', inbound: 180, outbound: 110, updated: '2025-09-27' },
    { id: 12, item: 'Sports Cap', sku: 'FS-CAP-567', category: 'Fashion', stock: 380, reorder: 120, status: 'In Stock', inbound: 150, outbound: 90, updated: '2025-09-29' },
    { id: 13, item: 'Leather Wallet', sku: 'FS-WLT-890', category: 'Fashion', stock: 42, reorder: 60, status: 'Low Stock', inbound: 50, outbound: 68, updated: '2025-09-26' },
    { id: 14, item: 'Protein Powder 1kg', sku: 'HL-PRO-112', category: 'Health', stock: 95, reorder: 80, status: 'In Stock', inbound: 60, outbound: 35, updated: '2025-09-28' },
    { id: 15, item: 'Yoga Mat', sku: 'HL-YOG-445', category: 'Health', stock: 0, reorder: 40, status: 'Out of Stock', inbound: 0, outbound: 15, updated: '2025-09-23' },
    { id: 16, item: 'Hand Sanitizer 500ml', sku: 'HL-SAN-678', category: 'Health', stock: 520, reorder: 200, status: 'In Stock', inbound: 300, outbound: 180, updated: '2025-09-30' },
    { id: 17, item: 'Ballpoint Pen Pack', sku: 'ST-PEN-223', category: 'Stationery', stock: 890, reorder: 300, status: 'In Stock', inbound: 400, outbound: 210, updated: '2025-09-29' },
    { id: 18, item: 'A4 Paper Ream', sku: 'ST-PPR-556', category: 'Stationery', stock: 340, reorder: 150, status: 'In Stock', inbound: 200, outbound: 110, updated: '2025-09-28' },
    { id: 19, item: 'Desk Organizer', sku: 'ST-ORG-889', category: 'Stationery', stock: 72, reorder: 100, status: 'Low Stock', inbound: 80, outbound: 88, updated: '2025-09-27' },
    { id: 20, item: 'Sticky Notes Set', sku: 'ST-STK-334', category: 'Stationery', stock: 410, reorder: 180, status: 'In Stock', inbound: 220, outbound: 130, updated: '2025-09-30' },
  ]

  // Apply simple client-side filtering
  const filtered = data.filter((row) => {
    const text = `${row.item} ${row.sku} ${row.category}`.toLowerCase()
    const matchesSearch = text.includes(search.toLowerCase())
    const matchesCategory = category === 'All' || row.category === category
    const matchesStatus = status === 'All' || row.status === status
    return matchesSearch && matchesCategory && matchesStatus
  })

  // Table columns
  const columns = [
    {
      header: 'Item',
      accessorKey: 'item',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 inline-flex items-center justify-center">
            <FiPackage />
          </div>
          <div>
            <div className="font-medium text-gray-900 dark:text-gray-100">{row.original.item}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">SKU: {row.original.sku}</div>
          </div>
        </div>
      )
    },
    { header: 'Category', accessorKey: 'category' },
    {
      header: 'Stock',
      accessorKey: 'stock',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span className="tabular-nums">{row.original.stock}</span>
          <Progress value={Math.min(100, (row.original.stock / Math.max(1, row.original.reorder * 2)) * 100)} max={100} color="primary" size="sm" className="w-24" />
        </div>
      )
    },
    { header: 'Reorder', accessorKey: 'reorder' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }) => (
        row.original.status === 'In Stock' ? (
          <Badges variant="soft" color="success">In Stock</Badges>
        ) : row.original.status === 'Low Stock' ? (
          <Badges variant="soft" color="warning">Low Stock</Badges>
        ) : (
          <Badges variant="soft" color="danger">Out of Stock</Badges>
        )
      )
    },
    { header: 'Inbound', accessorKey: 'inbound' },
    { header: 'Outbound', accessorKey: 'outbound' },
    { header: 'Last Updated', accessorKey: 'updated' },
  ]

  // Chart data
  const stockByCategory = [
    { name: 'Electronics', value: 4080 },
    { name: 'Fashion', value: 1800 },
    { name: 'Health', value: 110 },
    { name: 'Stationery', value: 260 }
  ]
  const pieColors = ['var(--color-primary)', 'var(--color-emerald-500)', 'var(--color-orange-500)', 'var(--color-purple-500)']
  const [activeCategory, setActiveCategory] = React.useState(0)
  const totalStockByCategory = stockByCategory.reduce((s, d) => s + d.value, 0)

  const flowData = [
    { name: 'Mon', inbound: 90, outbound: 70, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Tue', inbound: 110, outbound: 80, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Wed', inbound: 95, outbound: 74, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Thu', inbound: 120, outbound: 85, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Fri', inbound: 105, outbound: 90, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Sat', inbound: 98, outbound: 88, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' },
    { name: 'Sun', inbound: 115, outbound: 95, colorInbound: 'var(--color-primary)', colorOutbound: 'var(--color-amber-500)' }
  ]

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory</h1>
          <p className="text-gray-600 dark:text-gray-400">Track stock levels, inbound/outbound flow, and low-stock alerts</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="soft" color="primary" size="sm" leftIcon={<FiDownload />}>Export</Button>
          <Button color="primary" size="sm" leftIcon={<FiPlus />} onClick={() => setAddItemOpen(true)}>Add Item</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {kpis.map((k, idx) => (
          <Card key={idx} className="">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{k.title}</div>
                <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">
                  <CountUp 
                    end={parseInt(k.value.replace(/,/g, ''))} 
                    duration={2.5}
                    separator=","
                  />
                </div>
                <div className={`mt-1 inline-flex items-center text-xs ${k.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {k.positive ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />} {k.change}
                </div>
              </div>
              <div className="h-10 w-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 inline-flex items-center justify-center">
                {k.icon}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 items-center">
              <Progress value={k.progress} color="primary" variant="gradient" rounded="pill" />
              <div className="h-12">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={k.chart}>
                    <defs>
                      <linearGradient id={`inv-kpi-${idx}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Tooltip content={<ChartTooltip showIndicator={true}/>}/>
                    <Area type="monotone" dataKey="v" stroke="var(--color-primary)" strokeWidth={2} fill={`url(#inv-kpi-${idx})`} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Input type="search" placeholder="Search items, SKU..." variant="soft" color="primary" className="md:col-span-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Input type="select" placeholder="Category" variant="outline" color="primary"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { label: 'All', value: 'All' },
              { label: 'Electronics', value: 'Electronics' },
              { label: 'Fashion', value: 'Fashion' },
              { label: 'Health', value: 'Health' },
              { label: 'Stationery', value: 'Stationery' },
            ]}
            
            leadingIcon={<FiLayers />}
          />
          <Input type="select" placeholder="Status" variant="outline" color="primary"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { label: 'All', value: 'All' },
              { label: 'In Stock', value: 'In Stock' },
              { label: 'Low Stock', value: 'Low Stock' },
              { label: 'Out of Stock', value: 'Out of Stock' },
            ]}
            leadingIcon={<FiTag />}
          />
        </div>
      </Card>

      {/* Main Grid: Table + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <Card padding="p-0">
            <div className="p-4 border-b border-primary-500/50 dark:border-primary-900/30 flex flex-wrap gap-2 items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">Inventory Items</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Showing {filtered.length} results</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="soft" color="primary" leftIcon={<FiSearch />}>Advanced Search</Button>
              </div>
            </div>
            <div className="p-4">
              <DataTable
                data={filtered}
                columns={columns}
                enablePagination={true}
                pageSize={8}
                enableSorting={true}
                enableGlobalFilter={false}
                color="primary"
                variant="comfortable"
              />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
          <Card>
            <div className="flex flex-wrap gap-2 items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900 dark:text-white">Stock by Category</h4>
              <Badges variant="soft" color="primary" leftIcon={<FiLayers />}>Categories</Badges>
            </div>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    {pieColors.map((c, i) => (
                      <linearGradient key={i} id={`cat-grad-${i}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={c} stopOpacity={0.85} />
                        <stop offset="100%" stopColor={c} stopOpacity={0.55} />
                      </linearGradient>
                    ))}
                    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.15" />
                    </filter>
                  </defs>
                  {/* Main donut */}
                  <Pie
                    data={stockByCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={86}
                    paddingAngle={3}
                    strokeWidth={2}
                    activeIndex={activeCategory}
                  >
                    {stockByCategory.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={`url(#cat-grad-${index % pieColors.length})`} 
                        stroke={pieColors[index % pieColors.length]} 
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip showIndicator={true}/>}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="pb-2">
            <div className="flex flex-wrap gap-2 items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900 dark:text-white">Inbound vs Outbound</h4>
              <Badges variant="soft" color="info" leftIcon={<FiClock />}>Last 7 days</Badges>
            </div>
            <div className="h-55">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={flowData}>
                  <XAxis dataKey="name" tick={{ fill: 'currentColor' }} hide />
                  <YAxis tick={{ fill: 'currentColor' }} hide />
                  <Bar dataKey="inbound" fill="var(--color-primary)" radius={[6,6,0,0]} />
                  <Bar dataKey="outbound" fill="var(--color-amber-500)" radius={[6,6,0,0]} />
                  <Tooltip content={<ChartTooltip unitMap={{ inbound: 'Inbound', outbound: 'Outbound' }} showIndicator={true}/>} cursor={false}/>
                  {/* <Tooltip /> */}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
      {/* Low Stock Alerts & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Low Stock Alerts */}
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">Low Stock Alerts</h4>
            <Badges variant="soft" color="warning" leftIcon={<FiAlertTriangle />}>3 Items</Badges>
          </div>
          <div className="space-y-3">
            {data.filter(d => d.status !== 'In Stock').slice(0, 4).map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 inline-flex items-center justify-center shrink-0">
                    <FiAlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
                      <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{item.item}</div>
                      <Badges variant="soft" color={item.status === 'Low Stock' ? 'warning' : 'danger'} size="sm" className="self-start sm:self-auto">{item.status}</Badges>
                    </div>
                    <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                      <span className="text-xs text-gray-500 dark:text-gray-400">SKU: {item.sku}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">Stock: <span className="font-medium tabular-nums">{item.stock}</span> / Reorder: <span className="font-medium tabular-nums">{item.reorder}</span></span>
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="soft" color="primary" className="w-full sm:w-auto sm:ml-3">Reorder</Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">Quick Actions</h4>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 hover:bg-primary-500/10 dark:hover:bg-primary-900/10 transition-all group">
              <div className="h-10 w-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 group-hover:bg-primary group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <FiPlus className="w-5 h-5" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium text-gray-900 dark:text-gray-100">Add New Item</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Create inventory entry</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all group">
              <div className="h-10 w-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-300 group-hover:bg-emerald-600 group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <FiTruck className="w-5 h-5" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium text-gray-900 dark:text-gray-100">Receive Shipment</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Log inbound delivery</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-all group">
              <div className="h-10 w-10 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-300 group-hover:bg-amber-500 group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <FiRefreshCw className="w-5 h-5" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium text-gray-900 dark:text-gray-100">Bulk Reorder</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Restock low items</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-purple-300 dark:hover:border-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all group">
              <div className="h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 group-hover:bg-purple-600 group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <FiActivity className="w-5 h-5" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium text-gray-900 dark:text-gray-100">Stock Audit</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Verify inventory count</div>
              </div>
            </button>
          </div>
        </Card>
      </div>

      {/* Recent Transactions & Inventory Value */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Recent Transactions */}
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
            <h4 className="font-semibold text-lg text-gray-900 dark:text-white">Recent Transactions</h4>
            <Badges variant="soft" color="info" leftIcon={<FiClock />}>Last 24h</Badges>
          </div>
          <BasicTables variant="hover" size="md" color="primary"
            data={[
              { time: '09:45 AM', type: 'Inbound', item: 'Wireless Mouse', qty: '+120', status: 'Completed' },
              { time: '10:12 AM', type: 'Outbound', item: 'Running Shoes', qty: '-45', status: 'Completed' },
              { time: '11:30 AM', type: 'Reorder', item: 'Cotton T-Shirt', qty: '+150', status: 'Pending' },
              { time: '12:05 PM', type: 'Outbound', item: 'Eco Notebook', qty: '-30', status: 'Completed' },
              { time: '01:20 PM', type: 'Inbound', item: 'Water Bottle 1L', qty: '+80', status: 'In Transit' },
              { time: '02:45 PM', type: 'Reorder', item: 'Wireless Headphones', qty: '+50', status: 'Completed' },
              { time: '03:10 PM', type: 'Outbound', item: 'Wireless Mouse', qty: '-20', status: 'Completed' },
            ]}
            columns={[
              { key: 'time', label: 'Time' },
              {
                key: 'type',
                label: 'Type',
                render: (value, row) => (
                  <Badges variant="soft" color={row.type === 'Inbound' ? 'success' : row.type === 'Outbound' ? 'info' : 'warning'} size="sm">{row.type}</Badges>
                )
              },
              { key: 'item', label: 'Item' },
              {
                key: 'qty',
                label: 'Quantity',
                render: (value, row) => (
                  <span className={`font-medium tabular-nums ${row.qty.startsWith('+') ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{row.qty}</span>
                )
              },
              {
                key: 'status',
                label: 'Status',
                render: (value, row) => (
                  <Badges variant="soft" color={row.status === 'Completed' ? 'success' : row.status === 'Pending' ? 'warning' : 'info'} size="sm">{row.status}</Badges>
                )
              },
            ]}
          />
        </Card>

        {/* Inventory Value Summary */}
        <Card>
          <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">Inventory Value</h4>
            <Badges variant="soft" color="success" leftIcon={<FiDollarSign />}>Summary</Badges>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-500/20 dark:from-primary-900/20 dark:to-primary-800/10 border border-primary-500/50 dark:border-primary-800">
              <div className="text-xs font-medium text-primary-700 dark:text-primary-300">Total Value</div>
              <div className="mt-1 text-2xl font-bold text-primary-900 dark:text-primary-100">₹24,85,600</div>
              <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                <FiTrendingUp className="w-3 h-3" />
                <span>+8.2% from last month</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">In Stock Value</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 tabular-nums">₹22,40,800</span>
              </div>
              <Progress value={90} color="success" size="sm" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Low Stock Value</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 tabular-nums">₹2,12,400</span>
              </div>
              <Progress value={9} color="warning" size="sm" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Out of Stock</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 tabular-nums">₹32,400</span>
              </div>
              <Progress value={1} color="danger" size="sm" />
            </div>

            <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">Avg. Item Value</span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 tabular-nums">₹1,990</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">Total SKUs</span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 tabular-nums">12,480</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Add Item Modal */}
      <Modal open={addItemOpen} size="lg" variant="soft"
        onClose={() => setAddItemOpen(false)}
        title="Add New Item"
        description="Add a new item to your inventory"
      >
        <div className="space-y-4">
          {/* Basic Information */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input label="SKU" placeholder="PROD-001" variant="soft" color="primary" size="md"
                leadingIcon={<FiHash />}
                required
                value={formData.sku}
                onChange={(e) => { handleInputChange('sku', e.target.value); setErrors(prev => ({ ...prev, sku: '' })); }}
                error={errors.sku}
              />
              <Input label="Item Name" placeholder="Product Name" variant="soft" color="primary" size="md"
                leadingIcon={<FiBox />}
                required
                value={formData.name}
                onChange={(e) => { handleInputChange('name', e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
                error={errors.name}
              />
            </div>
          </div>

          {/* Category & Stock */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Category & Stock</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-200">Category</label>
                <DropDown className='w-full' variant="soft" color="primary" size="md"
                  label={formData.category || 'Select Category'}
                  selectedItem={{ value: formData.category, label: formData.category }}
                  onSelect={(item) => handleInputChange('category', item.value)}
                  items={[
                    { value: 'Electronics', label: 'Electronics' },
                    { value: 'Furniture', label: 'Furniture' },
                    { value: 'Clothing', label: 'Clothing' },
                    { value: 'Food & Beverage', label: 'Food & Beverage' },
                    { value: 'Tools & Equipment', label: 'Tools & Equipment' },
                  ]}
                  block
                />
              </div>
              <Input label="Quantity" type="number" placeholder="100" variant="soft" color="primary" size="md"
                leadingIcon={<FiPackage />}
                required
                value={formData.quantity}
                onChange={(e) => { handleInputChange('quantity', e.target.value); setErrors(prev => ({ ...prev, quantity: '' })); }}
                error={errors.quantity}
              />
              <Input label="Reorder Point" type="number" placeholder="20" variant="soft" color="primary" size="md"
                leadingIcon={<FiAlertTriangle />}
                value={formData.reorderPoint}
                onChange={(e) => handleInputChange('reorderPoint', e.target.value)}
                helper="Alert when stock is low"
              />
            </div>
          </div>

          {/* Pricing & Supplier */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Pricing & Supplier</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input label="Unit Price" type="number" placeholder="29.99" variant="soft" color="primary" size="md"
                leadingIcon={<FiDollarSign />}
                value={formData.unitPrice}
                onChange={(e) => handleInputChange('unitPrice', e.target.value)}
              />
              <Input label="Supplier" placeholder="Supplier Name" variant="soft" color="primary" size="md"
                leadingIcon={<FiTruck />}
                value={formData.supplier}
                onChange={(e) => handleInputChange('supplier', e.target.value)}
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <Input label="Warehouse Location" placeholder="Aisle A, Shelf 3" variant="soft" color="primary" size="md"
              leadingIcon={<FiLayers />}
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
            />
          </div>

          {/* Notes */}
          <div>
            <Input label="Notes" type="textarea" rows={3} placeholder="Add any additional notes about this item..." variant="soft" color="primary" size="md"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setAddItemOpen(false)}>Cancel</Button>
            <Button color="primary" leftIcon={<FiPlus />} onClick={handleAddItem}>Add Item</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Inventory;
