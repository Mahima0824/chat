import React from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Scatter, ScatterChart, ZAxis, RadialBarChart, RadialBar, Treemap as ReferenceLine, Brush } from 'recharts';
import Card from '../../../components/ui/Card';

const Recharts = () => {
    // Sample data for charts
    const data = {
        area: [
            { name: 'Jan', patients: 4200, revenue: 3400, visits: 2800 },
            { name: 'Feb', patients: 3800, revenue: 2800, visits: 2400 },
            { name: 'Mar', patients: 5100, revenue: 4200, visits: 3600 },
            { name: 'Apr', patients: 4600, revenue: 3900, visits: 3200 },
            { name: 'May', patients: 5800, revenue: 4800, visits: 4100 },
            { name: 'Jun', patients: 6200, revenue: 5200, visits: 4500 },
        ],
        bar: [
            { name: 'Cardiology', value: 4500 },
            { name: 'Neurology', value: 3200 },
            { name: 'Orthopedics', value: 4800 },
            { name: 'Pediatrics', value: 3900 },
            { name: 'Dermatology', value: 2800 },
            { name: 'Surgery', value: 5200 },
        ],
        line: [
            { name: 'Week 1', appointments: 420, completed: 380 },
            { name: 'Week 2', appointments: 380, completed: 350 },
            { name: 'Week 3', appointments: 520, completed: 490 },
            { name: 'Week 4', appointments: 680, completed: 640 },
            { name: 'Week 5', appointments: 590, completed: 560 },
            { name: 'Week 6', appointments: 720, completed: 690 },
        ],
        pie: [
            { name: 'Emergency', value: 2800 },
            { name: 'Outpatient', value: 4200 },
            { name: 'Inpatient', value: 3600 },
            { name: 'Surgery', value: 2100 },
            { name: 'ICU', value: 1500 },
        ],
        radar: [
            { subject: 'Patient Care', current: 92, target: 95, fullMark: 100 },
            { subject: 'Response Time', current: 85, target: 90, fullMark: 100 },
            { subject: 'Staff Efficiency', current: 88, target: 92, fullMark: 100 },
            { subject: 'Equipment', current: 78, target: 85, fullMark: 100 },
            { subject: 'Cleanliness', current: 95, target: 98, fullMark: 100 },
            { subject: 'Communication', current: 82, target: 88, fullMark: 100 },
        ],
        scatter: Array(80).fill(0).map((_, i) => ({
            x: 20 + Math.random() * 60,
            y: 60 + Math.random() * 40,
            z: 50 + Math.random() * 100,
        })),
        radial: [
            { name: 'ICU', uv: 85, fill: 'var(--color-primary-500)' },
            { name: 'General', uv: 72, fill: 'var(--color-success-500)' },
            { name: 'Emergency', uv: 68, fill: 'var(--color-amber-500)' },
            { name: 'Surgery', uv: 55, fill: 'var(--color-purple-500)' },
            { name: 'Pediatric', uv: 48, fill: 'var(--color-pink-500)' },
        ],
        composed: [
            { month: 'Jan', revenue: 4000, expenses: 2400, profit: 1600 },
            { month: 'Feb', revenue: 3000, expenses: 1398, profit: 1602 },
            { month: 'Mar', revenue: 5000, expenses: 2800, profit: 2200 },
            { month: 'Apr', revenue: 4500, expenses: 2908, profit: 1592 },
            { month: 'May', revenue: 6000, expenses: 3800, profit: 2200 },
            { month: 'Jun', revenue: 5500, expenses: 3200, profit: 2300 },
        ],
        stacked: [
            { day: 'Mon', morning: 120, afternoon: 180, evening: 90 },
            { day: 'Tue', morning: 140, afternoon: 160, evening: 100 },
            { day: 'Wed', morning: 160, afternoon: 200, evening: 110 },
            { day: 'Thu', morning: 150, afternoon: 190, evening: 95 },
            { day: 'Fri', morning: 180, afternoon: 220, evening: 120 },
            { day: 'Sat', morning: 90, afternoon: 140, evening: 80 },
            { day: 'Sun', morning: 70, afternoon: 110, evening: 60 },
        ],
    };

    // Color palette with CSS variables
    const COLORS = {
        primary: 'var(--color-primary-500)',
        secondary: 'var(--color-emerald-500)',
        success: 'var(--color-green-500)',
        warning: 'var(--color-amber-500)',
        info: 'var(--color-sky-500)',
        purple: 'var(--color-indigo-500)',
        pink: 'var(--color-pink-500)',
        red: 'var(--color-red-500)',
    };

    return (
        <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recharts</h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Composable charting library built with React components</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* 1. Simple Area Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Monthly Patient Trends</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.area}>
                                <defs>
                                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8} />
                                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0.1} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Area type="monotone" dataKey="patients" stroke={COLORS.primary} fill="url(#colorPatients)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 2. Bar Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Department Visits</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.bar} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}
                                barSize={32}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 11 }} tickLine={false} axisLine={false} angle={-15} textAnchor="end" height={60} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Bar dataKey="value" fill={COLORS.warning} radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 3. Line Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Weekly Appointments</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.line}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Line type="monotone" dataKey="appointments" stroke={COLORS.primary} strokeWidth={2} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="completed" stroke={COLORS.secondary} strokeWidth={2} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 4. Pie Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Patient Distribution</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.pie}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={90}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    <Cell fill={COLORS.primary} />
                                    <Cell fill={COLORS.secondary} />
                                    <Cell fill={COLORS.warning} />
                                    <Cell fill={COLORS.purple} />
                                    <Cell fill={COLORS.pink} />
                                </Pie>
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 5. Radar Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Performance Metrics</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data.radar}>
                                <PolarGrid stroke="rgba(148,163,184,0.3)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-gray-400)', fontSize: 11 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--color-gray-400)' }} />
                                <Radar name="Current" dataKey="current" stroke={COLORS.primary} fill={COLORS.primary} fillOpacity={0.5} strokeWidth={2} />
                                <Radar name="Target" dataKey="target" stroke={COLORS.secondary} fill={COLORS.secondary} fillOpacity={0.3} strokeWidth={2} />
                                <Legend />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 6. Scatter Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Age vs Health Score</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} type="number" dataKey="x" name="Age" domain={[0, 100]} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} type="number" dataKey="y" name="Health Score" domain={[0, 100]} />
                                <ZAxis type="number" dataKey="z" range={[40, 300]} name="BMI" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Scatter name="Male" data={data.scatter.slice(0, 40)} fill={COLORS.primary} />
                                <Scatter name="Female" data={data.scatter.slice(40)} fill={COLORS.pink} />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 7. Radial Bar Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Bed Occupancy Rates</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart
                                innerRadius="15%"
                                outerRadius="90%"
                                data={data.radial}
                                startAngle={180}
                                endAngle={0}
                            >
                                <RadialBar
                                    label={{ fill: '#fff', position: 'insideStart', fontSize: 12 }}
                                    background
                                    dataKey="uv"
                                    cornerRadius={8}
                                />
                                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px', bottom: 20 }} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                            </RadialBarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 8. Composed Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Financial Overview</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={data.composed}>
                                <defs>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={COLORS.purple} stopOpacity={0.6} />
                                        <stop offset="95%" stopColor={COLORS.purple} stopOpacity={0.1} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="month" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Area type="monotone" dataKey="profit" fill="url(#colorProfit)" stroke={COLORS.purple} strokeWidth={2} />
                                <Bar dataKey="revenue" barSize={24} fill={COLORS.primary} radius={[6, 6, 0, 0]} />
                                <Line type="monotone" dataKey="expenses" stroke={COLORS.red} strokeWidth={2} dot={{ r: 4 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 9. Stacked Bar Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Daily Appointments</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data.stacked}
                                margin={{
                                    top: 20,
                                    right: 30,
                                    left: 0,
                                    bottom: 5,
                                }}
                                barSize={32}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="day" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Bar dataKey="morning" stackId="a" fill={COLORS.primary} radius={[0, 0, 0, 0]} />
                                <Bar dataKey="afternoon" stackId="a" fill={COLORS.secondary} radius={[0, 0, 0, 0]} />
                                <Bar dataKey="evening" stackId="a" fill={COLORS.warning} radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 10. Area Chart with Gradient */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Revenue Gradient</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.area}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={COLORS.purple} stopOpacity={0.8} />
                                        <stop offset="95%" stopColor={COLORS.purple} stopOpacity={0.05} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke={COLORS.purple}
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 11. Line Chart with Reference Line */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Target vs Actual</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.line}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Line type="monotone" dataKey="appointments" stroke={COLORS.primary} strokeWidth={2} dot={{ r: 5 }} />
                                <ReferenceLine y={600} label={{ value: "Target: 600", fill: COLORS.red, fontSize: 12 }} stroke={COLORS.red} strokeDasharray="5 5" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 12. Bar Chart with Custom Shape */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Rounded Bars</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.bar} margin={{ top: 10, right: 20, left: -10, bottom: 10 }} barSize={28}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 11 }} tickLine={false} axisLine={false} angle={-15} textAnchor="end" height={60} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Bar
                                    dataKey="value"
                                    fill={COLORS.info}
                                    shape={({ x, y, width, height }) => (
                                        <rect
                                            x={x}
                                            y={y}
                                            width={width}
                                            height={height}
                                            rx={8}
                                            fill={COLORS.info}
                                        />
                                    )}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 13. Donut Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Service Distribution</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.pie}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    <Cell fill={COLORS.primary} />
                                    <Cell fill={COLORS.secondary} />
                                    <Cell fill={COLORS.warning} />
                                    <Cell fill={COLORS.purple} />
                                    <Cell fill={COLORS.pink} />
                                </Pie>
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Donut Chart</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.pie}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.pie.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index % Object.keys(COLORS).length]} />
                                    ))}
                                </Pie>
                                <Tooltip background="none" cursor={{ fill: 'transparent' }} contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 14. Stacked Area Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Revenue Breakdown</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={data.area}
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Area type="monotone" dataKey="revenue" stackId="1" stroke={COLORS.primary} fill={COLORS.primary} fillOpacity={0.8} />
                                <Area type="monotone" dataKey="visits" stackId="1" stroke={COLORS.secondary} fill={COLORS.secondary} fillOpacity={0.8} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 15. Line Chart with Brush */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Interactive Timeline</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.line}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Line type="monotone" dataKey="completed" stroke={COLORS.secondary} strokeWidth={3} />
                                <Brush dataKey="name" height={30} stroke={COLORS.secondary} fill="rgba(16, 185, 129, 0.1)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 17. Customized Label Pie Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Department Breakdown</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.pie}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={90}
                                    dataKey="value"
                                    // label={( { name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                    label={{ 
    dy: 10, 
    fill: '#333', 
    fontSize: 12,
    formatter: (value, name, props) => `${(props.percent * 100).toFixed(0)}%`
  }}
                                    // label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                    //     const RADIAN = Math.PI / 180;
                                    //     const radius = outerRadius * 1.2; 
                                    //     const x = cx + radius * Math.cos(-midAngle * RADIAN);
                                    //     const y = cy + radius * Math.sin(-midAngle * RADIAN);

                                    //     return (
                                    //     <text
                                    //         x={x}
                                    //         y={y}
                                    //         textAnchor={x > cx ? 'start' : 'end'}
                                    //         dominantBaseline="central"
                                    //         style={{ fontSize: '12px', fontWeight: 'bold' }}
                                    //         dy={5}
                                    //     >
                                    //         {`${(percent * 100).toFixed(0)}%`}
                                    //     </text>
                                    //     );
                                    // }}
                                >
                                    <Cell fill={COLORS.info} />
                                    <Cell fill={COLORS.secondary} />
                                    <Cell fill={COLORS.warning} />
                                    <Cell fill={COLORS.purple} />
                                    <Cell fill={COLORS.red} />
                                </Pie>
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 18. Synchronized Charts */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Linked Charts</h3>
                    <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={data.line}
                                syncId="anyId"
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Line type="monotone" dataKey="appointments" stroke={COLORS.primary} strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="h-40 mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={data.line}
                                syncId="anyId"
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Line type="monotone" dataKey="completed" stroke={COLORS.secondary} strokeWidth={2} />
                                <Brush dataKey="name" height={25} stroke={COLORS.secondary} fill="rgba(16, 185, 129, 0.1)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 19. Customized Dot Line Chart */}
                <Card >
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Styled Data Points</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.line}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #E5E7EB', borderRadius: 8 }} />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="appointments"
                                    stroke={COLORS.purple}
                                    strokeWidth={3}
                                    dot={{ fill: COLORS.pink, strokeWidth: 3, r: 6, stroke: '#fff' }}
                                    activeDot={{ r: 9, fill: COLORS.pink }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 20. Custom Content in Tooltip */}
                <Card>
                    <h3 className="text-lg font-semibold mb-4 dark:text-white">Enhanced Tooltip</h3>
                    <div className="h-68">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.bar} margin={{ top: 10, right: 20, left: -10, bottom: 10 }} barSize={28}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                                <XAxis dataKey="name" tick={{ fill: 'var(--color-gray-400)', fontSize: 11 }} tickLine={false} axisLine={false} angle={-15} textAnchor="end" height={60} />
                                <YAxis tick={{ fill: 'var(--color-gray-400)', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: 'rgba(2, 169, 210, 0.1)' }}
                                    content={({ active, payload, label }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-white dark:bg-gray-800 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg shadow-xl">
                                                    <p className="font-bold text-base mb-1">{label}</p>
                                                    <p className="text-sm font-semibold" style={{ color: COLORS.primary }}>
                                                        Patients: {payload[0].value.toLocaleString()}
                                                    </p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Bar dataKey="value" fill={COLORS.primary} radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default Recharts;
