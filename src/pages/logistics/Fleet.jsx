import React from 'react';
import { FiTruck, FiMapPin, FiCheckCircle, FiClock, FiTool, FiActivity, FiTrendingUp, FiTrendingDown, FiNavigation, FiDollarSign, FiBarChart2, FiDownload } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badges from '../../components/ui/Badges';
import Progress from '../../components/ui/Progress';
import { ResponsiveContainer, BarChart, Bar, PieChart, Cell, XAxis, YAxis, CartesianGrid, ReferenceLine, Pie, Tooltip } from 'recharts';
import ChartTooltip from '../dashboard/ChartTooltip';

const Fleet = () => {
  // KPI Data
  const kpis = [
    {
      title: 'Total Vehicles',
      value: '156',
      change: '+8',
      positive: true,
      icon: <FiTruck className="w-5 h-5" />,
      color: 'primary',
      subtitle: 'Active fleet'
    },
    {
      title: 'On Route',
      value: '89',
      change: '+12',
      positive: true,
      icon: <FiNavigation className="w-5 h-5" />,
      color: 'success',
      subtitle: 'Currently delivering'
    },
    {
      title: 'Maintenance',
      value: '14',
      change: '-3',
      positive: true,
      icon: <FiTool className="w-5 h-5" />,
      color: 'warning',
      subtitle: 'Under service'
    },
    {
      title: 'Fuel Cost',
      value: '₹8.4L',
      change: '+5.2%',
      positive: false,
      icon: <FiDollarSign className="w-5 h-5" />,
      color: 'danger',
      subtitle: 'This month'
    }
  ]

  // Fleet Status Distribution
  const fleetStatus = [
    { name: 'Active', value: 89, color: '#22C55E' },
    { name: 'Idle', value: 42, color: '#6366F1' },
    { name: 'Maintenance', value: 14, color: '#F59E0B' },
    { name: 'Inactive', value: 11, color: '#EF4444' }
  ]
  const legendTotal = fleetStatus.reduce((s, d) => s + d.value, 0) || 1

  // Weekly Performance
  const weeklyPerformance = [
    { day: 'Mon', trips: 145, distance: 2340, fuel: 890, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Tue', trips: 168, distance: 2680, fuel: 1020, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Wed', trips: 152, distance: 2450, fuel: 935, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Thu', trips: 189, distance: 3020, fuel: 1150, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Fri', trips: 176, distance: 2810, fuel: 1075, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Sat', trips: 178, distance: 2850, fuel: 1085, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' },
    { day: 'Sun', trips: 134, distance: 2140, fuel: 815, colorTrips: 'var(--color-indigo-500)', colorDistance: 'var(--color-primary)', colorFuel: 'var(--color-red-500)' }
  ]
   // Average trips (computed after weeklyPerformance is defined)
   const avgTrips = Math.round(
    weeklyPerformance.reduce((s, d) => s + (d.trips || 0), 0) / (weeklyPerformance.length || 1)
  )
  const weeklyPerformanceLabels = {
    day: '',
    trips: ' Trips',
    distance: ' Distance (km)',
    fuel: ' Fuel L'
  };

  // Vehicle Types
  const vehicleTypes = [
    { type: 'Light Trucks', count: 68, utilization: 85 },
    { type: 'Medium Trucks', count: 52, utilization: 78 },
    { type: 'Heavy Trucks', count: 24, utilization: 92 },
    { type: 'Vans', count: 12, utilization: 65 }
  ]

  // Performance chart
  const performanceChart = [
    { id: 'trips-grad', color: 'var(--color-indigo-500)' },
    { id: 'distance-grad', color: 'var(--color-primary)' },
    { id: 'fuel-grad', color: 'var(--color-red-500)' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Fleet Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor and manage your vehicle fleet operations</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="soft" size="sm" color="primary" leftIcon={<FiDownload />}>Export</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {kpis.map((kpi, idx) => (
          <Card key={idx} className={`relative overflow-hidden border-0 bg-gradient-to-br ${
            kpi.color === 'primary' ? 'from-primary-500 to-primary-700' :
            kpi.color === 'success' ? 'from-slate-500 to-slate-700' :
            kpi.color === 'warning' ? 'from-yellow-500 to-yellow-700' :
            'from-rose-500 to-rose-700'
          } `}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white blur-3xl transform translate-x-8 -translate-y-8" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white blur-2xl transform -translate-x-4 translate-y-4" />
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="text-xs font-medium text-white/80 uppercase tracking-wider">{kpi.title}</div>
                  <div className="mt-2 text-3xl font-bold text-white">{kpi.value}</div>
                </div>
                <div className="h-14 w-14 rounded-lg bg-white/20 backdrop-blur-sm inline-flex items-center justify-center text-white transform hover:scale-110 hover:rotate-12 transition-all duration-300">
                  {kpi.icon}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                  kpi.positive ? 'bg-white/20 text-white' : 'bg-white/20 text-white'
                }`}>
                  {kpi.positive ? <FiTrendingUp className="mr-1 w-3 h-3" /> : <FiTrendingDown className="mr-1 w-3 h-3" />}
                  {kpi.change}
                </div>
                <div className="text-xs text-white/70">{kpi.subtitle}</div>
              </div>

              {/* Progress indicator */}
              <div className="mt-3 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${idx === 0 ? 85 : idx === 1 ? 72 : idx === 2 ? 45 : 68}%` }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Fleet Status & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Fleet Status Distribution */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">Fleet Status</h4>
            <Badges variant="soft" color="primary">Live</Badges>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  {fleetStatus.map((s, i) => (
                    <linearGradient key={i} id={`fleetRing-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={s.color} stopOpacity={0.9} />
                      <stop offset="100%" stopColor={s.color} stopOpacity={0.4} />
                    </linearGradient>
                  ))}
                </defs>

                {/* Donut value ring styled like Analytics */}
                <Pie
                  data={fleetStatus}
                  dataKey="value"
                  nameKey="name"
                  startAngle={90}
                  endAngle={-270}
                  innerRadius={75}
                  outerRadius={100}
                  cornerRadius={8}
                  paddingAngle={2}
                  stroke="transparent"
                  labelLine={false}
                  cx="50%"
                  cy="50%"
                >
                  {fleetStatus.map((entry, index) => (
                    <Cell 
                      key={`cell-fleet-${index}`} 
                      fill={`url(#fleetRing-${index})`} 
                      stroke={entry.color || pieColors[index]} 
                      strokeWidth={0} 
                    />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip showIndicator={true}/>}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {fleetStatus.map((status, i) => {
              const pct = Math.round((status.value / legendTotal) * 100)
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-sm" style={{ background: status.color }} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-200">{status.name}</span>
                      <span className="text-gray-500 dark:text-gray-400 tabular-nums">{status.value} · {pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: status.color }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Weekly Performance */}
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">Weekly Performance</h4>
            <Badges variant="soft" color="info" leftIcon={<FiBarChart2 />}>Last 7 days</Badges>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyPerformance} barCategoryGap={18} barGap={8}>
                <defs>
                  {performanceChart.map((g) => (
                    <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={g.color} stopOpacity={0.95} />
                      <stop offset="100%" stopColor={g.color} stopOpacity={0.6} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.25)" />
                <XAxis dataKey="day" tick={{ fill: 'var(--chart-text-color)', fontSize: 12 }} stroke="rgba(148,163,184,0.35)" />
                <YAxis  hide tick={{ fill: 'currentColor', fontSize: 12 }} stroke="rgba(148,163,184,0.35)" />
                <ReferenceLine y={avgTrips} stroke="var(--color-primary)" strokeDasharray="4 4" label={{ value: `Avg ${avgTrips}`, position: 'right', fill: 'currentColor', fontSize: 11 }} />
                <Tooltip showIndicator content={<ChartTooltip unitMap={weeklyPerformanceLabels}/>}  cursor={{ fill: 'rgba(99,102,241,0.0)' }} />
                <Bar isAnimationActive animationDuration={600} barSize={16} dataKey="trips" fill="url(#trips-grad)" radius={[10, 10, 0, 0]} />
                <Bar isAnimationActive animationDuration={1200} barSize={16} dataKey="distance" fill="url(#distance-grad)" radius={[10, 10, 0, 0]} />
                <Bar isAnimationActive animationDuration={900} barSize={16} dataKey="fuel" fill="url(#fuel-grad)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Vehicle Types */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Vehicle Types & Utilization</h4>
          <Badges variant="soft" color="success">Optimized</Badges>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {vehicleTypes.map((vType, i) => (
            <div key={i} className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 inline-flex items-center justify-center">
                  <FiTruck className="w-5 h-5" />
                </div>
                <Badges variant="soft" color="primary" size="sm">{vType.count}</Badges>
              </div>
              <div className="font-medium text-gray-900 dark:text-gray-100">{vType.type}</div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <span>Utilization</span>
                  <span className="font-medium">{vType.utilization}%</span>
                </div>
                <Progress value={vType.utilization} color={vType.utilization > 80 ? 'success' : 'warning'} size="sm" />
              </div>
            </div>
          ))}
        </div>
      </Card>
      {/* More Fleet Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Active Routes */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 dark:text-white">Active Routes</h4>
            <Badges variant="soft" color="primary">Live</Badges>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {[
              { id: 'RT-1023', from: 'Mumbai', to: 'Pune', eta: '02:40', status: 'On Time' },
              { id: 'RT-1044', from: 'Delhi', to: 'Jaipur', eta: '03:10', status: 'Delayed' },
              { id: 'RT-1061', from: 'Bangalore', to: 'Chennai', eta: '05:25', status: 'On Time' },
              { id: 'RT-1088', from: 'Kolkata', to: 'Bhubaneswar', eta: '04:05', status: 'On Time' },
            ].map((r) => (
              <div key={r.id} className="py-3 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                {/* Mobile: Stack vertically, Desktop: Horizontal layout */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 inline-flex items-center justify-center font-semibold">
                    {r.id.split('-')[1]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                      <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{r.from} → {r.to}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">ETA {r.eta} hrs</div>
                    </div>
                  </div>
                  {/* Status badge - show on mobile in header area */}
                  <div className="sm:hidden flex-shrink-0">
                    <Badges variant="soft" color={r.status === 'Delayed' ? 'warning' : 'success'} size="sm">{r.status}</Badges>
                  </div>
                </div>
                
                {/* Meta chips - full width on mobile */}
                <div className="flex flex-wrap items-center gap-2 sm:flex-1 sm:min-w-0">
                  <Badges variant="soft" color="info" size="sm" leftIcon={<FiMapPin />}>
                    <span className="hidden xs:inline">Distance: </span>{r.from === 'Mumbai' ? '150 km' : r.from === 'Delhi' ? '280 km' : r.from === 'Bangalore' ? '350 km' : '440 km'}
                  </Badges>
                  <Badges variant="soft" color="secondary" size="sm" leftIcon={<FiActivity />}>
                    <span className="hidden xs:inline">Avg Speed: </span>{r.status === 'Delayed' ? '52 km/h' : '61 km/h'}
                  </Badges>
                  <Badges variant="soft" color="purple" size="sm" leftIcon={<FiClock />}>
                    <span className="hidden sm:inline">Updated </span>12m<span className="hidden sm:inline"> ago</span>
                  </Badges>
                </div>
                
                {/* Status badge - show on desktop */}
                <div className="hidden sm:block flex-shrink-0">
                  <Badges variant="soft" color={r.status === 'Delayed' ? 'warning' : 'success'} size="sm">{r.status}</Badges>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Maintenance Schedule */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 dark:text-white">Maintenance Schedule</h4>
            <Badges variant="soft" color="warning">Upcoming</Badges>
          </div>
          <div className="space-y-3">
            {[
              { plate: 'MH-12-AB-4321', type: 'Oil Change', date: 'Oct 03', priority: 'High' },
              { plate: 'DL-09-ZX-1120', type: 'Brake Check', date: 'Oct 05', priority: 'Medium' },
              { plate: 'KA-05-MN-8890', type: 'Tyre Rotation', date: 'Oct 07', priority: 'Low' },
            ].map((m, i) => (
              <div key={i} className="p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-gray-900 dark:text-gray-100">{m.plate}</div>
                  <Badges variant="soft" color={m.priority === 'High' ? 'danger' : m.priority === 'Medium' ? 'warning' : 'secondary'} size="sm">{m.priority}</Badges>
                </div>
                <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">{m.type} · {m.date}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Driver Performance & Fuel Efficiency */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Driver Performance */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 dark:text-white">Driver Performance</h4>
            <Badges variant="soft" color="success">This Week</Badges>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              { name: 'R. Sharma', trips: 26, rating: 92, onTime: 96, safety: 98, hours: 42 },
              { name: 'A. Khan', trips: 22, rating: 88, onTime: 93, safety: 95, hours: 39 },
              { name: 'M. Singh', trips: 19, rating: 84, onTime: 88, safety: 91, hours: 36 },
              { name: 'P. Iyer', trips: 17, rating: 79, onTime: 85, safety: 88, hours: 34 },
              { name: 'V. Gupta', trips: 21, rating: 90, onTime: 94, safety: 96, hours: 38 },
              { name: 'S. Nair', trips: 18, rating: 81, onTime: 87, safety: 90, hours: 33 },
            ].map((d) => (
              <div key={d.name} className="p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded-full bg-primary-500/15 text-primary-500 dark:text-primary-400 inline-flex items-center justify-center text-sm font-semibold">
                      {d.name.split(' ')[0][0]}
                    </div>
                    <div className="font-medium text-gray-900 dark:text-gray-100 truncate">{d.name}</div>
                  </div>
                  <Badges variant="soft" color="primary" size="sm">{d.trips} trips</Badges>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  {/* Star rating */}
                  {(() => {
                    const stars = Math.round((d.rating || 0) / 20)
                    const full = '★'.repeat(stars)
                    const empty = '☆'.repeat(5 - stars)
                    return (
                      <span className="text-amber-400 dark:text-amber-300 text-base leading-none">
                        {full}
                        <span className="text-gray-300 dark:text-gray-600">{empty}</span>
                      </span>
                    )
                  })()}
                  <Badges variant="soft" color={d.rating >= 85 ? 'success' : 'warning'} size="sm">{d.rating}/100</Badges>
                </div>
                {/* Meta chips */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badges variant="soft" color="success" size="sm" leftIcon={<FiCheckCircle />}>On-time {d.onTime}%</Badges>
                  <Badges variant="soft" color="secondary" size="sm" leftIcon={<FiActivity />}>Safety {d.safety}%</Badges>
                  <Badges variant="soft" color="purple" size="sm" leftIcon={<FiClock />}>{d.hours} hrs</Badges>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Fuel Insights (no charts) */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 dark:text-white">Fuel Insights</h4>
            <Badges variant="soft" color="info">This Week</Badges>
          </div>
          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="text-xs text-gray-500 dark:text-gray-400">Avg Efficiency</div>
              <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">8.0 <span className="text-xs font-medium text-gray-400">km/L</span></div>
              <Badges variant="soft" color="success" size="sm" leftIcon={<FiTrendingUp />}>+2.4%</Badges>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="text-xs text-gray-500 dark:text-gray-400">Fuel Cost / 100km</div>
              <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">₹1,120</div>
              <Badges variant="soft" color="danger" size="sm" leftIcon={<FiTrendingDown />}>-1.1%</Badges>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="text-xs text-gray-500 dark:text-gray-400">Idling (hrs)</div>
              <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">12.6</div>
              <Badges variant="soft" color="warning" size="sm">Watch</Badges>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="text-xs text-gray-500 dark:text-gray-400">Eco Score</div>
              <div className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">86/100</div>
              <Badges variant="soft" color="primary" size="sm">Good</Badges>
            </div>
          </div>

          {/* Top Efficient Vehicles */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-semibold text-gray-900 dark:text-white">Top Efficient Vehicles</h5>
              <Badges variant="soft" color="secondary" size="sm">km/L</Badges>
            </div>
            <div className="space-y-2">
              {[
                { plate: 'MH-12-AB-4321', eff: 8.7 },
                { plate: 'DL-09-ZX-1120', eff: 8.5 },
                { plate: 'KA-05-MN-8890', eff: 8.3 },
              ].map((v) => (
                <div key={v.plate} className="flex items-center justify-between p-2 rounded-md border border-gray-200 dark:border-gray-800">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{v.plate}</div>
                  <Badges variant="soft" color="success" size="sm">{v.eff} km/L</Badges>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Fleet;
