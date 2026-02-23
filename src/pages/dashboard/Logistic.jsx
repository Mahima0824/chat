import React from 'react';
import Card from '../../components/ui/Card';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import truck from '../../assets/truck.png';
import DropDown from '../../components/ui/DropDown';
import { FiChevronDown, FiDownload } from 'react-icons/fi';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Line, AreaChart, Area, PieChart, Pie, Cell, ComposedChart, RadialBarChart, RadialBar } from 'recharts';
import Avatar from '../../components/ui/Avatar';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import img1 from "../../assets/user/avatar-1.jpg";
import img2 from "../../assets/user/avatar-2.jpg";
import img3 from "../../assets/user/avatar-3.jpg";
import img4 from "../../assets/user/avatar-4.jpg";
import img5 from "../../assets/user/avatar-5.jpg";
import ChartTooltip from './ChartTooltip';
import { b } from 'framer-motion/client';

const Logistic = () => {
    // map & tracking helpers
    const markerIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    })
    const mapCenter = [12.9716, 77.5946]
    const tracking = [
        { date: '11 March 2025', label: 'Checking', time: '11:00 AM', color: 'bg-yellow-500' },
        { date: '12 March 2025', label: 'In Transit', time: '16:00 PM', color: 'bg-primary-500/100' },
        { date: '13 March 2025', label: 'Delivered', time: '—', color: 'bg-emerald-500' }
    ]
    const shipmentGaugeData = [
        { name: 'Success', value: 65, fill: 'var(--color-primary)' }
    ]
    const shipmentBarsData = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        value: 8 + (i % 6) * 6,
        active: i < 16,
    }))

    // Total Income Chart
    const totalIncomeData = [
        { d: '1', v: 6 }, { d: '3', v: 9 }, { d: '6', v: 12 }, 
        { d: '9', v: 8 }, { d: '12', v: 14 }, { d: '15', v: 10 }, { d: '18', v: 16 }
    ];

    // Spending by Category chart color
    const sendCategoryColors = [
        'var(--color-primary)',
        'var(--color-emerald-500)',
        'var(--color-amber-500)',
        'var(--color-cyan-500)'
    ];

     const deliveryVolumeLabel = {
        orders: 'Orders',
        deliveries: ' Deliveries',
        fulfillment: ' Fulfillment %',
    };

    return (
        <>
            {/* Header */}
            <div className="flex flex-col mb-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Logistic Dashboard</h1>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Monitor your logistic performance</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="soft" color="primary" size="sm" leftIcon={<FiDownload />}>
                        <span className="hidden sm:inline">Export</span>
                        <span className="sm:hidden">Export</span>
                    </Button>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6'>
                {/* This month order */}
                <Card>
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">This month order</h2>
                            <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">Jul 2024</span>
                        </div>
                        {/* mini month bars */}
                        <div className="relative h-32">
                            {/* guideline for Jul */}
                            <span className="pointer-events-none absolute inset-y-2 w-px bg-gray-300/60 dark:bg-gray-700 ltr:left-[54.16%] rtl:right-[54.16%]" />
                            {/* bars */}
                            <div className="absolute inset-0 px-2 grid grid-cols-12 gap-2 items-end">
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                                    <div key={m} className="flex flex-col items-center gap-1">
                                        <span className={`w-3 rounded-md transition-colors ${i === 6 ? 'bg-primary-500 shadow-sm' : 'bg-primary-500/20 dark:bg-primary-400/20'}`}
                                            style={{ height: `${12 + (i * 7 % 36)}px` }}
                                        />
                                    </div>
                                ))}
                            </div>
                            {/* info chip for Jul */}
                            <div className="absolute ltr:left-[54.16%] rtl:right-[54.16%] top-[10%]">
                                <div className="ltr:-translate-x-1/2 rtl:translate-x-1/2 rounded-xl bg-white/90 backdrop-blur-sm dark:bg-gray-900/90 shadow-sm border border-gray-200 dark:border-gray-700 px-3 py-1.5 flex items-center gap-2">
                                    <span className="text-[11px] text-gray-500 dark:text-gray-400">Aug</span>
                                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">155</span>
                                    <span className="text-[11px] text-emerald-600">▲ 30%</span>
                                </div>
                            </div>
                        </div>
                        {/* month labels */}
                        <div className="mt-3 grid grid-cols-9 text-[10px] xs:text-xs text-gray-500 dark:text-gray-400 sm:px-2">
                            {['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'].map((t) => (
                                <span key={t} className={`text-center ${t === 'Jul' ? 'text-gray-900 dark:text-white font-medium' : ''}`}>{t}</span>
                            ))}
                        </div>
                    </div>
                </Card>

                <Card>
                    <div>
                        {/* header */}
                        <div className="flex items-start justify-between mb-3">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Shipment success</h2>
                            <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">Weekly</span>
                        </div>

                        {/* content */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                            {/* radial gauge */}
                            <div className="relative mx-auto sm:mx-0 w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadialBarChart
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="70%"
                                        outerRadius="100%"
                                        barSize={10}
                                        data={shipmentGaugeData}
                                        startAngle={220}
                                        endAngle={-40}
                                    >
                                        <RadialBar
                                            minAngle={15}
                                            background={{ fill: 'rgba(148,163,184,0.25)' }}
                                            clockWise
                                            dataKey="value"
                                        />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-xl font-bold text-gray-900 dark:text-white">65%</span>
                                    <span className="text-xs text-emerald-600">+8%</span>
                                </div>
                            </div>

                            {/* bars */}
                            <div className="w-full">
                                <div className="h-20 sm:h-24">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={shipmentBarsData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} >
                                            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-800" />
                                            <XAxis dataKey="id" tick={false}  axisLine={false} tickLine={false}/>
                                            <Bar
                                                dataKey="value"
                                                radius={[4, 4, 0, 0]}
                                                barSize={5}
                                                shape={props => {
                                                    const { x, y, width, height, payload } = props
                                                    const active = payload && payload.active
                                                    return (
                                                        <rect
                                                            x={x}
                                                            y={y}
                                                            width={width}
                                                            height={height}
                                                            rx={4}
                                                            className={active ? 'fill-[var(--color-primary)]' : 'fill-gray-300 dark:fill-gray-700'}
                                                        />
                                                    )
                                                }}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="mt-3 flex justify-center sm:justify-start gap-4 text-xs">
                                    <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300">
                                        <i className="w-2 h-2 rounded-full bg-primary-500/100" /> Success 16
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300">
                                        <i className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" /> Not yet 8
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>


                {/* Capacity */}
                <Card>
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Capacity</h2>
                            <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">Week · Nov</span>
                        </div>
                        {/* horizontal lanes */}
                        <div className="space-y-3">
                            {[
                                { day: 'Mon', used: 0.35 },
                                { day: 'Tue', used: 0.55 },
                                { day: 'Wed', used: 0.85, highlight: true },
                                { day: 'Thu', used: 0.45 },
                                { day: 'Fri', used: 0.60 }
                            ].map((d, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-8 text-xs text-gray-500 dark:text-gray-400">{d.day}</div>
                                    <div className="flex-1 h-4 rounded-full bg-gray-100 dark:bg-gray-800 relative ">
                                        <div className="absolute inset-0">
                                            <div className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600" style={{ width: `${Math.round(d.used * 100)}%` }} />
                                        </div>
                                        {d.highlight && (
                                            <div className="absolute top-auto bottom-3.5 ltr:right-1/4 rtl:left-1/4 ltr:translate-x-1/2 rtl:-translate-x-1/2">
                                                <div className="px-2 py-0.5 rounded-md text-gray-800 dark:text-gray-200 bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 text-[11px] shadow-sm">30kg · 44lbs</div>
                                                <div className="mx-auto w-2 h-2 rotate-45 -mt-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="w-10 ltr:text-right rtl:text-left text-xs font-medium text-gray-900 dark:text-white">{Math.round(d.used * 100)}%</div>
                                </div>
                            ))}
                        </div>
                        {/* legend */}
                        <div className="mt-3 flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
                            <span className="inline-flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-primary-500/100"></i> Utilized</span>
                            <span className="inline-flex items-center gap-1"><i className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700"></i> Available</span>
                        </div>
                    </div>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Analytical View */}


                {/* Delivery Vehicle */}
                <Card className="">
                    <div className="relative flex items-start justify-between">
                        <div className="ltr:pr-24 rtl:pl-24">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Delivery Vehicle</h2>
                                    <div className="text-[11px] text-gray-500 dark:text-gray-400">Vehicles operating on the road</div>
                                </div>
                            </div>
                            {/* headline metric */}
                            <div className="flex items-end gap-3">
                                <div className="text-3xl font-bold text-gray-900 dark:text-white leading-none">12</div>
                                <div className="text-rose-600 text-xs">▼ 7.89% <span className="text-gray-500 dark:text-gray-400">than last week</span></div>
                            </div>
                        </div>

                        {/* truck image */}
                        <div className='absolute top-11 xs:-top-8 ltr:-right-6 rtl:-left-6'>
                            <img src={truck} alt="Delivery truck" className="w-32 xs:w-64 h-full object-cover" />
                        </div>

                    </div>
                    {/* utilization bar */}
                    <div className="mt-14">

                        <div className="mt-2 flex items-center gap-3 text-xs">
                            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300"><i className="w-2 h-2 rounded-full bg-primary-500/100"></i> On-route 9</span>
                            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300"><i className="w-2 h-2 rounded-full bg-gray-400"></i> Idle 2</span>
                            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300"><i className="w-2 h-2 rounded-full bg-amber-500"></i> Maintenance 1</span>
                        </div>
                    </div>

                    {/* vehicle list */}
                    <div className="mt-4 space-y-2 w-full">
                        {[
                            { id: 'MH 12 AB 1234', name: 'Truck A', status: 'On-route', color: 'success', eta: '11:00 AM' },
                            { id: 'DL 04 XY 7788', name: 'Van B', status: 'Idle', color: 'secondary', eta: '—' },
                            { id: 'KA 05 QW 8899', name: 'Truck C', status: 'Maintenance', color: 'warning', eta: '16:00 PM' },
                            { id: 'GJ 12 AB 1234', name: 'Truck D', status: 'On-route', color: 'success', eta: '12:00 PM' },
                        ].map((v, i) => (
                            <div key={i} className="xs:flex items-center w-full justify-between rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                <div>
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{v.name}</div>
                                    <div className="text-[11px] text-gray-500 dark:text-gray-400">{v.id}</div>
                                </div>
                                <div className="flex items-center gap-3 mt-2 xs:mt-0">
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300`}>{v.status}</span>
                                    <div className="text-xs text-gray-600 dark:text-gray-300">ETA {v.eta}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Tracking Delivery */}
                <Card className="">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Tracking Delivery</h2>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">Last viewed delivery history</div>
                            </div>
                        </div>
                        {/* map */}
                        <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 mb-3">
                            <MapContainer center={mapCenter} zoom={12} scrollWheelZoom={false} className="h-48 w-full">
                                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                <Polyline positions={[[12.9716, 77.5946], [12.985, 77.62]]} pathOptions={{ color: '#6366f1', weight: 4, opacity: 0.7 }} />
                                <Marker position={mapCenter} icon={markerIcon}>
                                    <Popup>Origin</Popup>
                                </Marker>
                                <Marker position={[12.985, 77.62]} icon={markerIcon}>
                                    <Popup>Destination</Popup>
                                </Marker>
                            </MapContainer>
                        </div>
                        {/* tracking id, status & stats */}
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">Tracking id <span className="text-gray-500 dark:text-gray-400">#179004-787-98</span></div>
                            <span className="px-2 py-0.5 flex-none rounded-full text-[11px] bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">In Transit</span>
                        </div>
                        {/* timeline */}
                        <div className="mt-2">
                            {tracking.map((t, i) => (
                                <div key={i} className="grid grid-cols-12 items-start gap-2 py-2">
                                    <div className="col-span-1 flex flex-col items-center">
                                        <span className={`w-2 h-2 rounded-full ${t.color}`}></span>
                                        {i < tracking.length - 1 && <span className="flex-1 w-px bg-gray-50 dark:bg-gray-700 mt-1"></span>}
                                    </div>
                                    <div className="col-span-7">
                                        <div className="text-xs text-gray-500 dark:text-gray-400">{t.date}</div>
                                        <div className="text-sm font-medium text-gray-900 dark:text-white">{t.label}</div>
                                    </div>
                                    <div className="col-span-4 ltr:text-right rtl:text-left text-sm text-gray-700 dark:text-gray-300">{t.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Total Income */}
                <Card className="lg:col-span-4">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Total Income</h2>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">View your income in a period</div>
                            </div>
                            <button className="text-xs text-primary-600">See more</button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold text-gray-900 dark:text-white">$ 256K</div>
                            <span className="text-[11px] text-gray-500 dark:text-gray-400">Between Aug 3–21</span>
                        </div>
                        <div className="mt-3 h-32">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart barSize={30} data={totalIncomeData}
                                    margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                                    <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                                    <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: 'var(--chart-text-color)' }} />
                                    <Tooltip content={<ChartTooltip labelPrefix="Day"/>}  cursor={{ fill: 'rgba(99,102,241,0.08)' }} contentStyle={{ fontSize: 12 }} />
                                    <Bar dataKey="v" radius={[6, 6, 0, 0]} fill="url(#blueGrad)" />
                                    <defs>
                                        <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="var(--color-primary)" />
                                            <stop offset="10%" stopColor="var(--color-primary-400)" />
                                            <stop offset="100%" stopColor="var(--color-primary-600)" />
                                        </linearGradient>
                                    </defs>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        {/* quick links */}
                        <div className="mt-4 space-y-2">
                            {['Goals', 'Monthly Plan', 'Settings'].map((t, i) => (
                                <button key={i} className="w-full flex items-center justify-between rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
                                    <span>{t}</span>
                                    <span className="ltr:inline rtl:hidden">›</span>
                                    <span className="rtl:inline ltr:hidden">‹</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Payment Overview */}
                <Card className="lg:col-span-5">
                    <div>
                        <div className="2xs:flex items-start justify-between mb-2">
                            <div className="mb-2 2xs:mb-0">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Payment Overview</h2>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">Within a selected period</div>
                            </div>
                            <DropDown hoverSwap={false} items={[{ id: 1, label: 'This week' }, { id: 2, label: 'This month' }]} placement='bottom-end' variant="soft" color="primary" size="sm" label="This month" rightIcon={<FiChevronDown className="w-4 h-4" />} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { title: 'Murabahah', val: '$1.00', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                                { title: 'Ijarah', val: '$20.198', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                                { title: 'Mushakarah', val: '$43.092', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                                { title: 'Istisna', val: '$12.662', bg: 'bg-purple-50 dark:bg-purple-900/20' }
                            ].map((t, i) => (
                                <div key={i} className={`rounded-xl p-4 ${t.bg}`}>
                                    <div className="text-[11px] text-gray-600 dark:text-gray-300">{t.title}</div>
                                    <div className="text-xl font-semibold text-gray-900 dark:text-white">{t.val}</div>
                                </div>
                            ))}
                        </div>
                        {/* recent activity (compact) */}
                        <div className="mt-4">
                            <div className="text-[11px] text-gray-500 dark:text-gray-400 mb-2">Recent activity</div>
                            <div className="space-y-2">
                                {[
                                    { name: 'Amazon Support', type: 'Send', date: '12 Jan 2024', fee: '$0.00', status: 'Success' },
                                    { name: 'Upwork', type: 'Receive', date: '12 Jan 2024', fee: '$0.00', status: 'Pending' },
                                    { name: 'Google', type: 'Send', date: '12 Jan 2024', fee: '$0.00', status: 'Pending' },
                                ].map((r, i) => (
                                    <div key={i} className="grid grid-cols-2 xs:grid-cols-5 text-xs items-center rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                        <div className="col-span-2 text-gray-900 dark:text-white font-medium truncate">{r.name}</div>
                                        <div className="text-gray-600 dark:text-gray-300">{r.type}</div>
                                        <div className="text-gray-500 dark:text-gray-400">{r.date}</div>
                                        <div className={`ltr:xs:text-right rtl:xs:text-left ${r.status === 'Success' ? 'text-emerald-600' : 'text-amber-600'}`}>{r.status}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Quick Send */}
                <Card className="lg:col-span-3">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick send</h2>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">Send funds quickly</div>
                            </div>
                        </div>
                        <div className="flex ltr:-space-x-3 rtl:-space-x-reverse rtl:space-x-3 mb-3">
                            {[img1, img2, img3, img4, img5].map((src, i) => (
                                <Avatar key={i} src={src} alt={`User ${i}`} size="md" elevated/>
                            ))}
                        </div>
                        <form className="space-y-2">
                            <label className="text-xs text-gray-600 dark:text-gray-300">Enter amount</label>
                            <Input placeholder="Enter amount" required/>

                            {/* payment method */}
                            <div className="mt-2">
                                <div className="text-xs text-gray-600 dark:text-gray-300 mb-1">Payment method</div>
                                <div className="flex items-center gap-2 text-xs">
                                    <button className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-primary-500">Visa •••• 9012</button>
                                    <button className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700/70 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300">UPI</button>
                                </div>
                            </div>
                            <div className="text-[11px] text-primary-600">Balance: $185,389</div>
                            {/* fees summary */}
                            <div className="rounded-xl border border-gray-200 dark:border-gray-700/70 p-3 text-xs flex items-center justify-between">
                                <div className="text-gray-600 dark:text-gray-300">Fee <span className="text-gray-400">(0.5%)</span></div>
                                <div className="text-gray-900 dark:text-white font-medium ltr:text-right rtl:text-left">$2.50</div>
                            </div>
                            <div className="flex items-center justify-between text-sm font-medium">
                                <div className="text-gray-700 dark:text-gray-300">Total</div>
                                <div className="text-gray-900 dark:text-white ltr:text-right rtl:text-left">$100,002.50</div>
                            </div>
                            <Button type="submit" label="Send" variant="solid" color="primary" size="md" className="w-full">Send</Button>
                        </form>
                    </div>
                </Card>
            </div>

            {/* Extra analytics row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Spending by Category */}
                <Card className="lg:col-span-4">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Spending by Category</h2>
                            <span className="text-[11px] text-gray-500 dark:text-gray-400">This month</span>
                        </div>
                        <div className="relative h-52">
                            {/* donut */}
                            <div className="absolute inset-0 z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius={56}
                                            outerRadius={84}
                                            paddingAngle={3}
                                            radius={100}
                                            cornerRadius={20}
                                            data={[
                                                { name: 'Fuel', value: 35, color: 'var(--color-primary)' },
                                                { name: 'Maintenance', value: 22, color: 'var(--color-emerald-500)' },
                                                { name: 'Tolls', value: 18, color: 'var(--color-amber-500)' },
                                                { name: 'Wages', value: 25, color: 'var(--color-cyan-500)' }
                                            ]}
                                            stroke="var(--chart-stroke-color)"
                                            strokeWidth={2}
                                        >
                                            {sendCategoryColors.map((c, i) => (
                                                <Cell key={i} fill={c} stroke={c} strokeWidth={0}/>
                                            ))}
                                        </Pie>
                                        <Tooltip content={<ChartTooltip showIndicator={true}/>}/>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            {/* center total */}
                            <div className="absolute inset-0 grid place-content-center">
                                <div className="text-center">
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Total</div>
                                    <div className="text-xl font-semibold text-gray-900 dark:text-white">$82,430</div>
                                </div>
                            </div>
                        </div>
                        {/* legend chips */}
                        <div className="mt-3 grid 2xs:grid-cols-2 gap-2 text-xs">
                            {[
                                { name: 'Fuel', value: '35%', color: 'var(--color-primary)' },
                                { name: 'Maintenance', value: '22%', color: 'var(--color-emerald-500)' },
                                { name: 'Tolls', value: '18%', color: 'var(--color-amber-500)' },
                                { name: 'Wages', value: '25%', color: 'var(--color-cyan-500)' }
                            ].map((i, idx) => (
                                <div key={idx} className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: i.color }} />
                                        <span className="text-gray-700 dark:text-gray-300">{i.name}</span>
                                    </div>
                                    <span className="text-gray-900 dark:text-white font-medium ltr:text-right rtl:text-left">{i.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Courier Performance */}
                <Card className="lg:col-span-4">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Courier Performance</h2>
                            <span className="text-[11px] text-emerald-600">+4.2%</span>
                        </div>
                        <div className="h-52">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={[
                                    { d: 'Mon', v: 72, t: 70, stroke: 'var(--color-primary-600)', strokeT: 'var(--color-slate-400)' }, { d: 'Tue', v: 78, t: 74, stroke: 'var(--color-primary-600)', strokeT: 'var(--color-slate-400)' }, { d: 'Wed', v: 75, t: 73, stroke: 'var(--color-primary-600)', strokeT: 'var(--color-slate-400)' }, { d: 'Thu', v: 81, t: 78, stroke: 'var(--color-primary-600)', strokeT: 'var(--color-slate-400)' }, { d: 'Fri', v: 84, t: 80, stroke: 'var(--color-primary-600)', strokeT: 'var(--color-slate-400)' }
                                ]} margin={{ top: 8, right: 4, left: 8, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="var(--color-primary-600)" stopOpacity={0.45} />
                                            <stop offset="100%" stopColor="var(--color-primary-600)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="d" tickLine={false} hide axisLine={false} tick={{ fontSize: 10, fill: 'currentColor' }} />
                                    <YAxis hide domain={[60, 90]} />
                                    <Area type="step" dataKey="t" stroke="var(--color-slate-400)" strokeDasharray="4 4" fillOpacity={0} />
                                    <Area type="step" dataKey="v" stroke="var(--color-primary-600)" strokeWidth={2} fill="url(#perfFill)" dot={{ r: 2 }} activeDot={{ r: 3 }} />
                                    <Tooltip content={<ChartTooltip unitMap={{ t: 'Target', v: 'Actual' }} showIndicator={true}/>}/>
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-6 grid grid-cols-2 2xs:grid-cols-3 gap-2 text-xs">
                            {[
                                { k: 'On-time', v: '94%' },
                                { k: 'Avg. Speed', v: '48 km/h' },
                                { k: 'Incidents', v: '2' }
                            ].map((s, i) => (
                                <div key={i} className="rounded-lg border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                    <div className="text-gray-500 dark:text-gray-400">{s.k}</div>
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{s.v}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Payouts */}
                <Card className="lg:col-span-4">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Payouts</h2>
                            <DropDown hoverSwap={false} items={[{ id: 1, label: 'Week' }, { id: 2, label: 'Month' }]} placement='bottom-end' variant="soft" color="primary" size="sm" label="Week" rightIcon={<FiChevronDown className="w-4 h-4" />} />
                        </div>
                        <div className="space-y-2">
                            {[
                                { id: '#INV-1021', to: 'Driver A', amt: '$1,240', status: 'Paid' },
                                { id: '#INV-1022', to: 'Driver B', amt: '$980', status: 'Pending' },
                                { id: '#INV-1023', to: 'Warehouse', amt: '$2,120', status: 'Paid' },
                                { id: '#INV-1024', to: 'Driver C', amt: '$1,560', status: 'Unpaid' },
                                { id: '#INV-1025', to: 'Driver D', amt: '$1,890', status: 'Unpaid' },
                                { id: '#INV-1026', to: 'Driver E', amt: '$2,250', status: 'Pending' },
                                { id: '#INV-1027', to: 'Driver F', amt: '$1,980', status: 'Paid' },
                            ].map((p, i) => (
                                <div key={i} className="grid grid-cols-2 2xs:grid-cols-4 items-center text-xs rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                    <div className="text-gray-900 dark:text-white font-medium">{p.id}</div>
                                    <div className="text-gray-600 dark:text-gray-300">{p.to}</div>
                                    <div className="text-gray-900 dark:text-white font-medium">{p.amt}</div>
                                    <div className={`ltr:2xs:text-right rtl:2xs:text-left ${p.status === 'Paid' ? 'text-emerald-600' : p.status === 'Unpaid' ? 'text-rose-600' : p.status === 'Pending' ? 'text-amber-600' : 'text-amber-600'}`}>{p.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            {/* Delivery volume + Notifications */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mb-4 sm:mb-6">
                {/* Delivery Volume */}
                <Card className="lg:col-span-8">
                    <div>
                        <div className="flex items-start justify-between mb-2">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Delivery Volume</h2>
                            <div className="flex items-center gap-2 text-xs">
                                <span className="hidden md:inline text-gray-500 dark:text-gray-400">Last 14 days</span>
                                <span className="px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300">Live</span>
                            </div>
                        </div>
                        <div className="h-58">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart barSize={30} data={[
                                    { d: 'D1', orders: 24, deliveries: 18, fulfillment: 78, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }, { d: 'D2', orders: 28, deliveries: 22, fulfillment: 80, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }, { d: 'D3', orders: 26, deliveries: 21, fulfillment: 81, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }, { d: 'D4', orders: 32, deliveries: 24, fulfillment: 84, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' },
                                    { d: 'D5', orders: 30, deliveries: 25, fulfillment: 86, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }, { d: 'D6', orders: 34, deliveries: 27, fulfillment: 88, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }, { d: 'D7', orders: 39, deliveries: 29, fulfillment: 90, colorOrders: 'var(--color-primary-500)', colorDeliveries: 'var(--color-amber-500)', colorFulfillment: 'var(--color-indigo-500)' }
                                ]} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="barA" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="var(--color-primary-500)" />
                                            <stop offset="50%" stopColor="var(--color-primary-700)" />
                                            <stop offset="100%" stopColor="var(--color-primary-400)" />
                                        </linearGradient>
                                        <linearGradient id="barB" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="var(--color-amber-400)" />
                                            <stop offset="50%" stopColor="var(--color-amber-700)" />
                                            <stop offset="100%" stopColor="var(--color-amber-500)" />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: 'var(--chart-text-color)', }} />
                                    <YAxis hide />
                                    <Tooltip content={<ChartTooltip unitMap={deliveryVolumeLabel} showIndicator={true}/>}/>
                                    {/* <Tooltip/> */}
                                    <YAxis yAxisId="right" orientation="right" domain={[60, 100]} hide />
                                    <Bar dataKey="orders" name="Orders" stackId="stack" fill="url(#barA)" radius={[0, 0, 6, 6]} />
                                    <Bar dataKey="deliveries" name="Deliveries" stackId="stack" fill="url(#barB)" radius={[6, 6, 0, 0]} />
                                    <Line yAxisId="right" type="monotone" dataKey="fulfillment" name="Fulfillment %" stroke="var(--color-indigo-500)" strokeWidth={2} dot={{ fulfillment: 2 }} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                        {/* inline legend */}
                        <div className="mt-3 flex items-center gap-4 text-xs">
                            <span className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300"><i className="w-2 h-2 rounded-full" style={{ background: 'var(--color-primary-500)' }}></i> Deliveries</span>
                            <span className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300"><i className="w-2 h-2 rounded-full" style={{ background: 'var(--color-amber-500)' }}></i> Orders</span>
                            <span className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300"><i className="w-2 h-2 rounded-full" style={{ background: 'var(--color-indigo-500)' }}></i> Fulfillment</span>
                        </div>
                    </div>
                </Card>

                {/* Notifications */}
                <Card className="lg:col-span-4">
                    <div>
                        <div className="flex flex-wrap gap-4 items-start justify-between mb-2">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h2>
                            <div className="flex items-center gap-2">
                                <button className="text-xs text-primary-600">Mark all read</button>
                                <span className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[10px] text-gray-600 dark:text-gray-300">3</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {[
                                { t: 'New order received', s: 'Just now', c: 'bg-primary-500/100' },
                                { t: 'Vehicle KA05 in maintenance', s: '12m ago', c: 'bg-amber-500' },
                                { t: 'Payout processed', s: '1h ago', c: 'bg-emerald-500' },
                                { t: 'New order received', s: '12m ago', c: 'bg-primary-500/100' },
                                { t: 'Low stock alert', s: '1h ago', c: 'bg-rose-500' },
                            ].map((n, i) => (
                                <div key={i} className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700/70 px-3 py-2">
                                    <span className={`w-2.5 h-2.5 rounded-full ${n.c}`}></span>
                                    <div className="flex-1">
                                        <div className="flex gap-2 items-center justify-between">
                                            <div className="text-sm text-gray-900 dark:text-white">{n.t}</div>
                                            <span className="text-[11px] text-gray-500 dark:text-gray-400 ltr:text-right rtl:text-left whitespace-nowrap">{n.s}</span>
                                        </div>
                                        <div className="mt-1 h-1 rounded-full bg-gray-100 dark:bg-gray-800">
                                            <div className="h-1 w-1/2 rounded-full" style={{ background: 'var(--color-primary-600)' }}></div>
                                        </div>
                                    </div>
                                    <div className="flex w-full xs:w-auto items-center gap-2">
                                        <button className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">Read</button>
                                        <button className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">Dismiss</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
        </>
    )
}

export default Logistic;
