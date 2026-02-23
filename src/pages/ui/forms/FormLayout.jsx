import React, { useState } from 'react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { FiMail, FiUser, FiPhone, FiLock, FiMapPin, FiHome, FiCalendar, FiCreditCard } from 'react-icons/fi';
import Button from '../../../components/ui/Button';

const Section = ({ title, children, desc }) => (
  <div className='space-y-3'>
    <div>
      <h3 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{title}</h3>
      {desc && <p className='text-sm text-gray-600 dark:text-gray-400'>{desc}</p>}
    </div>
    <Card className='p-5'>
      {children}
    </Card>
  </div>
)

const Actions = ({ submitLabel = 'Submit', secondaryLabel = 'Cancel' }) => (
  <div className='flex items-center gap-3 pt-4'>
    <Button type='submit' >
      {submitLabel}
    </Button>
    <Button type='button' variant='outline' color='danger'>
      {secondaryLabel}
    </Button>
  </div>
)

const FormLayout = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [pwd, setPwd] = useState('')
  const [bio, setBio] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [zip, setZip] = useState('')
  const [company, setCompany] = useState('')
  const [website, setWebsite] = useState('')
  const [dob, setDob] = useState('')
  const [card, setCard] = useState('')

  const onSubmit = (e) => { e.preventDefault() }

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Form Layouts</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Various form layout patterns and structures</p>
        </div>
      </div>

      {/* 1. Simple Stacked Form */}
      <Section title='1) Simple Stacked Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 gap-5'>
          <Input id='s-name' label='Full Name' placeholder='John Doe' leadingIcon={<FiUser />} value={name} onChange={(e) => setName(e.target.value)} required />
          <Input id='s-email' type='email' label='Email' placeholder='you@site.com' leadingIcon={<FiMail />} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input id='s-phone' type='tel' label='Phone' placeholder='98765 43210' addonStart='+91' leadingIcon={<FiPhone />} value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <Actions />
        </form>
      </Section>

      {/* 2. Two Column Form */}
      <Section title='2) Two Column Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='t-first' label='First Name' placeholder='John' leadingIcon={<FiUser />} required />
          <Input id='t-last' label='Last Name' placeholder='Doe' required />
          <Input id='t-email' type='email' label='Email' placeholder='you@site.com' leadingIcon={<FiMail />} required />
          <Input id='t-phone' type='tel' label='Phone' placeholder='98765 43210' addonStart='+91' required />
          <div className='md:col-span-2'><Actions /></div>
        </form>
      </Section>

      {/* 3. Horizontal Form (labels on left) */}
      <Section title='3) Horizontal Form' desc='Labels aligned left and fields on the right for desktop'>
        <form onSubmit={onSubmit} className='space-y-4'>
          {[
            { id: 'h-name', label: 'Full Name', node: <Input id='h-name' placeholder='John Doe' leadingIcon={<FiUser />} required /> },
            { id: 'h-email', label: 'Email', node: <Input id='h-email' type='email' placeholder='you@site.com' leadingIcon={<FiMail />} required /> },
            { id: 'h-phone', label: 'Phone', node: <Input id='h-phone' type='tel' placeholder='98765 43210' addonStart='+91' required /> },
          ].map(r => (
            <div key={r.id} className='grid grid-cols-1 md:grid-cols-3 gap-4 items-center'>
              <label htmlFor={r.id} className='text-sm font-medium text-gray-700 dark:text-gray-200'>{r.label}</label>
              <div className='md:col-span-2'>{r.node}</div>
            </div>
          ))}
          <Actions />
        </form>
      </Section>

      {/* 4. With Icons & Addons */}
      <Section title='4) With Icons & Addons'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='w-user' label='Username' placeholder='username' leadingIcon={<FiUser />} required />
          <Input id='w-email' label='Email' type='email' placeholder='you@site.com' leadingIcon={<FiMail />} trailingIcon={<FiMail />} required />
          <Input id='w-amount' label='Amount' type='number' placeholder='0.00' addonStart='₹' addonEnd='.00' step={0.5} required />
          <Input id='w-phone' label='Phone' type='tel' placeholder='98765 43210' addonStart='+91' required />
          <div className='md:col-span-2'><Actions /></div>
        </form>
      </Section>

      {/* 5. Floating Labels Form */}
      <Section title='5) Floating Labels Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='f-name' label='Full Name' autoComplete='name' placeholder='John Doe' leadingIcon={<FiUser />} floating required />
          <Input id='f-email' label='Email' type='email' autoComplete='email' placeholder='you@site.com' leadingIcon={<FiMail />} floating required />
          <Input id='f-pwd' label='Password' type='password' autoComplete='new-password' placeholder='••••••••' leadingIcon={<FiLock />} floating required />
          <Input id='f-dob' label='Date of Birth' type='date' placeholder='' leadingIcon={<FiCalendar />} floating required />
          <div className='md:col-span-2'><Actions submitLabel='Save Profile' /></div>
        </form>
      </Section>

      {/* 6. Address Form */}
      <Section title='6) Address Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='a-line1' label='Address Line 1' placeholder='House no, street' leadingIcon={<FiHome />} value={address} onChange={(e) => setAddress(e.target.value)} required />
          <Input id='a-line2' label='Address Line 2' placeholder='Area, landmark (optional)' required />
          <Input id='a-city' label='City' placeholder='City' leadingIcon={<FiMapPin />} value={city} onChange={(e) => setCity(e.target.value)} required />
          <Input id='a-zip' label='Zip/Postal Code' placeholder='110001' value={zip} onChange={(e) => setZip(e.target.value)} required />
          <div className='md:col-span-2'><Actions submitLabel='Save Address' /></div>
        </form>
      </Section>

      {/* 7. Sign Up Form (three columns on lg) */}
      <Section title='7) Sign Up Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          <Input id='su-name' label='Full Name' autoComplete='name' placeholder='John Doe' leadingIcon={<FiUser />} required />
          <Input id='su-email' label='Email' type='email' autoComplete='email' placeholder='you@site.com' leadingIcon={<FiMail />} required />
          <Input id='su-phone' label='Phone' type='tel' placeholder='98765 43210' addonStart='+91' required />
          <Input id='su-company' label='Company' placeholder='Company Inc.' value={company} onChange={(e) => setCompany(e.target.value)} required />
          <Input id='su-website' label='Website' type='url' placeholder='https://example.com' value={website} onChange={(e) => setWebsite(e.target.value)} required />
          <Input id='su-pwd' label='Password' type='password' autoComplete='current-password' placeholder='••••••••' leadingIcon={<FiLock />} required />
          <div className='lg:col-span-3'><Actions submitLabel='Create Account' /></div>
        </form>
      </Section>

      {/* 8. Compact/Dense Form */}
      <Section title='8) Compact / Dense Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <Input id='c-name' label='Name' placeholder='John' size='sm' required />
          <Input id='c-email' label='Email' type='email' placeholder='you@site.com' size='sm' required />
          <Input id='c-phone' label='Phone' type='tel' placeholder='98765 43210' addonStart='+91' size='sm' required />
          <Input id='c-bio' type='textarea' label='Short Bio' placeholder='Few words about you' rows={3} size='sm' showCount maxLength={100} required />
          <div className='md:col-span-2'><Actions submitLabel='Update' /></div>
        </form>
      </Section>

      {/* 9. Billing / Payment Form */}
      <Section title='9) Billing / Payment Form'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='b-card' label='Card Number' placeholder='4242 4242 4242 4242' leadingIcon={<FiCreditCard />} value={card} onChange={(e) => setCard(e.target.value)} required />
          <Input id='b-name' label='Name on Card' placeholder='John Doe' required />
          <Input id='b-exp' label='Expiry' placeholder='MM/YY' required />
          <Input id='b-cvv' label='CVV' placeholder='123' required />
          <div className='md:col-span-2'><Actions submitLabel='Pay Now' /></div>
        </form>
      </Section>

      {/* 10. Profile + About (mixed columns) */}
      <Section title='10) Profile + About'>
        <form onSubmit={onSubmit} className='grid grid-cols-1 lg:grid-cols-3 gap-5'>
          <div className='lg:col-span-1 space-y-5'>
            <Input id='p-name' label='Full Name' placeholder='John Doe' value={name} onChange={(e) => setName(e.target.value)} required />
            <Input id='p-email' label='Email' type='email' placeholder='you@site.com' value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input id='p-dob' label='Date of Birth' type='date' value={dob} onChange={(e) => setDob(e.target.value)} required />
          </div>
          <div className='lg:col-span-2'>
            <Input id='p-bio' type='textarea' label='About' placeholder='Tell something about yourself' rows={6} value={bio} onChange={(e) => setBio(e.target.value)} showCount maxLength={500} required />
          </div>
          <div className='lg:col-span-3'><Actions submitLabel='Save Changes' /></div>
        </form>
      </Section>
    </div>
  )
}

export default FormLayout;
