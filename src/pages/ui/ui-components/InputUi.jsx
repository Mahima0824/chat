import React, { useState } from 'react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { FiMail, FiUser, FiPhone, FiCalendar, FiLock, FiSearch } from 'react-icons/fi';

const Section = ({ title, children }) => (
  <Card className='space-y-3'>
    <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
      {children}
    </div>
  </Card>
)

const InputUi = () => {
  const [search, setSearch] = useState('')
  const [bio, setBio] = useState('')
  const [age, setAge] = useState('18')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState('')
  const [pwd, setPwd] = useState('')
  const [vol, setVol] = useState(50)
  const [color, setColor] = useState('#6366f1')

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Input Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Form input elements with various types and styles</p>
        </div>
      </div>

        <form>
          <Section title='Basic Inputs'>
            <Input id='input-name' input-name="name" label='Full Name' placeholder='John Doe' leadingIcon={<FiUser />} />
            <Input id='input-email' name="input-email" type='email' label='Email' placeholder='name@example.com' leadingIcon={<FiMail />} value={email} onChange={(e) => setEmail(e.target.value)} helper='We never share your email.' />
            <Input id='input-phone' name="input-phone" type='tel' label='Phone' placeholder='+91 98765 43210' addonStart='+91' leadingIcon={<FiPhone />} />
            <Input id='input-date' name="input-date" type='date' label='Date' value={date} onChange={(e) => setDate(e.target.value)} leadingIcon={<FiCalendar />} />
          </Section>
        </form>

        <form>
          <Section title='Password, Search, Number & File'>
            <Input id='input-pwd' name="input-pwd" autoComplete='new-password' type='password' label='Password' placeholder='••••••••' value={pwd} onChange={(e) => setPwd(e.target.value)} leadingIcon={<FiLock />} helper='Min 8 characters.' />
            <Input id='input-search' name="input-search" type='search' label='Search' placeholder='Search users...' value={search} onChange={(e) => setSearch(e.target.value)} clearable />
            <Input id='input-age' name="input-age" type='number' label='Age' value={age} onChange={(e) => setAge(e.target.value)} min={0} step={1} />
            <Input id='input-resume' name="input-resume" type='file' label='Resume (PDF)' />
          </Section>
        </form>

      <form>
        <Section title='Select, Textarea & Variants'>
          <Input id='input-role' name="input-role" type='select' label='Role' placeholder='Select role' options={[{ label: 'Admin', value: 'admin' }, { label: 'Editor', value: 'editor' }, { label: 'Viewer', value: 'viewer' }]} />
          <Input id='input-bio' name="input-bio" type='textarea' label='Bio' placeholder='Tell us about yourself' rows={4} value={bio} onChange={(e) => setBio(e.target.value)} showCount maxLength={160} />
          <Input id='input-soft' name="input-soft" label='Soft Variant' placeholder='Soft background' variant='soft' />
          <Input id='input-underline' name="input-underline" label='Underline Variant' placeholder='Underline style' variant='underline' />
        </Section>
      </form>

      <form>
        <Section title='States, Sizes & Colors'>
          <Input id='input-error' name="input-error"  label='With Error' placeholder='Invalid value' error='This field is required' />
          <Input id='input-success' name="input-success" label='With Success' placeholder='Looks good' success />
          <Input id='input-sm' name="input-sm" label='Small' placeholder='Small size' size='sm' />
          <Input id='input-lg' name="input-lg" label='Large' placeholder='Large size' size='lg' />
          <Input id='input-emerald' name="input-emerald" label='Emerald Color' placeholder='Themed with emerald' color='emerald' />
          <Input id='input-rose' name="input-rose" label='Rose Color' placeholder='Themed with rose' color='rose' />
        </Section>
      </form>

      <form>
        <Section title='Inside Icons (Both Sides) & Addons'>
          <Input id='user-ic' name="user-ic" label='Username' placeholder='username' leadingIcon={<FiUser />} trailingIcon={<FiMail />} />
          <Input id='phone-cc' name="phone-cc" type='tel' label='Phone' placeholder='98765 43210' addonStart='+91' />
          <Input id='amount' name="amount" type='number' label='Amount' placeholder='0.00' addonStart='₹' addonEnd='.00' step={0.5} />
          <Input id='search-ic' name="search-ic" type='search' label='Search' placeholder='Find something' trailingIcon={<FiSearch />} clearable />
        </Section>
      </form>

      <form>
        <Section title='Color & Range'>
          <Input id='favColor' name="favColor" type='color' label='Favorite Color' value={color} onChange={(e) => setColor(e.target.value)} />
          <div className='space-y-2'>
            <Input id='vol' name="vol" type='range' label='Volume' inputClassName='w-full' value={vol} onChange={(e) => setVol(e.target.value)} min={0} max={100} />
            <div className='text-xs text-gray-600 dark:text-gray-300'>Value: {vol}</div>
          </div>
        </Section>
      </form>

      <form>
        <Section title='Disabled & Readonly & Ghost'>
          <Input id='input-disabled' name="input-disabled" label='Disabled' placeholder='Disabled field' disabled />
          <Input id='input-readonly' name="input-readonly" label='Read Only' defaultValue='You cannot edit this' readOnly />
          <Input id='input-ghost' name="input-ghost" label='Ghost Variant' placeholder='No borders' variant='ghost' />
          <Input id='input-primary-soft' name="input-primary-soft" label='Primary Soft' placeholder='Primary theme' color='primary' variant='soft' />
        </Section>
      </form>
    </div>
  )
}

export default InputUi;
