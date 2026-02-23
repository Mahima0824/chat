import React, { useMemo, useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badges from '../../components/ui/Badges';
import Modal from '../../components/ui/Modal';
import DropDown from '../../components/ui/DropDown';
import BasicTables from '../../components/tables/BasicTables';
import { FiCalendar, FiChevronRight, FiDownload, FiFilter, FiMapPin, FiPackage, FiPlus, FiRefreshCw, FiSearch, FiTruck, FiTrendingUp, FiClock, FiTrash, FiCheckCircle, FiCheck } from 'react-icons/fi';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import CountUp from 'react-countup';
import truck from "../../assets/truck2.png";

// Custom Checkbox Component
const CustomCheckbox = ({ checked = false, onChange, className = '' }) => {
    return (
        <button type="button" onClick={onChange} role="checkbox" aria-checked={checked}
            className={`inline-flex items-center justify-center w-4 h-4 rounded-md border transition-colors duration-150 ${checked ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-transparent hover:border-primary-400 dark:hover:border-primary-500'} ${className}`}
        >
            <FiCheck className="w-3.5 h-3.5" />
        </button>
    );
};

const parcelsSeed = [
  { id: 'LK 2391 2330 78', type: 'Courier', from: 'Lincoln st. 34/a', date: '25 Jan 2020', status: 'Transit', price: 10, origin: 'London', dest: 'Edinburgh' },
  { id: 'LK 2391 2329 32', type: 'Shipping', from: 'London - Edinburgh', date: '21 Jan 2020', status: 'Transit', price: 78, origin: 'London', dest: 'Edinburgh' },
  { id: 'LK 2391 2326 12', type: 'Shipping', from: 'Edinburgh - London', date: '29 Dec 2019', status: 'Delivered', price: 120, origin: 'Edinburgh', dest: 'London' },
  { id: 'LK 2391 2310 10', type: 'Courier', from: 'A214 st. 12', date: '29 Dec 2019', status: 'New', price: 110, origin: 'London', dest: 'England' },
]

const statusColor = (s) => ({
  New: 'primary',
  Transit: 'info',
  Delivered: 'success',
  Delayed: 'danger'
}[s] || 'secondary')

const Orders = () => {
  const [parcels, setParcels] = useState(parcelsSeed)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(5)
  const [modal, setModal] = useState({ open: false, item: null })
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState(new Set())
  const [form, setForm] = useState({
    id: '', type: 'Courier', from: '', date: '', status: 'New', price: 0, origin: 'London', dest: 'Edinburgh'
  })

  const kpis = useMemo(() => {
    const total = parcels.length
    const inTransit = parcels.filter(p=>p.status==='Transit').length
    const delivered = parcels.filter(p=>p.status==='Delivered').length
    const delayed = parcels.filter(p=>p.status==='Delayed').length
    return { total, inTransit, delivered, delayed }
  }, [parcels])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = parcels.filter(p => {
      const qOk = !q || `${p.id} ${p.type} ${p.from}`.toLowerCase().includes(q)
      const sOk = status==='All' || p.status===status
      return qOk && sOk
    })
    // sort by date descending by default
    list = [...list].sort((a,b) => new Date(b.date) - new Date(a.date))
    return list
  }, [parcels, query, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = useMemo(() => {
    const start = (page-1)*pageSize
    return filtered.slice(start, start+pageSize)
  }, [filtered, page, pageSize])

  const totalCost = useMemo(() => filtered.reduce((a,b)=>a + (b.price || 0), 0), [filtered])
  const selectedTotal = useMemo(() => {
    if (!selected || selected.size===0) return 0
    return parcels.filter(p=>selected.has(p.id)).reduce((a,b)=> a + (b.price||0), 0)
  }, [selected, parcels])

  const openDetail = (item) => setModal({ open: true, item })
  const closeDetail = () => setModal({ open: false, item: null })
  const openCreate = () => setCreateOpen(true)
  const closeCreate = () => setCreateOpen(false)
  const submitCreate = () => {
    if (!form.id || !form.from || !form.date) return
    setParcels(prev => [{...form, price: Number(form.price)||0}, ...prev])
    setForm({ id:'', type:'Courier', from:'', date:'', status:'New', price:0, origin:'London', dest:'Edinburgh' })
    closeCreate()
  }

  const toggleSelect = (id) => setSelected(prev => {
    const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n
  })
  const clearSelection = () => setSelected(new Set())
  const markDelivered = () => {
    if (selected.size===0) return
    setParcels(prev => prev.map(p => selected.has(p.id) ? { ...p, status: 'Delivered' } : p))
    clearSelection()
  }
  const bulkDelete = () => {
    if (selected.size===0) return
    setParcels(prev => prev.filter(p => !selected.has(p.id)))
    clearSelection()
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h1>
          <p className="text-gray-600 dark:text-gray-400">Choose delivery options, track parcels, and manage costs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="soft" color="primary" size="sm" leftIcon={<FiDownload />}>Export</Button>
          <Button color="primary" size="sm" leftIcon={<FiPlus />} onClick={openCreate}>Create Order</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid 2xs:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">Total Orders</div>
              <div className="text-xl font-semibold text-gray-900 dark:text-white">
                <CountUp end={kpis.total} duration={2.5} separator="," />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-primary-500/10 text-primary-600 dark:bg-primary-900/20"><FiPackage /></div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">In Transit</div>
              <div className="text-xl font-semibold text-gray-900 dark:text-white">
                <CountUp end={kpis.inTransit} duration={2.5} separator="," />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20"><FiTruck /></div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">Delivered</div>
              <div className="text-xl font-semibold text-gray-900 dark:text-white">
                <CountUp end={kpis.delivered} duration={2.5} separator="," />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20"><FiTrendingUp /></div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">Delayed</div>
              <div className="text-xl font-semibold text-gray-900 dark:text-white">
                <CountUp end={kpis.delayed} duration={2.5} separator="," />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-900/20"><FiClock /></div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
        {/* Left main column (2/3) */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Promo/Hero */}
          <Card className="overflow-hidden relative bg-gradient-to-r from-emerald-50 via-amber-50 to-white dark:from-emerald-900/10 dark:via-amber-900/10 dark:to-transparent">
            <div className="relative rounded-lg">
              {/* decorative dots */}
              <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-emerald-200/30 blur-2xl" />
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-amber-200/30 blur-2xl" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center relative z-10">
                <div className="md:col-span-2">
                  <div className="text-2xl font-semibold text-gray-900 dark:text-white">Choose the most convenient delivery</div>
                  <div className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Add a new parcel and track it in real-time across our network.</div>

                  {/* feature chips */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-[11px] px-2 py-1 rounded-md bg-white text-gray-700 border border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 inline-flex items-center gap-1"> <FiTruck /> Fast pickup</span>
                    <span className="text-[11px] px-2 py-1 rounded-md bg-white text-gray-700 border border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 inline-flex items-center gap-1"> <FiMapPin /> Live tracking</span>
                    <span className="text-[11px] px-2 py-1 rounded-md bg-white text-gray-700 border border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 inline-flex items-center gap-1"> <FiPackage /> Insurance</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button color="primary" leftIcon={<FiPlus />}>Add a new parcel</Button>
                    <Button variant="soft" color="gray" leftIcon={<FiFilter />}>Filters</Button>
                  </div>
                </div>
                <div className="relative">
                  <img src={truck} alt="Delivery truck" className="w-72 md:w-5xl drop-shadow-xl select-none pointer-events-none" />
                </div>
              </div>
            </div>
          </Card>

          {/* Toolbar */}
          <Card>
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex-1">
                <Input type="text" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search parcels, ID, address..." prefix={<FiSearch />} />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="soft" color="gray" leftIcon={<FiRefreshCw />}>Refresh</Button>
                <Button variant="soft" color="secondary" leftIcon={<FiDownload />}>Export</Button>
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800/60 rounded-lg px-2 py-1">
                  <FiCalendar className="text-gray-500" />
                  <span className="text-[12px] text-gray-700 dark:text-gray-300">01.02.19 - 25.01.20</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Parcels list */}
          <Card>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
              <div className="text-sm font-semibold text-gray-900 dark:text-white">Your parcels</div>
              <div className="flex items-center gap-2 flex-wrap">
                {['All','New','Transit','Delivered','Delayed'].map(s => (
                  <button key={s} onClick={()=>{ setStatus(s); setPage(1) }} className={`text-[11px] px-2 py-1 rounded-md border ${status===s ? 'bg-primary-500/10 border-primary/20 text-primary-700 dark:bg-primary-900/20 dark:border-primary-800' : 'bg-white dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'}`}>{s}</button>
                ))}
              </div>
            </div>
            
            <BasicTables variant="hover" size="md" color="primary" rounded={true} shadow={false} responsive={true} data={paged}
              columns={[
                {
                  key: 'select',
                  label: '',
                  render: (_, row) => (
                    <CustomCheckbox 
                      checked={selected.has(row.id)} 
                      onChange={() => toggleSelect(row.id)} 
                    />
                  )
                },
                {
                  key: 'package',
                  label: '',
                  render: () => (
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 flex items-center justify-center text-primary-600">
                      <FiPackage />
                    </div>
                  )
                },
                {
                  key: 'details',
                  label: 'Order Details',
                  render: (_, row) => (
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badges size="sm" variant="soft" color={row.type === 'Shipping' ? 'warning' : 'teal'}>
                          {row.type}
                        </Badges>
                        <div className="text-sm text-gray-900 dark:text-white">{row.from}</div>
                      </div>
                      <div className="text-[12px] text-gray-500 dark:text-gray-400">
                        {row.id} • {row.date} • {row.origin} → {row.dest}
                      </div>
                    </div>
                  )
                },
                {
                  key: 'status',
                  label: 'Status',
                  render: (_, row) => (
                    <div className="flex flex-col w-fit gap-1">
                      <div className="hidden md:inline-block text-[12px] text-gray-600 dark:text-gray-300">
                        {row.status}
                      </div>
                      <Badges size="sm" variant="soft" color={statusColor(row.status)}>
                        {row.status}
                      </Badges>
                    </div>
                  )
                },
                {
                  key: 'price',
                  label: 'Price',
                  render: (_, row) => (
                    <div className="text-right font-medium text-gray-900 dark:text-white">
                      ${row.price}
                    </div>
                  )
                },
                {
                  key: 'actions',
                  label: 'Actions',
                  render: (_, row) => (
                    <Button size="sm" variant="soft" color="gray" rightIcon={<FiChevronRight />} onClick={() => openDetail(row)}>Details</Button>
                  )
                }
              ]}
            />
            
            {selected.size > 0 && (
              <div className="pt-3 flex items-center justify-between">
                <div className="text-[12px] text-gray-500 dark:text-gray-400">
                  {selected.size} selected • Total ${selectedTotal.toFixed(2)}
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" color="primary" leftIcon={<FiCheckCircle />} onClick={markDelivered}>Mark Delivered</Button>
                  <Button size="sm" variant="soft" color="danger" leftIcon={<FiTrash />} onClick={bulkDelete}>Delete</Button>
                </div>
              </div>
            )}
            
            {/* Pagination */}
            <div className="pt-3 flex items-center justify-between text-[12px] text-gray-500 dark:text-gray-400">
              <div>Page {page} of {totalPages}</div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="soft" color="gray" disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</Button>
                <Button size="sm" variant="soft" color="gray" disabled={page===totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))}>Next</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right summary panel */}
        <div className="space-y-4 sm:space-y-6">
          <Card className="overflow-hidden">
            <div className="h-48 rounded-xl overflow-hidden">
              {(() => {
                // Simple geocode for demo only (hardcoded city center coords)
                const city = {
                  London: [51.5074, -0.1278],
                  Edinburgh: [55.9533, -3.1883],
                  Mumbai: [19.076, 72.8777],
                  Delhi: [28.6139, 77.209],
                  Hyderabad: [17.385, 78.4867],
                  Bengaluru: [12.9716, 77.5946],
                  Pune: [18.5204, 73.8567],
                  Jaipur: [26.9124, 75.7873],
                  Chennai: [13.0827, 80.2707],
                  Kolkata: [22.5726, 88.3639],
                  Surat: [21.1702, 72.8311],
                  Ahmedabad: [23.0225, 72.5714],
                }
                const first = filtered[0]
                const a = city[first?.origin] || city.London
                const b = city[first?.dest] || city.Edinburgh
                const center = [(a[0]+b[0])/2, (a[1]+b[1])/2]
                const truckIcon = new L.Icon({
                  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                  iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34], shadowSize: [41,41]
                })
                return (
                  <MapContainer center={center} zoom={5} scrollWheelZoom={false} className="h-full w-full">
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
                    <Marker position={a} icon={truckIcon}><Popup>Origin: {first?.origin}</Popup></Marker>
                    <Marker position={b} icon={truckIcon}><Popup>Destination: {first?.dest}</Popup></Marker>
                    <Polyline positions={[a,b]} color="#22c55e" />
                  </MapContainer>
                )
              })()}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <div className="text-[11px] text-gray-500">Sender</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Valera Meladze</div>
                <div className="text-[12px] text-gray-500 dark:text-gray-400">Lincoln st. 34/a, London</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <div className="text-[11px] text-gray-500">Receiver</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Tom Hardy</div>
                <div className="text-[12px] text-gray-500 dark:text-gray-400">Milton St. 104, Edinburgh</div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Tracking</div>
            <div className="space-y-3">
              {[
                { title: 'Delivered', sub: 'Edinburgh, England', time: '26 Jan, 11:45 AM', color: 'success' },
                { title: 'Transit', sub: 'London, England', time: '21 Jan, 04:00 PM', color: 'info' },
                { title: 'New', sub: 'London, England', time: '21 Jan, 10:20 AM', color: 'primary' },
              ].map((s, i)=> (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-0.5 w-2 h-2 rounded-full bg-${s.color}-500`} />
                  <div>
                    <div className="text-sm text-gray-900 dark:text-white">{s.title}</div>
                    <div className="text-[12px] text-gray-500 dark:text-gray-400">{s.sub}</div>
                    <div className="text-[11px] text-gray-400">{s.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-gray-900 dark:text-white">Total cost:</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">${totalCost.toFixed(2)}</div>
            </div>
            <Button className="mt-3 w-full" color="primary">Payment</Button>
          </Card>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal open={modal.open} size="md" color="primary"
        onClose={closeDetail}
        title="Parcel Details"
        primaryAction={{ label: 'Close', onClick: closeDetail }}
      >
        {modal.item && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-500/10 dark:bg-primary-900/20 flex items-center justify-center text-primary-600"><FiPackage /></div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{modal.item.type} • {modal.item.id}</div>
                <div className="text-[12px] text-gray-500 dark:text-gray-400">{modal.item.from}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <div className="text-[11px] text-gray-500">Origin</div>
                <div className="text-sm text-gray-900 dark:text-white">{modal.item.origin}</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <div className="text-[11px] text-gray-500">Destination</div>
                <div className="text-sm text-gray-900 dark:text-white">{modal.item.dest}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badges size="sm" variant="soft" color={statusColor(modal.item.status)}>{modal.item.status}</Badges>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">Date: {modal.item.date}</div>
              <div className="text-[12px] text-gray-500 dark:text-gray-400">Price: ${modal.item.price}</div>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Order Modal */}
      <Modal isOverflow={false} open={createOpen} onClose={closeCreate} title="Create Order" size="md" color="primary" primaryAction={{ label: 'Create', onClick: submitCreate }} secondaryAction={{ label: 'Cancel', onClick: closeCreate }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input value={form.id} onChange={(e)=>setForm(s=>({...s, id:e.target.value}))} placeholder="Order ID (e.g., ORD-1234)" />
          <DropDown block justify={false} label={form.type} color="primary" variant="outline"
            items={[
              { id:'Courier', label:'Courier', onClick:()=>setForm(s=>({...s, type:'Courier'})) },
              { id:'Shipping', label:'Shipping', onClick:()=>setForm(s=>({...s, type:'Shipping'})) },
            ]}
          />
          <Input value={form.from} onChange={(e)=>setForm(s=>({...s, from:e.target.value}))} placeholder="From / Address" />
          <Input value={form.date} onChange={(e)=>setForm(s=>({...s, date:e.target.value}))} placeholder="Date (e.g., 25 Jan 2025)" />
          <DropDown block label={form.status} color="primary" variant="outline"
            items={['New','Transit','Delivered','Delayed'].map(st => ({ id: st, label: st, onClick:()=>setForm(s=>({...s, status: st})) }))}
          />
          <Input type="number" value={form.price} onChange={(e)=>setForm(s=>({...s, price:e.target.value}))} placeholder="Price" />
          <Input value={form.origin} onChange={(e)=>setForm(s=>({...s, origin:e.target.value}))} placeholder="Origin City" />
          <Input value={form.dest} onChange={(e)=>setForm(s=>({...s, dest:e.target.value}))} placeholder="Destination City" />
        </div>
      </Modal>
    </div>
  )
}

export default Orders;
