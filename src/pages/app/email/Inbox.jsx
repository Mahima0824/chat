import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArchive, FiTrash2, FiSearch, FiStar, FiMenu, FiCheck } from 'react-icons/fi';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import EmailSidebar from '../../../components/email/EmailSidebar';
import Input from '../../../components/ui/Input';
import img1 from "../../../assets/user/avatar-1.jpg";
import img2 from "../../../assets/user/avatar-2.jpg";
import img3 from "../../../assets/user/avatar-3.jpg";
import img4 from "../../../assets/user/avatar-4.jpg";
import img5 from "../../../assets/user/avatar-5.jpg";
import img6 from "../../../assets/user/avatar-6.jpg";
import img7 from "../../../assets/user/avatar-7.jpg";
import img8 from "../../../assets/user/avatar-8.jpg";
import Avatar from '../../../components/ui/Avatar';

// Fancy checkbox for mail selection
const MailCheck = ({ checked = false, onToggle, className = '', stopProp = true }) => {
  const toggle = (e) => {
    if (stopProp) e.stopPropagation();
    onToggle && onToggle(!checked);
  };
  return (
    <button type="button" onClick={toggle} role="checkbox" aria-checked={checked}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-md border transition-colors duration-150 ${checked ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-transparent hover:border-primary-400 dark:hover:border-primary-500'} ${className}`}
    >
      <FiCheck className="w-3.5 h-3.5" />
    </button>
  );
};

const sampleEmails = Object.freeze([
  { id: '1', fromName: 'Fleet Operations', fromEmail: 'fleet@fleetyu.com', subject: 'Truck maintenance schedule updated', snippet: 'Hi, the maintenance schedule for fleet vehicles has been updated...', time: '10:24 AM', unread: true, starred: true, labels: ['Fleet', 'Maintenance'], avatar: img1, body: `Hey,\nWe have updated the maintenance schedule for all trucks. Please review and assign technicians.\nThanks!\n— Fleet Operations` },
  { id: '2', fromName: 'Supplier Payments', fromEmail: 'billing@supplier.com', subject: 'Invoice payment received – Order #45678', snippet: 'Your payment of $1500.00 has been received. Here is your receipt...', time: '9:05 AM', unread: true, starred: false, labels: ['Billing'], avatar: img2, body: `Hi Fleetyu,\nWe have received your payment of $1500.00 for Order #45678. Invoice attached.\nThanks,\nSupplier Payments` },
  { id: '3', fromName: 'Logistics Support', fromEmail: 'support@logistics.com', subject: 'New route optimization update', snippet: 'feat: improved route planning for deliveries...', time: 'Yesterday', unread: false, starred: false, labels: ['Operations'], avatar: img3, body: `Update #128: Route optimization for better efficiency.\nPlease review and implement.` },
  { id: '4', fromName: 'Warehouse Team', fromEmail: 'warehouse@fleetyu.com', subject: 'Weekly inventory summary ready', snippet: 'Your warehouse summary for this week: 500 items processed...', time: 'Mon', unread: false, starred: true, labels: ['Inventory'], avatar: img4, body: `Here is your weekly inventory summary with highlights.\n— Warehouse Team` },
  { id: '5', fromName: 'Driver Recruitment', fromEmail: 'hr@fleetyu.com', subject: 'New driver onboarding confirmation', snippet: 'We are pleased to confirm the onboarding slot for new drivers...', time: 'Mar 8', unread: true, starred: false, labels: ['HR'], avatar: img5, body: `Hello,\nThis is to confirm the onboarding for new drivers on Friday at 11:00 AM.\nBest,\nDriver Recruitment` },
  { id: '6', fromName: 'Logistics Digest', fromEmail: 'digest@logistics.com', subject: 'This Week’s Logistics Insights', snippet: 'A quick pick for you on logistics trends this week...', time: 'Feb 28', unread: false, starred: false, labels: ['Updates'], avatar: img6, body: `Here are top logistics insights curated for you.\n— Logistics Digest` },
  { id: '7', fromName: 'Fleet Support', fromEmail: 'support@fleet.com', subject: 'New tracking settings applied', snippet: 'We’ve updated your GPS tracking rules as requested...', time: 'Mar 7', unread: false, starred: false, labels: ['Updates'], avatar: img7, body: `Your tracking settings were updated successfully.` },
  { id: '8', fromName: 'Cloud Storage', fromEmail: 'storage@cloud.com', subject: 'You can now use your expanded storage', snippet: 'Thanks for upgrading storage space for logistics data...', time: 'Feb 20', unread: false, starred: false, labels: ['Promotions'], avatar: img8, body: `Your storage has been upgraded for logistics files. Enjoy!` },
  { id: '9', fromName: 'Supply Chain Network', fromEmail: 'network@supply.com', subject: 'New supplier connections available', snippet: 'The following suppliers have been added to your network...', time: 'Feb 21', unread: true, starred: false, labels: ['Suppliers'], avatar: img1, body: `You have new supplier connections and notifications.` },
  { id: '10', fromName: 'Task Manager', fromEmail: 'tasks@fleetyu.com', subject: 'Task assigned: Review delivery routes', snippet: 'You have been assigned a task by Ops Manager...', time: 'Feb 24', unread: false, starred: false, labels: ['Operations'], avatar: img2, body: `New task assigned to you. Please check the routes.` },
  { id: '11', fromName: 'Logistics News', fromEmail: 'news@logistics.io', subject: 'Weekly Logistics Roundup', snippet: 'We thought you might want some industry updates...', time: 'Feb 27', unread: false, starred: false, labels: ['News'], avatar: img3, body: `Enjoy the latest logistics industry updates.` },
  { id: '12', fromName: 'Team Lead', fromEmail: 'lead@fleetyu.com', subject: 'Regarding our fleet meeting', snippet: 'Great, see you on Thursday!', time: 'Feb 24', unread: false, starred: true, labels: ['Team'], avatar: img4, body: `See you on Thursday at 4 PM for fleet review.` },
  { id: '13', fromName: 'Andrew Zimmer', fromEmail: 'azimmer@supplier.com', subject: 'New Supplier Agreement Confirmed', snippet: 'You’ve been confirmed! Welcome to our supply network...', time: 'Mar 8', unread: true, starred: false, labels: ['Suppliers'], avatar: img5, body: `Welcome to our supplier network.` },
  { id: '14', fromName: 'Driver Updates', fromEmail: 'drivers@fleetyu.com', subject: 'Latest delivery photos', snippet: 'Do you remember the route you planned...', time: '5:01 AM', unread: false, starred: false, labels: ['Deliveries'], avatar: img6, body: `Sharing photos from the latest deliveries.` },
  { id: '15', fromName: 'Maintenance Team', fromEmail: 'maintenance@fleetyu.com', subject: 'Fleet inspection scheduled', snippet: 'Hey, we need to inspect the trucks tomorrow...', time: 'Feb 23', unread: false, starred: false, labels: ['Maintenance'], avatar: img7, body: `Fleet inspection scheduled for tomorrow morning.` },
  { id: '16', fromName: 'Invoices', fromEmail: 'billing@fleetyu.com', subject: 'Invoice #LOG234 is due', snippet: 'Please review the attached logistics invoice...', time: '8:45 AM', unread: true, starred: true, labels: ['Billing', 'Important'], avatar: img8, body: `Invoice #LOG234 is attached. Thank you.` },
  { id: '17', fromName: 'Operations Team', fromEmail: 'ops@fleetyu.com', subject: 'Review: New delivery protocols', snippet: 'Attached the updated delivery guidelines...', time: 'Yesterday', unread: true, starred: false, labels: ['Operations'], avatar: img1, body: `Please review the attached delivery protocols and leave comments.` },
  { id: '18', fromName: 'Calendar Alerts', fromEmail: 'alerts@fleetyu.com', subject: 'Event reminder: Fleet Standup', snippet: 'Starts in 30 minutes — Conference room', time: '11:30 AM', unread: true, starred: false, labels: ['Important', 'Team'], avatar: img2, body: `Reminder: Fleet Standup at 12:00 PM.` },
]);

const Inbox = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedEmails, setSelectedEmails] = useState(new Set());

  const emails = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = sampleEmails.filter(e => {
      const matchesQ = !q || [e.fromName, e.subject, e.snippet, e.fromEmail].join(' ').toLowerCase().includes(q);
      const matchesUnread = !onlyUnread || e.unread;
      const matchesStar = !onlyStarred || e.starred;
      return matchesQ && matchesUnread && matchesStar;
    });
    return filtered;
  }, [query, onlyUnread, onlyStarred]);

  const allSelected = emails.length > 0 && emails.every(e => selectedEmails.has(e.id));
  
  const toggleSelectAll = (checked) => {
    if (checked) {
      setSelectedEmails(new Set(emails.map(e => e.id)));
    } else {
      setSelectedEmails(new Set());
    }
  };

  const toggleEmailSelection = (emailId, checked) => {
    const newSet = new Set(selectedEmails);
    if (checked) {
      newSet.add(emailId);
    } else {
      newSet.delete(emailId);
    }
    setSelectedEmails(newSet);
  };

  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inbox</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Manage logistics emails and communications</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <EmailSidebar setComposeOpen={setComposeOpen} sampleEmails={sampleEmails} />
        </aside>

        {/* Main list */}
        <section className="col-span-1 lg:col-span-9">
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 card-shadow overflow-hidden">
          {/* Top bar */}
          <div className="p-2 md:p-3 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Mobile menu button */}
            <Button onlyIcon className="lg:hidden shrink-0" variant="soft" onClick={() => setMenuOpen(true)} leftIcon={<FiMenu />} />
            <div className="flex-1 flex items-center gap-2">
              <Input type="search" value={query} placeholder="Search mail" variant="soft" color="primary" size="sm" className="md:text-base" onChange={(e) => setQuery(e.target.value)} leadingIcon={<FiSearch />}/>
              <Button size="sm" color="primary" className="hidden sm:inline-flex">Search</Button>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs flex items-center gap-1.5 md:gap-2 px-2 py-1 text-gray-700 dark:text-gray-300 rounded-lg bg-gray-100 dark:bg-gray-800">
                <MailCheck checked={onlyUnread} onToggle={setOnlyUnread} stopProp={false} />
                <span>Unread</span>
              </div>
              <div className="text-xs flex items-center gap-1.5 md:gap-2 px-2 py-1 text-gray-700 dark:text-gray-300 rounded-lg bg-gray-100 dark:bg-gray-800">
                <MailCheck checked={onlyStarred} onToggle={setOnlyStarred} stopProp={false} />
                <span>Starred</span>
              </div>
            </div>
          </div>

          {/* Bulk actions */}
          <div className="px-3 md:px-4 py-2 flex items-center gap-1.5 md:gap-2 flex-wrap">
            <MailCheck checked={allSelected} onToggle={toggleSelectAll} stopProp={false} />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {selectedEmails.size > 0 ? `${selectedEmails.size} selected` : 'Select all'}
            </span>
            {selectedEmails.size > 0 && (
              <>
                <Button variant="soft" size="sm"><span className="hidden sm:inline">Mark read</span><span className="sm:hidden">Read</span></Button>
                <Button variant="soft" size="sm" color="warning" leftIcon={<FiArchive />}><span className="hidden sm:inline">Archive</span></Button>
                <Button variant="soft" size="sm" color="danger" leftIcon={<FiTrash2 />}><span className="hidden sm:inline">Delete</span></Button>
              </>
            )}
          </div>

          {/* List */}
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {emails.map(mail => (
              <div key={mail.id} onClick={() => navigate(`/email/Email_Details/${mail.id}`, { state: { mail } })}
                className={`w-full text-left px-2 md:px-4 py-2 md:py-3 flex items-center gap-1.5 md:gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${mail.unread ? 'bg-primary-500/10 dark:bg-primary-900/10' : ''}`}
              >
                <MailCheck checked={selectedEmails.has(mail.id)} onToggle={(checked) => toggleEmailSelection(mail.id, checked)}stopProp={true}/>
                <FiStar className={`${mail.starred ? 'text-amber-400' : 'text-gray-300'} shrink-0 w-4 h-4`} />
                <Avatar src={mail.avatar} size="sm" className="hidden sm:block" />
                <div className="min-w-0 flex-1">
                  {/* Mobile layout */}
                  <div className="md:hidden">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className={`truncate font-semibold text-sm ${mail.unread ? 'text-gray-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'}`}>{mail.fromName}</span>
                      <span className="text-xs text-gray-500 shrink-0">{mail.time}</span>
                    </div>
                    <div className={`truncate text-sm ${mail.unread ? 'font-medium' : ''} text-gray-700 dark:text-gray-300`}>{mail.subject}</div>
                    <div className="truncate text-xs text-gray-500">{mail.snippet}</div>
                  </div>
                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-12 gap-2 items-center">
                    <div className={`col-span-2 truncate font-semibold text-sm ${mail.unread ? 'text-gray-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'}`}>{mail.fromName}</div>
                    <div className="col-span-9 flex items-center gap-2 text-sm min-w-0">
                      <span className={`truncate ${mail.unread ? 'font-medium' : ''} text-gray-700 dark:text-gray-300`}>{mail.subject}</span>
                      <span className="text-gray-400">—</span>
                      <span className="truncate text-gray-500">{mail.snippet}</span>
                    </div>
                    <div className="col-span-1 text-right text-xs text-gray-500 whitespace-nowrap">{mail.time}</div>
                  </div>
                </div>
              </div>
            ))}
            {!emails.length && (
              <div className="p-6 text-sm text-gray-500">No emails match your search.</div>
            )}
          </div>
        </div>
        </section>

        {/* Compose Modal */}
        <Modal open={composeOpen} onClose={() => setComposeOpen(false)} title="New Message" description="Write and send a new email" size="lg" color="primary" variant="soft">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1 text-sm text-gray-600 dark:text-gray-300">To</div>
              <div className="col-span-2">
                <Input type="email" placeholder="recipient@example.com" variant="soft" color="primary" size="md" />
              </div>
              <div className="col-span-1 text-sm text-gray-600 dark:text-gray-300">Subject</div>
              <div className="col-span-2">
                <Input placeholder="Subject" variant="soft" color="primary" size="md" />
              </div>
            </div>
            <Input type="textarea" rows={6} placeholder="Message" variant="soft" color="primary" size="md" />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setComposeOpen(false)}>Cancel</Button>
              <Button color="primary">Send</Button>
            </div>
          </div>
        </Modal>

        {/* Sidebar Drawer (mobile) */}
        <Modal open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu" size="md" transition="slide-left" color="secondary" mode="drawer-left" position="top">
          <div className="w-80 max-w-full">
            <EmailSidebar setComposeOpen={setComposeOpen} sampleEmails={sampleEmails} />
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Inbox;
