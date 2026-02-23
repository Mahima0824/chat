import React, { useRef, useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { Draggable } from "@fullcalendar/interaction";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FiPlus } from "react-icons/fi";

export default function Calender() {
  const [events, setEvents] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", time: "09:00", color: "#027F80" });
  const [formError, setFormError] = useState("");
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", date: "", time: "09:00", color: "#027F80" });
  const [openDropTime, setOpenDropTime] = useState(false);
  const [dropDraft, setDropDraft] = useState({ title: "", date: "", time: "", color: "#027F80" });

  // Sidebar draggable events
  const sidebarRef = useRef(null);

  useEffect(() => {
    const draggableEl = sidebarRef.current;
    if (!draggableEl) return;
    new Draggable(draggableEl, {
      itemSelector: ".ext-event",
      eventData: (eventEl) => ({
        title: eventEl.getAttribute("data-title") || eventEl.innerText,
        backgroundColor: eventEl.getAttribute("data-color"),
      }),
    });
  }, []);

  const colors = ["var(--color-primary-600)", "var(--color-emerald-600)", "var(--color-blue-600)", "var(--color-yellow-600)", "var(--color-rose-600)", "var(--color-violet-600)"];

  const toHHMM = (d) => {
    if (!d) return "09:00";
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  };

  const combineDateTime = (dateStr, timeStr) => {
    try {
      const [h, m] = (timeStr || '00:00').split(':').map(Number);
      const dt = new Date(dateStr);
      dt.setHours(isNaN(h)?0:h, isNaN(m)?0:m, 0, 0);
      return dt;
    } catch { return new Date(dateStr); }
  };

  const handleCreate = () => {
    setFormError("");
    if (!form.title.trim() || !form.date) {
      setFormError("Please provide title and date.");
      return;
    }
    const start = combineDateTime(form.date, form.time);
    const id = String(Date.now()) + Math.random().toString(36).slice(2, 6);
    setEvents((prev) => [...prev, { id, title: form.title.trim(), start, allDay: false, backgroundColor: form.color }]);
    setOpenCreate(false);
    setForm({ title: "", date: "", time: "09:00", color: form.color });
  };

  const openEditModalFor = (calEvent) => {
    // calEvent is FullCalendar's EventApi
    const id = calEvent.id || null;
    setSelectedId(id);
    const start = calEvent.start;
    setEditForm({
      title: calEvent.title || "",
      date: start ? new Date(start.getTime() - start.getTimezoneOffset()*60000).toISOString().slice(0,10) : "",
      time: toHHMM(start),
      color: calEvent.backgroundColor || calEvent.extendedProps?.backgroundColor || "#027F80",
    });
    setOpenEdit(true);
  };

  const handleUpdate = () => {
    if (!selectedId) { setOpenEdit(false); return; }
    if (!editForm.title.trim() || !editForm.date) return;
    const start = combineDateTime(editForm.date, editForm.time);
    setEvents(prev => prev.map(ev => ev.id === selectedId ? { ...ev, title: editForm.title.trim(), start, allDay: false, backgroundColor: editForm.color } : ev));
    setOpenEdit(false);
  };

  const handleDelete = () => {
    if (!selectedId) { setOpenEdit(false); return; }
    setEvents(prev => prev.filter(ev => ev.id !== selectedId));
    setOpenEdit(false);
  };

  return (
    <div className="flex flex-col gap-4 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calendar</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Manage logistics events and schedules</p>
        </div>
        <div className="flex items-center gap-3">
          <Button color="primary" variant="soft" size="sm" leftIcon={<FiPlus />} onClick={() => setOpenCreate(true)}>Create Event</Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        {/* Left Sidebar */}
        <div className="col-span-12 md:col-span-4 xl:col-span-3">
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 card-shadow">
            <p className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Drag and drop</p>
            <p className="text-xs text-gray-500 mb-4">Drag an item onto a date to create an event.</p>

            <div ref={sidebarRef} className="space-y-2">
              <div className="ext-event flex items-center gap-2 px-3 bg-primary-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#34d399" data-title="Delivery Schedule">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Delivery Schedule
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-blue-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#3b82f6" data-title="Fleet Maintenance" >
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Fleet Maintenance
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-amber-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#f59e0b" data-title="Inventory Check">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Inventory Check
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-rose-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#f87171" data-title="Supplier Meeting">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Supplier Meeting
              </div>
              {/* More presets */}
              <div className="ext-event flex items-center gap-2 px-3 bg-violet-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#8b5cf6" data-title="Route Planning">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Route Planning
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-teal-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#14b8a6" data-title="Driver Training">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Driver Training
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-indigo-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#6366f1" data-title="Shipment Review">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Shipment Review
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-sky-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#0ea5e9" data-title="Warehouse Audit">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Warehouse Audit
              </div>
              <div className="ext-event flex items-center gap-2 px-3 bg-emerald-600 py-2 rounded-lg text-white text-sm shadow-sm cursor-move select-none" data-color="#10b981" data-title="Team Standup">
                <span className="w-2 h-2 rounded-full bg-white/80"></span> Team Standup
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 p-3 text-xs text-gray-500">
              Tip: You can drag again to other dates to move events inside the calendar.
            </div>
          </div>
        </div>

        {/* Calendar Section */}
        <div className="col-span-12 md:col-span-8 xl:col-span-9">
          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 card-shadow overflow-hidden">
            {/* Card header strip and legend */}
            <div className="mb-2 flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#34d399' }}></span> Green
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#3b82f6' }}></span> Blue
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#f59e0b' }}></span> Amber
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#f87171' }}></span> Rose
                </span>
              </div>
            </div>
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              editable={true}
              droppable={true}
              events={events}
              headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
              eventTimeFormat={{ hour: 'numeric', minute: '2-digit', meridiem: 'short' }}
              dayMaxEventRows={3}
              eventDisplay="block"
              eventReceive={(info) => {
                // Prevent duplicate: remove temp event, then add to state
                const date = info.event.start ? new Date(info.event.start.getTime() - info.event.start.getTimezoneOffset()*60000).toISOString().slice(0,10) : '';
                const color = info.event.backgroundColor || info.event.extendedProps?.backgroundColor || '#027F80';
                const title = info.event.title;
                info.event.remove();
                setDropDraft({ title, date, time: toHHMM(new Date()), color });
                setOpenDropTime(true);
              }}
              eventClick={(info) => {
                info.jsEvent.preventDefault();
                openEditModalFor(info.event);
              }}
            />
          </div>
        </div>
      </div>

      {/* Create Event Modal */}
      <Modal open={openCreate} size="sm" color="primary" variant="soft"
        onClose={() => setOpenCreate(false)}
        title="Create New Event"
        description="Add a title, pick a date and color."
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Title</label>
            <Input value={form.title} onChange={(e)=>setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. Sprint Planning" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Date</label>
              <Input type="date" value={form.date} onChange={(e)=>setForm(f=>({...f,date:e.target.value}))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Time</label>
              <Input type="time" value={form.time} onChange={(e)=>setForm(f=>({...f,time:e.target.value}))} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Color</label>
            <div className="flex items-center gap-2">
              {colors.map((c)=> (
                <button key={c} type="button" onClick={()=>setForm(f=>({...f,color:c}))} className={`h-7 w-7 rounded-full ring-2 ${form.color===c? 'ring-primary-500' : 'ring-transparent'}`} style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
          {formError && <div className="text-rose-500 text-sm">{formError}</div>}
          <div className="pt-1 flex justify-end gap-2">
            <Button variant="outline" onClick={()=>setOpenCreate(false)}>Cancel</Button>
            <Button color="primary" onClick={handleCreate}>Create</Button>
          </div>
        </div>
      </Modal>

      {/* Set Time for Dropped Event */}
      <Modal open={openDropTime} size="sm" color="primary" variant="soft"
        onClose={()=>setOpenDropTime(false)}
        title="Set Event Time"
        description="Choose a time for the dropped event."
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Title</label>
              <Input value={dropDraft.title} onChange={(e)=>setDropDraft(f=>({...f,title:e.target.value}))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Time</label>
              <Input type="time" value={dropDraft.time} onChange={(e)=>setDropDraft(f=>({...f,time:e.target.value}))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Date</label>
              <Input type="date" value={dropDraft.date} onChange={(e)=>setDropDraft(f=>({...f,date:e.target.value}))} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Color</label>
              <div className="flex items-center gap-2">
                {colors.map((c)=> (
                  <button key={c} type="button" onClick={()=>setDropDraft(f=>({...f,color:c}))} className={`h-7 w-7 rounded-full ring-2 ${dropDraft.color===c? 'ring-primary-500' : 'ring-transparent'}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
          <div className="pt-1 flex justify-end gap-2">
            <Button variant="outline" onClick={()=>setOpenDropTime(false)}>Cancel</Button>
            <Button color="primary" onClick={()=>{
              if (!dropDraft.title.trim() || !dropDraft.date) { setOpenDropTime(false); return; }
              const id = String(Date.now()) + Math.random().toString(36).slice(2, 6);
              const start = combineDateTime(dropDraft.date, dropDraft.time || toHHMM(new Date()));
              setEvents(prev=>[...prev, { id, title: dropDraft.title.trim(), start, allDay:false, backgroundColor: dropDraft.color }]);
              setOpenDropTime(false);
            }}>Add</Button>
          </div>
        </div>
      </Modal>

      {/* Edit Event Modal */}
      <Modal open={openEdit} size="sm" color="primary" variant="soft"
        onClose={() => setOpenEdit(false)}
        title="Edit Event"
        description="Update details or delete this event."
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Title</label>
            <Input value={editForm.title} onChange={(e)=>setEditForm(f=>({...f,title:e.target.value}))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Date</label>
              <Input type="date" value={editForm.date} onChange={(e)=>setEditForm(f=>({...f,date:e.target.value}))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Time</label>
              <Input type="time" value={editForm.time} onChange={(e)=>setEditForm(f=>({...f,time:e.target.value}))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Color</label>
              <div className="flex items-center gap-2">
                {colors.map((c)=> (
                  <button key={c} type="button" onClick={()=>setEditForm(f=>({...f,color:c}))} className={`h-7 w-7 rounded-full ring-2 ${editForm.color===c? 'ring-primary-500' : 'ring-transparent'}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
          <div className="pt-1 flex justify-between gap-2">
            <Button variant="outline" color="danger" onClick={handleDelete}>Delete</Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={()=>setOpenEdit(false)}>Cancel</Button>
              <Button color="primary" onClick={handleUpdate}>Update</Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
