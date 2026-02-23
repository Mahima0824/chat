import React, { useState } from 'react';
import Tab from '../../components/ui/Tab';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FiEdit2, FiShield, FiUsers, FiBell, FiCreditCard, FiDatabase, FiUser, FiLock, FiSmartphone, FiCheck, FiDownload, FiTrash2, FiAlertTriangle, FiX, FiSave } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Badges from '../../components/ui/Badges';
import Toggle from '../../components/ui/Toggle';
import Modal from '../../components/ui/Modal';
import { useUser } from '../../context/UserContext';

const SectionCard = ({ title, action, children, className }) => (
  <Card className={className}>
    <div className="flex items-center justify-between mb-4">
      <div className="font-semibold text-gray-800 dark:text-gray-100">{title}</div>
      {action}
    </div>
    {children}
  </Card>
)

const InfoGrid = ({ items = [] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {items.map((it, idx) => (
      <div key={idx} className="min-w-0">
        <div className="text-xs text-gray-500 dark:text-gray-400">{it.label}</div>
        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{it.value}</div>
      </div>
    ))}
  </div>
)

const Profile = () => {
  const { userData, updateUserData, fullName } = useUser();
  const [editingSection, setEditingSection] = useState(null);
  const [formData, setFormData] = useState(userData);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateUserData(formData);
    setEditingSection(null);
  };

  const location = `${formData.city.split(',')[0]}, ${formData.country}`;

  const topCard = (
    <Card >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4 min-w-0">
          <Avatar size="lg" variant="soft" rounded="full" name={fullName} src={formData.avatar} />
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 dark:text-white truncate">{fullName}</div>
            <div className="text-sm text-gray-500 dark:text-gray-300 truncate">{formData.jobTitle}</div>
            <div className="text-xs text-gray-400 truncate">{location}</div>
          </div>
        </div>
        <Button variant="soft" color="secondary" size="sm" leftIcon={<FiEdit2 />} onClick={() => setEditingSection('profile')}>Edit</Button>
      </div>
    </Card>
  )

  const profileContent = (
    <div className="space-y-4">
      {topCard}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>

        <SectionCard title="Personal Information"
          action={<Button variant="outline" size="sm" leftIcon={<FiEdit2 />} onClick={() => setEditingSection('personal')}>Edit</Button>}
        >
          <InfoGrid
            items={[
              { label: 'First Name', value: formData.firstName },
              { label: 'Last Name', value: formData.lastName },
              { label: 'Email address', value: formData.email },
              { label: 'Phone', value: formData.phone },
              { label: 'Bio', value: formData.bio },
              { label: 'Date of Birth', value: formData.dob },
              { label: 'Gender', value: formData.gender },
              { label: 'Language', value: formData.language },
            ]}
          />
        </SectionCard>

        <SectionCard title="Address"
          action={<Button variant="outline" size="sm" leftIcon={<FiEdit2 />} onClick={() => setEditingSection('address')}>Edit</Button>}
        >
          <InfoGrid
            items={[
              { label: 'Country', value: formData.country },
              { label: 'City/State', value: formData.city },
              { label: 'Postal Code', value: formData.postalCode },
              { label: 'TAX ID', value: formData.taxId },
              { label: 'Street Address', value: formData.streetAddress },
              { label: 'Region', value: formData.region },
            ]}
          />
        </SectionCard>

        <SectionCard title="Professional Details"
          action={<Button variant="outline" size="sm" leftIcon={<FiEdit2 />} onClick={() => setEditingSection('professional')}>Edit</Button>}
        >
          <InfoGrid
            items={[
              { label: 'Job Title', value: formData.jobTitle },
              { label: 'Department', value: formData.department },
              { label: 'Employee ID', value: formData.employeeId },
              { label: 'Join Date', value: formData.joinDate },
              { label: 'Manager', value: formData.manager },
              { label: 'Work Location', value: formData.workLocation },
            ]}
          />
        </SectionCard>


        <SectionCard title="Skills & Expertise">
          <div className="flex flex-wrap gap-2">
            {['Project Management', 'Team Leadership', 'Agile/Scrum', 'Strategic Planning', 'Stakeholder Management', 'Budget Management', 'Risk Assessment', 'Performance Analysis', 'Communication', 'Problem Solving'].map((skill, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full bg-primary-500/10 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-xs font-medium border border-primary-500/50 dark:border-primary-800">
                {skill}
              </span>
            ))}
          </div>
        </SectionCard>

        <SectionCard className='col-span-1 lg:col-span-2' title="Certifications">
          <div className="space-y-3">
            {[
              { name: 'Project Management Professional (PMP)', issuer: 'PMI', date: '2022', status: 'Active' },
              { name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', date: '2021', status: 'Active' },
              { name: 'PRINCE2 Practitioner', issuer: 'AXELOS', date: '2020', status: 'Active' },
            ].map((cert, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-primary-50/50 to-transparent dark:from-primary-900/10 dark:to-transparent border border-primary-500/50 dark:border-primary-900/20">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-500/30 dark:bg-primary-900/30 flex items-center justify-center">
                    <FiCheck className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{cert.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{cert.issuer} • {cert.date}</div>
                  </div>
                </div>
                <Badges color="success" variant="soft">{cert.status}</Badges>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

    </div>
  )

  // Security Content
  const securityContent = (
    <div className="space-y-4">
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>

        {/* Password */}
        <SectionCard className='col-span-1 lg:col-span-2' title="Password" action={<Button variant="outline" size="sm" leftIcon={<FiEdit2 />}>Change</Button>}>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary-500/30 dark:bg-primary-900/30 flex items-center justify-center">
                <FiLock className="text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Password</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Last changed 3 months ago</div>
              </div>
            </div>
            {/* Strength meter */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-500 dark:text-gray-400">Strength</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Strong</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-emerald-400 to-emerald-600" />
              </div>
              <ul className="mt-2 text-[11px] text-gray-500 dark:text-gray-400 grid grid-cols-2 gap-x-4">
                <li>At least 8 characters</li>
                <li>Includes numbers</li>
                <li>Upper & lower case</li>
                <li>Special character</li>
              </ul>
            </div>
          </div>
        </SectionCard>

        {/* 2FA */}
        <SectionCard title="Two-Factor Authentication" action={<Badges color="success" variant="soft">Enabled</Badges>}>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <FiSmartphone className="text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Authenticator App</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Using Google Authenticator</div>
              </div>
              <Button variant="soft" size="sm">Manage</Button>
            </div>
            {/* Backup codes */}
            <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Backup Codes</div>
                <Button variant="outline" size="sm">Generate New</Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs font-mono">
                {['9H2K-7QPL', 'A7X9-M2BT', 'QK8N-5ZRD', 'L0PA-W2QM', 'FT6S-9CVE', 'J3ND-1KPX'].map((code) => (
                  <div key={code} className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">{code}</div>
                ))}
              </div>
              <div className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">Store these codes securely. Each code can be used once.</div>
            </div>
          </div>
        </SectionCard>

        {/* Login alerts */}
        <SectionCard title="Login Alerts">
          <div className="space-y-3">
            {[{ label: 'New login from a new device', enabled: true }, { label: 'Login from a new location', enabled: true }, { label: 'Failed login attempts', enabled: false }].map((row, i) => (
              <div key={i} className="flex items-center justify-between py-1.5">
                <div className="text-sm text-gray-800 dark:text-gray-200">{row.label}</div>
                <Toggle defaultChecked={row.enabled} />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Trusted devices */}
        <SectionCard title="Trusted Devices">
          <div className="space-y-2">
            {[
              { name: 'MacBook Pro', info: 'Chrome • Leeds, UK', last: 'Just now' },
              { name: 'iPhone 14', info: 'Safari • Leeds, UK', last: '2 days ago' },
            ].map((d, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{d.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{d.info} • {d.last}</div>
                </div>
                <Button variant="outline" size="sm" color="danger">Remove</Button>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Recent activity */}
        <SectionCard title="Recent Security Activity">
          <div className="space-y-3">
            {[
              { time: 'Today, 11:20 AM', event: 'Password checked', type: 'ok' },
              { time: 'Yesterday, 6:10 PM', event: 'New login from iPhone', type: 'ok' },
              { time: 'Oct 02, 9:05 PM', event: '2 failed login attempts', type: 'warn' },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${e.type === 'warn' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <div className="text-sm text-gray-800 dark:text-gray-200">{e.event}</div>
                <div className="ml-auto text-xs text-gray-500 dark:text-gray-400">{e.time}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )

  // Teams Content
  const teamsContent = (
    <div className="space-y-4">
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        {/* Overview */}
        <div className="grid grid-cols-1 col-span-1 lg:col-span-2 sm:grid-cols-3 gap-4">
          <SectionCard title="Total Teams" className="">
            <div className="text-3xl font-semibold text-gray-900 dark:text-white">3</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">You own 1 team</div>
          </SectionCard>
          <SectionCard title="Members" className="">
            <div className="text-3xl font-semibold text-gray-900 dark:text-white">26</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Across all your teams</div>
          </SectionCard>
          <SectionCard title="Pending Invites" className="">
            <div className="text-3xl font-semibold text-gray-900 dark:text-white">4</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Awaiting response</div>
          </SectionCard>
        </div>

        {/* Your Teams */}
        <SectionCard title="Your Teams" action={<Button variant="soft" color="primary" size="sm">Create Team</Button>} className="col-span-1 lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: 'Design Team', role: 'Owner', members: 12, color: 'primary', desc: 'Design system and UX reviews' },
              { name: 'Development', role: 'Admin', members: 8, color: 'indigo', desc: 'Frontend and backend squads' },
              { name: 'Marketing', role: 'Member', members: 6, color: 'success', desc: 'Campaigns and content' },
            ].map((team, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50/60 dark:hover:bg-gray-800/40 transition">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={team.name} size="md" variant="soft" color={team.color} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">{team.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{team.members} members • {team.role}</div>
                    </div>
                  </div>
                  <Badges variant="soft" color={team.role === 'Owner' ? 'primary' : team.role === 'Admin' ? 'indigo' : 'secondary'}>{team.role}</Badges>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-300 mt-2">{team.desc}</div>
                <div className="mt-3 flex items-center gap-2">
                  <Button variant="outline" size="sm">View</Button>
                  <Button variant="soft" size="sm">Manage</Button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Pending Invitations */}
        <SectionCard title="Pending Invitations">
          <div className="space-y-2">
            {[
              { email: 'alex@example.com', team: 'Design Team', sent: '2 days ago' },
              { email: 'maya@example.com', team: 'Marketing', sent: '1 day ago' },
              { email: 'liam@example.com', team: 'Development', sent: 'Just now' },
            ].map((inv, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{inv.email}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Invited to {inv.team} • {inv.sent}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">Resend</Button>
                  <Button variant="outline" size="sm" color="danger">Revoke</Button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Join Requests */}
        <SectionCard title="Join Requests">
          <div className="space-y-2">
            {[
              { name: 'Noah Carter', team: 'Development', role: 'Member' },
              { name: 'Emma Brown', team: 'Marketing', role: 'Member' },
            ].map((req, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <Avatar name={req.name} size="sm" variant="soft" />
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{req.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Requests to join {req.team} • {req.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="soft" size="sm" color="success">Approve</Button>
                  <Button variant="outline" size="sm" color="danger">Deny</Button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Recent Activity */}
        <SectionCard className="col-span-1 lg:col-span-2" title="Recent Team Activity">
          <div className="space-y-2">
            {[
              { ts: 'Today 10:15', text: 'You promoted Jane to Admin in Development' },
              { ts: 'Yesterday 17:42', text: 'Alex joined Design Team' },
              { ts: 'Oct 02 12:20', text: 'New team Marketing created' },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500/10" />
                <div className="text-sm text-gray-800 dark:text-gray-200">{a.text}</div>
                <div className="ml-auto text-xs text-gray-500 dark:text-gray-400">{a.ts}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )

  // Team Member Content
  const teamMemberContent = (
    <div className="space-y-4">
      {/* Members header with search and actions */}
      <SectionCard title="Team Members" action={<Button variant="soft" color="primary" size="sm">Invite Member</Button>}>
        <div className="mb-3 grid grid-cols-1 md:grid-cols-[1fr,auto] gap-2">
          <Input placeholder="Search members by name or email" />
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="outline" size="sm">Active</Button>
            <Button variant="outline" size="sm">Pending</Button>
          </div>
        </div>

        {/* Member rows */}
        <div className="space-y-3">
          {[
            { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', team: 'Development' },
            { name: 'Jane Smith', email: 'jane@example.com', role: 'Member', status: 'active', team: 'Design Team' },
            { name: 'Mike Wilson', email: 'mike@example.com', role: 'Member', status: 'pending', team: 'Marketing' },
            { name: 'Priya Patel', email: 'priya@example.com', role: 'Member', status: 'active', team: 'Design Team' },
          ].map((member, i) => (
            <div key={i} className="p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={member.name} size="md" variant="soft" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{member.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{member.email} • {member.team}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badges color={member.status === 'active' ? 'success' : 'warning'} variant="soft">{member.status}</Badges>
                  <Button variant="outline" size="sm">{member.role}</Button>
                  <Button variant="soft" size="sm">Message</Button>
                  <Button variant="outline" size="sm" color="danger">Remove</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Pending invites */}
      <SectionCard title="Pending Invitations">
        <div className="space-y-2">
          {[
            { email: 'lee@example.com', sent: '2 days ago', team: 'Development' },
            { email: 'hana@example.com', sent: '5 hours ago', team: 'Marketing' },
          ].map((inv, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{inv.email}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{inv.team} • {inv.sent}</div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">Resend</Button>
                <Button variant="outline" size="sm" color="danger">Revoke</Button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Roles summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SectionCard title="Owners">
          <div className="text-2xl font-semibold text-gray-900 dark:text-white">1</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Full access</div>
        </SectionCard>
        <SectionCard title="Admins">
          <div className="text-2xl font-semibold text-gray-900 dark:text-white">3</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Manage members</div>
        </SectionCard>
        <SectionCard title="Members">
          <div className="text-2xl font-semibold text-gray-900 dark:text-white">18</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Project access</div>
        </SectionCard>
      </div>
    </div>
  )

  // Notifications Content
  const notificationsContent = (
    <div className="space-y-4">
      <SectionCard title="Email Notifications">
        <div className="space-y-4">
          {[
            { label: 'Product updates', desc: 'News about product and feature updates', enabled: true },
            { label: 'Security alerts', desc: 'Important security notifications', enabled: true },
            { label: 'Weekly digest', desc: 'Weekly summary of your activity', enabled: false },
            { label: 'Marketing emails', desc: 'Tips, offers and recommendations', enabled: false },
          ].map((notif, i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{notif.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{notif.desc}</div>
              </div>
              <Toggle defaultChecked={notif.enabled} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Push Notifications">
        <div className="space-y-4">
          {[
            { label: 'Comments', desc: 'When someone comments on your post', enabled: true },
            { label: 'Mentions', desc: 'When someone mentions you', enabled: true },
            { label: 'Reminders', desc: 'Task and event reminders', enabled: false },
          ].map((notif, i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{notif.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{notif.desc}</div>
              </div>
              <Toggle defaultChecked={notif.enabled} />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )

  // Billing Content
  const billingContent = (
    <div className="space-y-4">
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>

        <SectionCard title="Current Plan" action={<Button variant="soft" color="primary" size="sm">Upgrade</Button>}>
          <div className="p-4 rounded-lg bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/10 border border-primary-500/50 dark:border-primary-800">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">Pro Plan</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">$29/month • Renews on Jan 15, 2025</div>
              </div>
              <Badges color="primary" variant="soft">Active</Badges>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Upcoming Invoice">
          <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">Jan 15, 2025</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">1 seat • Pro Plan • Taxes included</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold text-gray-900 dark:text-white">$29.00</div>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Payment Method" action={<Button variant="outline" size="sm" leftIcon={<FiEdit2 />}>Update</Button>}>
          <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
            <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <FiCreditCard className="text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">Visa ending in 4242</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Expires 12/2025</div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Additional Payment Methods" action={<Button variant="soft" size="sm">Add New</Button>}>
          <div className="space-y-2">
            {[{ brand: 'Mastercard', last: '9912', expires: '09/2026', default: true }, { brand: 'Amex', last: '3012', expires: '03/2027', default: false }].map((pm, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{pm.brand} ending in {pm.last}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Expires {pm.expires}</div>
                </div>
                <div className="flex items-center gap-2">
                  {pm.default ? <Badges color="success" variant="soft">Default</Badges> : <Button variant="outline" size="sm">Make Default</Button>}
                  <Button variant="outline" size="sm" color="danger">Remove</Button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Billing History">
          <div className="space-y-2">
            {[
              { date: 'Dec 15, 2024', amount: '$29.00', status: 'Paid' },
              { date: 'Nov 15, 2024', amount: '$29.00', status: 'Paid' },
              { date: 'Oct 15, 2024', amount: '$29.00', status: 'Paid' },
            ].map((invoice, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{invoice.date}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{invoice.amount}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badges color="success" variant="soft">{invoice.status}</Badges>
                  <Button variant="outline" size="sm" leftIcon={<FiDownload />}>PDF</Button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Billing Address">
          <div className="text-sm text-gray-900 dark:text-white">Rafiqur Rahman</div>
          <div className="text-xs text-gray-600 dark:text-gray-300">123 Main Street</div>
          <div className="text-xs text-gray-600 dark:text-gray-300">Leeds, East London, ERT 2354</div>
          <div className="text-xs text-gray-600 dark:text-gray-300">United Kingdom</div>
          <div className="mt-3">
            <Button variant="outline" size="sm">Edit Address</Button>
          </div>
        </SectionCard>
        <SectionCard title="Tax Information">
          <div className="text-sm text-gray-900 dark:text-white">VAT Number</div>
          <div className="text-xs text-gray-600 dark:text-gray-300">GB123456789</div>
          <div className="text-sm text-gray-900 dark:text-white mt-3">Tax ID</div>
          <div className="text-xs text-gray-600 dark:text-gray-300">AS45645756</div>
          <div className="mt-3">
            <Button variant="outline" size="sm">Update Tax Info</Button>
          </div>
        </SectionCard>


        <SectionCard title="Autopay">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-900 dark:text-white">Automatically charge your default payment method</div>
            <Toggle defaultChecked />
          </div>
        </SectionCard>
      </div>
    </div>
  )

  // Data Export Content
  const dataExportContent = (
    <div className="space-y-4">
      <SectionCard title="Export Your Data">
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <FiDatabase className="text-blue-600 dark:text-blue-400 mt-0.5" />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Download your data</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">Request a copy of your data including profile, posts, activity, and billing.</div>
              </div>
            </div>
          </div>

          {/* What to include */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <SectionCard title="Data Types" className="col-span-1 md:col-span-1">
              <div className="space-y-2 text-sm">
                <label className="flex items-center justify-between">
                  <span>Profile</span> <Toggle defaultChecked />
                </label>
                <label className="flex items-center justify-between">
                  <span>Posts & Comments</span> <Toggle defaultChecked />
                </label>
                <label className="flex items-center justify-between">
                  <span>Messages</span> <Toggle />
                </label>
                <label className="flex items-center justify-between">
                  <span>Billing</span> <Toggle defaultChecked />
                </label>
              </div>
            </SectionCard>
            <SectionCard title="Format" className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 flex-wrap text-sm">
                <Button variant="soft" color="primary" size="sm">JSON</Button>
                <Button variant="outline" size="sm">CSV</Button>
                <Button variant="outline" size="sm">PDF</Button>
                <Button variant="outline" size="sm">ZIP</Button>
              </div>
              <div className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">JSON recommended for full fidelity</div>
            </SectionCard>
            <SectionCard title="Date Range" className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Button variant="outline" size="sm">Last 30 days</Button>
                <Button variant="soft" color="primary" size="sm">Last 90 days</Button>
                <Button variant="outline" size="sm">All time</Button>
              </div>
            </SectionCard>
          </div>

          {/* Schedule */}
          <SectionCard title="Auto Export (optional)">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-800 dark:text-gray-200">Send a monthly export to your email</div>
              <Toggle />
            </div>
          </SectionCard>

          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">We’ll email you when your export is ready.</div>
            <Button variant="soft" color="primary" leftIcon={<FiDownload />}>Request Data Export</Button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Export History">
        <div className="space-y-2">
          {[
            { date: 'Nov 20, 2024', size: '2.4 MB', status: 'Ready' },
            { date: 'Aug 15, 2024', size: '1.8 MB', status: 'Expired' },
          ].map((exp, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{exp.date}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{exp.size}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badges color={exp.status === 'Ready' ? 'success' : 'secondary'} variant="soft">{exp.status}</Badges>
                {exp.status === 'Ready' ? (
                  <>
                    <Button variant="outline" size="sm" leftIcon={<FiDownload />}>Download</Button>
                    <Button variant="outline" size="sm">Copy Link</Button>
                  </>
                ) : (
                  <Button variant="outline" size="sm">Re-create</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )

  // Delete Account Content
  const deleteAccountContent = (
    <div className="space-y-4">
      <Card>
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center shrink-0">
            <FiAlertTriangle className="text-rose-600 dark:text-rose-400" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900 dark:text-white mb-2">Delete Account</div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <p>Once you delete your account, there is no going back. Please be certain.</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>All your data will be permanently deleted</li>
                <li>Your teams and projects will be transferred or deleted</li>
                <li>Active subscriptions will be cancelled</li>
                <li>This action cannot be undone</li>
              </ul>
            </div>

            {/* Safeguards */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard title="Confirm Identity">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Type DELETE to confirm</div>
                <Input placeholder="Type DELETE" />
              </SectionCard>
              <SectionCard title="Final Checklist">
                <div className="space-y-2 text-sm">
                  <label className="flex items-center justify-between"><span>I exported my data</span><Toggle /></label>
                  <label className="flex items-center justify-between"><span>I understand subscriptions will be cancelled</span><Toggle /></label>
                  <label className="flex items-center justify-between"><span>I understand this cannot be undone</span><Toggle /></label>
                </div>
              </SectionCard>
            </div>

            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <Button variant="solid" color="danger" leftIcon={<FiTrash2 />}>Delete My Account</Button>
              <Button variant="outline">Deactivate instead</Button>
              <Button variant="soft" color="secondary">Contact support</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )

  const items = [
    { label: 'My Profile', icon: <FiUser />, content: profileContent },
    { label: 'Security', icon: <FiShield />, content: securityContent },
    { label: 'Teams', icon: <FiUsers />, content: teamsContent },
    { label: 'Team Member', icon: <FiUsers />, content: teamMemberContent },
    { label: 'Notifications', icon: <FiBell />, content: notificationsContent },
    { label: 'Billing', icon: <FiCreditCard />, content: billingContent },
    { label: 'Data Export', icon: <FiDatabase />, content: dataExportContent },
    { label: 'Delete Account', icon: <FiTrash2 />, content: deleteAccountContent },
  ]

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="col-span-1">
          <Tab justify="start" items={items} variant="solid"
            color={items === "Delete Account" ? "danger" : "primary"}
            size="md"
            vertical
            fullWidth
            className=""
            panelClassName=""
          />
        </div>
      </div>

      {/* Edit Personal Information Modal */}
      <Modal open={editingSection === 'personal'} onClose={() => setEditingSection(null)} title="Edit Personal Information">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
              <Input name="firstName" value={formData.firstName} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
              <Input name="lastName" value={formData.lastName} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <Input name="email" type="email" value={formData.email} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
              <Input name="phone" value={formData.phone} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
              <Input name="bio" value={formData.bio} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date of Birth</label>
              <Input name="dob" value={formData.dob} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
              <Input name="gender" value={formData.gender} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Language</label>
              <Input name="language" value={formData.language} onChange={handleInputChange} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setEditingSection(null)} leftIcon={<FiX />}>Cancel</Button>
            <Button variant="solid" color="primary" onClick={handleSave} leftIcon={<FiSave />}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      {/* Edit Address Modal */}
      <Modal open={editingSection === 'address'} onClose={() => setEditingSection(null)} title="Edit Address">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label>
              <Input name="country" value={formData.country} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City/State</label>
              <Input name="city" value={formData.city} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Postal Code</label>
              <Input name="postalCode" value={formData.postalCode} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">TAX ID</label>
              <Input name="taxId" value={formData.taxId} onChange={handleInputChange} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street Address</label>
              <Input name="streetAddress" value={formData.streetAddress} onChange={handleInputChange} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Region</label>
              <Input name="region" value={formData.region} onChange={handleInputChange} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setEditingSection(null)} leftIcon={<FiX />}>Cancel</Button>
            <Button variant="solid" color="primary" onClick={handleSave} leftIcon={<FiSave />}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      {/* Edit Professional Details Modal */}
      <Modal open={editingSection === 'professional'} onClose={() => setEditingSection(null)} title="Edit Professional Details">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title</label>
              <Input name="jobTitle" value={formData.jobTitle} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
              <Input name="department" value={formData.department} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Employee ID</label>
              <Input name="employeeId" value={formData.employeeId} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Join Date</label>
              <Input name="joinDate" value={formData.joinDate} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Manager</label>
              <Input name="manager" value={formData.manager} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Work Location</label>
              <Input name="workLocation" value={formData.workLocation} onChange={handleInputChange} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setEditingSection(null)} leftIcon={<FiX />}>Cancel</Button>
            <Button variant="solid" color="primary" onClick={handleSave} leftIcon={<FiSave />}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Profile;
