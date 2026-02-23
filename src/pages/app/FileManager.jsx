import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import Avatar from '../../components/ui/Avatar';
import DropDown from '../../components/ui/DropDown';
import Modal from '../../components/ui/Modal';
import { FiSearch, FiPlus, FiFolder, FiCloud, FiMoreHorizontal, FiUsers, FiFile, FiFileText, FiShare2, FiClock, FiStar, FiTrash2, FiEdit, FiUpload } from 'react-icons/fi';
import { SiGoogledrive, SiDropbox } from 'react-icons/si';

const leftNav = [
  { label: 'My Files', icon: <FiFolder />, children: ['Analytics', 'Assets', 'Marketing', 'Templates', 'Projects', 'Courses'] },
  { label: 'Shared with me', icon: <FiShare2 /> },
  { label: 'Recent', icon: <FiClock /> },
  { label: 'Starred', icon: <FiStar /> },
  { label: 'Trash', icon: <FiTrash2 /> },
]

const providers = [
  { name: 'Google Drive', used: '45.5 GB', total: '50 GB', pct: 91, color: 'from-primary-500 to-primary-600', icon: <SiGoogledrive size={20} /> },
  { name: 'Dropbox', used: '1.2 GB', total: '3 GB', pct: 40, icon: <SiDropbox size={20} /> },
  { name: 'OneDrive', used: '2.5 GB', total: '3 GB', pct: 83, icon: <FiCloud size={20} /> },
]

const folders = [
  { name: 'Analytics', files: 15, avatars: ['Aisha', 'Luky'], extra: 4 },
  { name: 'Assets', files: 345, avatars: ['John', 'Emma'], extra: 2 },
  { name: 'Marketing', files: 143, avatars: ['Mike', 'Sara'], extra: 8 },
  { name: 'Templates', files: 89, avatars: ['Alex'], extra: 0 },
  { name: 'Projects', files: 234, avatars: ['Nina', 'Tom'], extra: 12 },
  { name: 'Projector Courses', files: 67, avatars: ['Liam'], extra: 3 },
]

const rightStats = [
  { n: 'Images', size: '15.3 GB', color: 'bg-pink-500' },
  { n: 'Documents', size: '256 MB', color: 'bg-emerald-500' },
  { n: 'Media Files', size: '3.4 GB', color: 'bg-primary-500' },
  { n: 'Other Files', size: '3 GB', color: 'bg-amber-500' },
  { n: 'Unknown Files', size: '175 MB', color: 'bg-slate-400' },
]

const tableData = [
  { name: 'Competitor Analysis Template', type: 'pdf', members: 'Only you', modified: 'Sep 3, 2019', icon: <FiFileText className="text-rose-500" /> },
  { name: 'How to Create a Case Study', type: 'doc', members: '3 members', modified: 'Jun 12, 2019', icon: <FiFileText className="text-blue-500" /> },
  { name: 'Landing Page Structure', type: 'doc', members: '10 members', modified: 'Jul 17, 2019', icon: <FiFileText className="text-blue-500" /> },
  { name: 'Meeting Report', type: 'pdf', members: '5 members', modified: 'Aug 28, 2019', icon: <FiFileText className="text-rose-500" /> },
  { name: 'Project Documents', type: 'zip', members: 'Only you', modified: 'Aug 17, 2019', icon: <FiFile className="text-amber-500" /> },
  { name: 'Review Checklist Template', type: 'doc', members: '7 members', modified: 'Sep 8, 2019', icon: <FiFileText className="text-blue-500" /> },
]

const FileManager = () => {
  const [createOpen, setCreateOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [createData, setCreateData] = useState({ name: '', type: 'document' });
  const [folderData, setFolderData] = useState({ name: '' });
  const [errors, setErrors] = useState({});

  const handleCreateChange = (field, value) => {
    setCreateData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreate = () => {
    if (!createData.name) {
      setErrors({ name: 'File name is required' });
      return;
    }
    setCreateOpen(false);
    setErrors({});
    setCreateData({ name: '', type: 'document' });
  };

  const handleCreateFolder = () => {
    if (!folderData.name) {
      setErrors({ folderName: 'Folder name is required' });
      return;
    }
    setNewFolderOpen(false);
    setErrors({});
    setFolderData({ name: '' });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">File Manager</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Organize and manage your files and folders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left sidebar */}
        <aside className="hidden lg:block lg:col-span-2 space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-sm">MT</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">Marketing Team</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <FiUsers size={12} /> <span>17 members</span>
                </div>
              </div>
            </div>
            <Button block leftIcon={<FiPlus />} color="primary" onClick={() => setCreateOpen(true)}>Create new</Button>
          </Card>

          <Card className="p-3">
            <div className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2 px-2">Storage</div>
            <nav className="space-y-1">
              {leftNav.map((item) => (
                <div key={item.label}>
                  <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${item.label === 'My Files'
                      ? 'bg-primary-500/10 text-primary-500'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}>
                    <span className={item.label === 'My Files' ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}>{item.icon}</span>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.children && <span className="text-xs text-gray-400">{item.children.length}</span>}
                  </button>
                  {item.children && item.label === 'My Files' && (
                    <div className="mt-1 ml-6 space-y-0.5">
                      {item.children.map((child) => (
                        <button key={child} className="w-full text-left px-3 py-1.5 rounded-lg text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200 transition-colors flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-primary-400" />
                          {child}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </Card>
        </aside>

        {/* Main content */}
        <section className="col-span-1 lg:col-span-7">
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-hidden">
            {/* Search */}
            <div className="p-3 md:p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                <h2 className="text-base md:text-lg font-bold text-gray-900 dark:text-white">File Manager</h2>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setUploadOpen(true)}>Upload</Button>
                  <Button variant="soft" color="primary" size="sm" leftIcon={<FiPlus />} onClick={() => setNewFolderOpen(true)}><span className="hidden sm:inline">New Folder</span><span className="sm:hidden">New</span></Button>
                </div>
              </div>
              <Input placeholder="Search the files" variant="soft" size="md" leadingIcon={<FiSearch />} />

              {/* Quick filters */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 md:gap-2">
                <Button size="sm" variant="soft" color="primary">All</Button>
                <Button size="sm" variant="outline"><span className="hidden sm:inline">Documents</span><span className="sm:hidden">Docs</span></Button>
                <Button size="sm" variant="outline">Images</Button>
                <Button size="sm" variant="outline">Media</Button>
                <Button size="sm" variant="outline">Shared</Button>
                <Button size="sm" variant="outline" className="hidden md:inline-flex">Owned by me</Button>
              </div>
            </div>

            {/* Storage Providers */}
            <div className="p-3 md:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {providers.map((p, index) => (
                <Card key={p.name} className={`relative overflow-hidden ${index === 0 ? `bg-gradient-to-br ${p.color} text-white` : 'bg-white dark:bg-gray-900'}`} >
                  <div className="flex items-center gap-2">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${index === 0 ? 'bg-white/20 backdrop-blur-sm text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                      }`}>{p.icon}</div>
                    <div className={`font-semibold ${index === 0 ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{p.name}</div>
                    <div className="ml-auto">
                      <DropDown onlyIcon variant="ghost" size="sm" placement="bottom-end" round="default"
                        color={index === 0 ? 'primary' : 'secondary'}
                        className={index === 0 ? 'text-white/80 hover:text-white' : ''}
                        icon={<FiMoreHorizontal />}
                        items={[
                          { label: 'Manage storage', icon: <FiFolder />, onClick: () => { } },
                          { label: 'Disconnect', icon: <FiTrash2 />, onClick: () => { } },
                        ]}
                      />
                    </div>
                  </div>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className={`text-2xl font-bold ${index === 0 ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{p.used}</span>
                    <span className={`text-sm ${index === 0 ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>/ {p.total}</span>
                  </div>
                  <div className={`mt-3 h-2 rounded-full overflow-hidden ${index === 0 ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-800'
                    }`}>
                    <div className={`h-full rounded-full transition-all ${index === 0 ? 'bg-white/90' : 'bg-primary-500'
                      }`} style={{ width: `${p.pct}%` }} />
                  </div>
                </Card>
              ))}
            </div>

            {/* Folders */}
            <div className="px-3 md:px-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">Folders</div>
                <a href="#" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {folders.map((f) => (
                  <Card key={f.name} className="p-3 hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary-500/10 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FiFolder size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{f.name}</div>
                        <div className="text-xs text-gray-500">{f.files} files</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {f.avatars.map((name, i) => (
                          <Avatar key={i} name={name} size="sm" variant="solid" color={i % 2 === 0 ? 'primary' : 'success'} elevated />
                        ))}
                        {f.extra > 0 && <Avatar letter={`+${f.extra}`} size="sm" variant="solid" color="secondary" />}
                      </div>
                      <DropDown onlyIcon variant="ghost" color="secondary" size="sm" placement="bottom-end" round="default"
                        icon={<FiMoreHorizontal />}
                        items={[
                          { label: 'Open', icon: <FiFolder />, onClick: () => { } },
                          { label: 'Share', icon: <FiShare2 />, onClick: () => { } },
                          { label: 'Rename', icon: <FiEdit />, onClick: () => { } },
                          { label: 'Delete', icon: <FiTrash2 />, onClick: () => { } },
                        ]}
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Files */}
            <div className="p-3 md:p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">Recent Files</div>
                <a href="#" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</a>
              </div>
              {/* Header row */}
              <div className="hidden md:grid grid-cols-[minmax(0,1fr)_150px_140px_32px] px-3 py-2 text-[11px] uppercase tracking-wide text-gray-500 dark:text-gray-400">
                <div>Name</div>
                <div className="text-center">Members</div>
                <div className="text-right">Last modified</div>
                <div></div>
              </div>
              <div className="space-y-1">
                {tableData.map((file, i) => (
                  <div key={i} className="grid md:grid-cols-[minmax(0,1fr)_150px_140px_32px] grid-cols-1 items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer group">
                    <div className="flex items-center gap-2 md:gap-3 min-w-0">
                      <div className="h-7 w-7 md:h-8 md:w-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                        {file.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{file.name}</div>
                        <div className="text-xs text-gray-500 md:hidden">{file.members} • {file.modified}</div>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">{file.members}</div>
                    <div className="hidden md:flex items-center justify-end text-xs text-gray-500 dark:text-gray-400">{file.modified}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right panel */}
        <aside className="hidden lg:block lg:col-span-3 space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">45.5 GB</div>
                <div className="text-xs text-gray-500">Used <span className="text-gray-400">of 50 GB</span></div>
              </div>
              <Button size="sm" color="primary" variant="soft">Upgrade</Button>
            </div>
            <div className="h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full" style={{ width: '91%' }} />
            </div>

            <div className="mt-6 space-y-3">
              {rightStats.map(x => (
                <div key={x.n} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <div className={`h-8 w-8 rounded-lg ${x.color} flex items-center justify-center`}>
                      <FiFile className="text-white" size={14} />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-900 dark:text-gray-100">{x.n}</div>
                      <div className="text-[10px] text-gray-500">{x.size}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">{x.size}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/10 border-primary-500/50 dark:border-primary-700">
            <div className="text-base font-bold text-gray-900 dark:text-gray-100 mb-2">Upgrade account!</div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-4">5 integrations, 30 team members, advanced features for teams.</div>
            <Button color="primary" block>Upgrade</Button>
          </Card>
        </aside>
      </div>

      {/* Create New File Modal */}
      <Modal open={createOpen} size="md" variant="soft"
        onClose={() => setCreateOpen(false)}
        title="Create New File"
        description="Create a new document or file"
        isOverflow={false}
      >
        <div className="space-y-4">
          <Input label="File Name" placeholder="My Document" variant="soft" color="primary" size="md"
            leadingIcon={<FiFile />}
            required
            value={createData.name}
            onChange={(e) => { handleCreateChange('name', e.target.value); setErrors({}); }}
            error={errors.name}
          />
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-200">File Type</label>
            <DropDown variant="soft" color="primary" size="md" className='w-full'
              label={createData.type === 'document' ? 'Document' : createData.type === 'spreadsheet' ? 'Spreadsheet' : 'Presentation'}
              selectedItem={{ value: createData.type, label: createData.type }}
              onSelect={(item) => handleCreateChange('type', item.value)}
              items={[
                { value: 'document', label: 'Document' },
                { value: 'spreadsheet', label: 'Spreadsheet' },
                { value: 'presentation', label: 'Presentation' },
              ]}
              block
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button color="primary" leftIcon={<FiPlus />} onClick={handleCreate}>Create</Button>
          </div>
        </div>
      </Modal>

      {/* Upload File Modal */}
      <Modal open={uploadOpen} size="md" variant="soft"
        onClose={() => setUploadOpen(false)}
        title="Upload Files"
        description="Upload files to your storage"
      >
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-primary-400 dark:hover:border-primary-500 transition-colors">
            <FiUpload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
            <label className="cursor-pointer">
              <input type="file" multiple className="hidden" onChange={() => {}} />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                <span className="text-primary-600 dark:text-primary-400 font-medium">Click to upload</span> or drag and drop
              </span>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">PDF, DOC, XLS, PPT, Images (max 50MB)</p>
            </label>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setUploadOpen(false)}>Cancel</Button>
            <Button color="primary" leftIcon={<FiUpload />}>Upload</Button>
          </div>
        </div>
      </Modal>

      {/* New Folder Modal */}
      <Modal open={newFolderOpen} size="md" variant="soft"
        onClose={() => setNewFolderOpen(false)}
        title="Create New Folder"
        description="Create a new folder to organize your files"
      >
        <div className="space-y-4">
          <Input label="Folder Name" placeholder="My Folder" variant="soft" color="primary" size="md"
            leadingIcon={<FiFolder />}
            required
            value={folderData.name}
            onChange={(e) => { setFolderData({ name: e.target.value }); setErrors({}); }}
            error={errors.folderName}
          />
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <Button variant="outline" color="secondary" onClick={() => setNewFolderOpen(false)}>Cancel</Button>
            <Button color="primary" leftIcon={<FiFolder />} onClick={handleCreateFolder}>Create Folder</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default FileManager;
