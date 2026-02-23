import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArchive, FiTrash2, FiMoreHorizontal, FiStar, FiMenu, FiChevronDown, FiDownload, FiPaperclip, FiCheckCircle, FiInfo, FiImage, FiFileText, FiVideo } from 'react-icons/fi';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import EmailSidebar from '../../../components/email/EmailSidebar';
import Avatar from '../../../components/ui/Avatar';
import img1 from "../../../assets/user/avatar-1.jpg";
import img2 from "../../../assets/user/avatar-2.jpg";
import img3 from "../../../assets/user/avatar-3.jpg";
import img5 from "../../../assets/user/avatar-5.jpg";

const fallbackEmails = [
    { id: '1', fromName: 'Figma Team', fromEmail: 'updates@figma.com', subject: 'Your team has been invited to a new file', time: '10:24 AM', unread: true, starred: true, labels: ['Product', 'Design'], avatar: img1, body: `Hey,\nWe invited you to collaborate on Dashboard v2.\nThanks! — Figma Team` },
    { id: '2', fromName: 'Stripe', fromEmail: 'receipts@stripe.com', subject: 'Payment received – Fleetyu Pro', time: '9:05 AM', unread: true, starred: false, labels: ['Billing'], avatar: img2, body: `Hi Fleetyu,\nWe have received your payment of $29.00. Invoice attached.\nThanks,\nStripe` },
    { id: '3', fromName: 'Graphic Studio', fromEmail: 'updates@figma.com', subject: 'Your team has been invited to a new file', time: '10:24 AM', unread: true, starred: true, labels: ['Product', 'Design'], avatar: img3, body: `Hey,\nWe invited you to collaborate on Dashboard v2.\nThanks! — Figma Team` },
];

const EmailDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const [composeOpen, setComposeOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const mail = useMemo(() => {
        if (location.state?.mail) return location.state.mail;
        const id = params.id;
        return fallbackEmails.find(e => e.id === id) || {
            id,
            fromName: 'Unknown',
            fromEmail: 'unknown@example.com',
            subject: 'Message',
            time: '',
            labels: [],
            avatar: img5,
            body: 'Hey,\nWe invited you to collaborate on Dashboard v2.\nThanks! — Figma Team'
        };
    }, [location.state, params.id]);

    return (
        <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Email Details</h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400">View and manage your email messages</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
                <aside className="hidden lg:block lg:col-span-3">
                    <EmailSidebar setComposeOpen={setComposeOpen} sampleEmails={fallbackEmails} />
                </aside>

                <div className="col-span-1 lg:col-span-9">
                    <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 card-shadow overflow-hidden">
                    {/* Top actions */}
                    <div className="p-2 md:p-3 border-b border-gray-200 dark:border-gray-800 flex flex-wrap items-center gap-2">
                        {/* Mobile menu */}
                        <Button onlyIcon className="lg:hidden" variant="soft" onClick={()=>setMenuOpen(true)} leftIcon={<FiMenu/>} />
                        <Button variant="soft" size="sm" onClick={() => navigate('/email/Inbox')} leftIcon={<FiArrowLeft />}>Back</Button>
                        {/* Toolbar buttons */}
                        <div className="ml-auto flex items-center gap-1 flex-wrap">
                            <Button variant="soft" size="sm" color="secondary" leftIcon={<FiArchive />} rightIcon={<FiChevronDown className="opacity-60 hidden sm:inline"/>}><span className="hidden sm:inline">Archive</span></Button>
                            <Button variant="soft" size="sm" color="danger" leftIcon={<FiTrash2 />}><span className="hidden sm:inline">Delete</span></Button>
                            <Button variant="soft" size="sm" color="secondary" leftIcon={<FiMoreHorizontal />}><span className="hidden sm:inline">More</span></Button>
                        </div>
                    </div>

                    {/* Subject */}
                    <div className="px-3 md:px-5 pt-4 md:pt-5 pb-1">
                        <h1 className="text-base md:text-[18px] font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                            <span className="break-words">{mail.subject}</span>
                            {mail.starred && <FiStar className="text-amber-400 shrink-0" />}
                        </h1>
                        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">{mail.time}</div>
                    </div>

                    {/* From row */}
                    <div className="px-3 md:px-5 pb-3 md:pb-4 flex items-start gap-2 md:gap-3">
                         <Avatar src={mail.avatar} size="sm" className="md:w-10 md:h-10" />
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                <span className="font-medium text-sm md:text-base text-gray-900 dark:text-gray-100">{mail.fromName}</span>
                                <span className="text-gray-500 dark:text-gray-400 text-xs md:text-sm truncate">{`<${mail.fromEmail}>`}</span>
                                <span className="sm:ml-auto text-xs text-gray-500 dark:text-gray-400">{mail.time}</span>
                            </div>
                            <div className="mt-1 text-xs flex items-center gap-2 flex-wrap">
                                <span className="text-gray-500 dark:text-gray-400">to me</span>
                                {mail.labels?.map(l => (
                                    <span key={l} className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 dark:text-gray-400">{l}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="px-3 md:px-5 pb-3 md:pb-4 text-gray-800 dark:text-gray-200 text-sm leading-6 space-y-4">
                      <p>Hi Team,</p>

                      <div className="flex items-start gap-2 rounded-lg border border-primary-500/20 bg-primary-500/10 px-3 py-2">
                        <FiInfo className="mt-0.5 text-primary-600" />
                        <div className="text-[13px] text-gray-700 dark:text-gray-300">
                          We prepared a short brief for the next release. Please review the checklist below and add comments inline.
                        </div>
                      </div>

                      <div className="space-y-2">
                        {[
                          'Update hero section copy and CTA links',
                          'Unify button styles across pages (md/rounded-lg)',
                          'Replace placeholder illustrations with final artwork',
                          'Validate dark mode contrast for primary surfaces',
                        ].map(item => (
                          <div key={item} className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 text-emerald-500" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <blockquote className="border-l-4 border-gray-300 dark:border-gray-700 pl-3 text-gray-600 dark:text-gray-400 italic">
                        “Design is not just what it looks like and feels like. Design is how it works.”
                      </blockquote>

                      <p>Regards,<br/>Product Design</p>

                      <hr className="border-gray-200 dark:border-gray-800"/>

                      <div className="space-y-2">
                        <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Notes</div>
                        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                          <li>QA pass required on Safari 16 and Firefox latest.</li>
                          <li>Consider lazy-loading dashboard charts to improve TTI.</li>
                          <li>Export theme tokens before freeze; keep `primary-600` as anchor.</li>
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 bg-white dark:bg-gray-900">
                          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Specifications</div>
                          <div className="text-[13px] text-gray-700 dark:text-gray-300">
                            Target bundle: <span className="font-medium">≤ 220KB</span> gzip.<br/>
                            Lighthouse PWA: <span className="font-medium">≥ 90</span> on mobile.
                          </div>
                        </div>
                        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 bg-white dark:bg-gray-900">
                          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Links</div>
                          <ul className="text-[13px] text-primary-600 dark:text-primary-400 space-y-1">
                            <li><a href="#" className="hover:underline">Design file – Dashboard v2</a></li>
                            <li><a href="#" className="hover:underline">Copy doc – Final strings</a></li>
                          </ul>
                        </div>
                      </div>

                    </div>

                    {/* Attachments */}
                    <div className="px-3 md:px-5 pb-4 md:pb-5">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-2"><FiPaperclip className="opacity-60"/> Attachments (3)</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {[{
                          name:'Fleetyu-Admin.zip', ext:'ZIP', size:'2.3 MB', icon: <FiFileText className="text-violet-500"/>
                        },{
                          name:'Fleetyu-Admin.jpg', ext:'JPG', size:'3.25 MB', icon: <FiImage className="text-sky-500"/>
                        },{
                          name:'Fleetyu-Admin.mp4', ext:'MP4', size:'7.05 MB', icon: <FiVideo className="text-slate-500"/>
                        }].map((f)=> (
                          <div key={f.name} className="rounded-xl border border-gray-200 dark:border-gray-800 p-3 flex items-center gap-3 bg-white dark:bg-gray-900">
                            <div className="shrink-0 w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                              {f.icon}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium truncate text-gray-900 dark:text-gray-100">{f.name}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{f.size}</div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="soft" color="secondary" size="sm" onlyIcon leftIcon={<FiDownload/>} aria-label="Download"/>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Reply/Forward actions */}
                    <div className="p-3 md:p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Button variant="soft" color="secondary" size="sm" className="md:text-base">Reply</Button>
                        <Button variant="soft" color="secondary" size="sm" className="md:text-base">Forward</Button>
                      </div>
                    </div>
                </div>
            </div>

                {/* Compose Modal */}
            <Modal open={composeOpen} onClose={()=>setComposeOpen(false)} title="New Message" description="Write and send a new email" size="lg" color="primary" variant="soft">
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
                    <Input type="textarea" rows={6} placeholder="Message" variant="outline" className='' color="primary" size="md" />
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={()=>setComposeOpen(false)}>Cancel</Button>
                        <Button color="primary">Send</Button>
                    </div>
                </div>
            </Modal>

            {/* Sidebar Drawer (mobile) */}
            <Modal open={menuOpen} onClose={()=>setMenuOpen(false)} title="Menu" transition='slide-left' size="md" color="secondary" mode="drawer-left" position="top">
                <div className="w-80 max-w-full">
                    <EmailSidebar setComposeOpen={setComposeOpen} sampleEmails={fallbackEmails} />
                </div>
            </Modal>
            </div>
        </div>
    );
};

export default EmailDetails;
