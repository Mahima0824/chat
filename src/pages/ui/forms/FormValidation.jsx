import React, { useEffect, useState } from 'react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { FiMail, FiUser, FiPhone, FiLock } from 'react-icons/fi';

const Section = ({ title, desc, children }) => (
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

const Actions = ({ submitLabel = 'Submit' }) => (
  <div className='pt-3'>
    <button type='submit' className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors'>
      {submitLabel}
    </button>
  </div>
)

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const phoneRegex = /^\+?\d{7,15}$/
const strongPwd = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

const FormValidation = () => {
  // 1) Basic Required
  const [rName, setRName] = useState('')
  const [rEmail, setREmail] = useState('')
  const rErrors = {
    name: rName.trim() === '' ? 'Name is required' : '',
    email: rEmail.trim() === '' ? 'Email is required' : (!emailRegex.test(rEmail) ? 'Enter a valid email' : ''),
  }

  // 2) Live Validation (Email + Phone)
  const [lvEmail, setLvEmail] = useState('')
  const [lvPhone, setLvPhone] = useState('')
  const lvEmailErr = lvEmail && !emailRegex.test(lvEmail) ? 'Invalid email format' : ''
  const lvPhoneErr = lvPhone && !phoneRegex.test(lvPhone) ? 'Invalid phone (+country optional, 7-15 digits)' : ''

  // 3) Password Strength + Confirm
  const [pwd, setPwd] = useState('')
  const [confirmPwd, setConfirmPwd] = useState('')
  const pwdErr = pwd && !strongPwd.test(pwd) ? 'Min 8 chars with uppercase, lowercase and number' : ''
  const confirmErr = confirmPwd && confirmPwd !== pwd ? "Passwords don't match" : ''

  // 4) Username Async Availability (demo)
  const [username, setUsername] = useState('')
  const [checking, setChecking] = useState(false)
  const [available, setAvailable] = useState(null) // true | false | null
  useEffect(() => {
    if (!username) { setAvailable(null); return }
    setChecking(true)
    const id = setTimeout(() => {
      // fake collision for demo
      const taken = ['admin','mahima','test','user'].includes(username.toLowerCase())
      setAvailable(!taken)
      setChecking(false)
    }, 500)
    return () => clearTimeout(id)
  }, [username])

  // 5) Complex Form (All together)
  const [cEmail, setCEmail] = useState('')
  const [cPhone, setCPhone] = useState('')
  const [cName, setCName] = useState('')
  const cErr = {
    name: cName.trim() ? '' : 'Required',
    email: cEmail ? (emailRegex.test(cEmail) ? '' : 'Invalid email') : 'Required',
    phone: cPhone ? (phoneRegex.test(cPhone) ? '' : 'Invalid phone') : 'Required'
  }

  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Form Validation</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Client-side form validation with error handling</p>
        </div>
      </div>

      {/* 1. Basic Required */}
      <Section title='1) Basic Required Fields' desc='Display errors on submit if fields are empty or invalid.'>
        <form onSubmit={(e)=>{e.preventDefault(); if(!rErrors.name && !rErrors.email){ alert('Submitted!') }}} className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='r-name' label='Full Name' placeholder='John Doe' value={rName} onChange={(e)=>setRName(e.target.value)} error={rErrors.name} />
          <Input id='r-email' type='email' label='Email' placeholder='you@site.com' value={rEmail} onChange={(e)=>setREmail(e.target.value)} error={rErrors.email} />
          <div className='md:col-span-2'><Actions /></div>
        </form>
      </Section>

      {/* 2. Live Validation */}
      <Section title='2) Live Validation' desc='Inline feedback while typing.'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='lv-email' type='email' label='Email' placeholder='you@site.com' value={lvEmail} onChange={(e)=>setLvEmail(e.target.value)} error={lvEmailErr} success={!!lvEmail && !lvEmailErr} leadingIcon={<FiMail />} />
          <Input id='lv-phone' type='tel' label='Phone' placeholder='+919876543210' value={lvPhone} onChange={(e)=>setLvPhone(e.target.value)} error={lvPhoneErr} success={!!lvPhone && !lvPhoneErr} addonStart='+91' leadingIcon={<FiPhone />} />
        </div>
      </Section>

      {/* 3. Password Strength + Confirm */}
      <Section title='3) Password Strength + Confirm' desc='Require strong password and matching confirmation.'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='pwd' type='password' label='Password' placeholder='••••••••' value={pwd} onChange={(e)=>setPwd(e.target.value)} error={pwdErr} leadingIcon={<FiLock />} helper='Use 8+ chars incl. Aa and 0-9.' />
          <Input id='cpwd' type='password' label='Confirm Password' placeholder='••••••••' value={confirmPwd} onChange={(e)=>setConfirmPwd(e.target.value)} error={confirmErr} leadingIcon={<FiLock />} />
        </div>
      </Section>

      {/* 4. Async Username */}
      <Section title='4) Username Availability (Async demo)' desc='Checks availability after you stop typing.'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <Input id='u-username' label='Username' placeholder='yourname' value={username}
            onChange={(e)=>setUsername(e.target.value)}
            leadingIcon={<FiUser />}
            helper={checking ? 'Checking...' : available==null ? 'Enter a username' : (available ? 'Available' : 'Already taken')}
            success={available===true}
            error={available===false && 'Already taken'}
          />
          <Input id='u-email' type='email' label='Email' placeholder='you@site.com' leadingIcon={<FiMail />} />
        </div>
      </Section>

      {/* 5. Complex Form */}
      <Section title='5) Complex Validation Form' desc='Combine required, regex and length rules.'>
        <form onSubmit={(e)=>{e.preventDefault(); if(!cErr.name && !cErr.email && !cErr.phone){ alert('All good!') }}} className='grid grid-cols-1 md:grid-cols-3 gap-5'>
          <Input id='c-name' label='Full Name' placeholder='John Doe' value={cName} onChange={(e)=>setCName(e.target.value)} error={cErr.name} />
          <Input id='c-email' type='email' label='Email' placeholder='you@site.com' value={cEmail} onChange={(e)=>setCEmail(e.target.value)} error={cErr.email} />
          <Input id='c-phone' type='tel' label='Phone' placeholder='+919876543210' value={cPhone} onChange={(e)=>setCPhone(e.target.value)} error={cErr.phone} />
          <div className='md:col-span-3'><Actions submitLabel='Validate & Submit' /></div>
        </form>
      </Section>
    </div>
  )
}

export default FormValidation;