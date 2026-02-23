import React, { useMemo, useState } from 'react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';

const StepHeader = ({ steps, current }) => (
  <div className='flex items-center gap-4 overflow-x-auto pb-1'>
    {steps.map((s, idx) => {
      const active = idx === current
      const done = idx < current
      return (
        <div key={s} className='flex items-center gap-2'>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm whitespace-nowrap 
            ${active ? 'bg-primary-500/10 dark:bg-primary-900/10 border-primary-300 text-primary-700 dark:text-primary-300' : done ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-300 text-emerald-700 dark:text-emerald-300' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'}`}> 
            <span className={`inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full 
              ${active ? 'bg-primary-600 text-white' : done ? 'bg-emerald-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>{idx+1}</span>
            <span>{s}</span>
          </div>
          {idx < steps.length-1 && <div className='w-6 h-px bg-gray-200 dark:bg-gray-700' />}
        </div>
      )
    })}
  </div>
)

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

// Wizard 1: Top stepper with per-step validation
const WizardTopStepper = () => {
  const steps = ['Account', 'Profile', 'Confirm']
  const [step, setStep] = useState(0)
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const emailOk = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/i.test(email)
  const pwdOk = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pwd)
  const nameOk = name.trim().length >= 3
  const phoneOk = /^\+?\d{7,15}$/.test(phone)

  const canNext = useMemo(() => {
    if (step === 0) return emailOk && pwdOk
    if (step === 1) return nameOk && phoneOk
    return true
  }, [step, emailOk, pwdOk, nameOk, phoneOk])

  return (
    <div className='space-y-5'>
      <StepHeader steps={steps} current={step} />
      <form>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {step === 0 && (
            <>
              <Input id='w1-email' type='email' label='Email' autoComplete='email' placeholder='you@site.com' value={email} onChange={e=>setEmail(e.target.value)} error={email && !emailOk && 'Enter a valid email'} success={!!email && emailOk} />
              <Input id='w1-pwd' name="w1-pwd" type='password' autoComplete='current-password' label='Password' placeholder='••••••••' value={pwd} onChange={e=>setPwd(e.target.value)} error={pwd && !pwdOk && 'Min 8 chars incl. Aa and 0-9'} />
            </>
          )}
          {step === 1 && (
            <>
              <Input id='w1-name' label='Full Name' placeholder='John Doe' value={name} onChange={e=>setName(e.target.value)} error={name && !nameOk && 'At least 3 characters'} />
              <Input id='w1-phone' type='tel' label='Phone' placeholder='+919876543210' value={phone} onChange={e=>setPhone(e.target.value)} error={phone && !phoneOk && 'Invalid phone number'} />
            </>
          )}
          {step === 2 && (
            <div className='md:col-span-2 text-sm text-gray-700 dark:text-gray-300'>
              <div className='rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-1 bg-gray-50 dark:bg-gray-900/30'>
                <div><span className='font-medium'>Email:</span> {email || '-'} </div>
                <div><span className='font-medium'>Name:</span> {name || '-'} </div>
                <div><span className='font-medium'>Phone:</span> {phone || '-'} </div>
              </div>
            </div>
          )}
        </div>
        <div className='flex items-center justify-between mt-4'>
          <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0, s-1))} className={`px-4 py-2 rounded-lg border transition-colors ${step===0?'opacity-50 cursor-not-allowed text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700':'text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Back</button>
          {step < steps.length-1 ? (
            <button disabled={!canNext} onClick={()=>setStep(s=>s+1)} className={`px-4 py-2 rounded-lg transition-colors ${canNext ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'}`}>Next</button>
          ) : (
            <button onClick={()=>alert('Submitted Wizard 1!')} className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700'>Submit</button>
          )}
        </div>
      </form>
    </div>
  )
}

// Wizard 4: Timeline style (left timeline, right content)
const WizardTimeline = () => {
  const steps = ['Basics','Team','Summary']
  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [team, setTeam] = useState('')
  const valid0 = title.trim().length > 2
  const valid1 = team.trim().length > 2

  const progress = (step)/(steps.length-1) * 100

  return (
    <div className='space-y-5'>
      <div className='h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden'>
        <div className='h-full bg-primary-500 transition-all' style={{ width: `${progress}%` }} />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-5'>
        <div className='md:col-span-4'>
          <ol className='space-y-4'>
            {steps.map((s, i) => {
              const active = i===step
              const done = i<step
              return (
                <li key={s} className='flex items-start gap-3'>
                  <span className={`mt-0.5 w-6 h-6 rounded-full text-xs font-semibold inline-flex items-center justify-center 
                    ${active ? 'bg-primary-600 text-white' : done ? 'bg-emerald-600 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>{i+1}</span>
                  <button type='button'
                    onClick={() => {
                      if (i <= step) return setStep(i)
                      if (step===0 && !valid0) return
                      if (step===1 && !valid1) return
                      setStep(i)
                    }}
                    className={`text-left ${active?'text-primary-700 dark:text-primary-300':'text-gray-700 dark:text-gray-300'} hover:underline`}
                  >{s}</button>
                </li>
              )
            })}
          </ol>
        </div>
        <div className='md:col-span-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            {step===0 && (
              <Input id='w4-title' label='Project Title' placeholder='Marketing Site' value={title} onChange={e=>setTitle(e.target.value)} />
            )}
            {step===1 && (
              <Input id='w4-team' label='Team Name' placeholder='Growth Team' value={team} onChange={e=>setTeam(e.target.value)} />
            )}
            {step===2 && (
              <div className='md:col-span-2 text-sm text-gray-700 dark:text-gray-300'>
                <div className='rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-1 bg-gray-50 dark:bg-gray-900/30'>
                  <div><span className='font-medium'>Title:</span> {title || '-'} </div>
                  <div><span className='font-medium'>Team:</span> {team || '-'} </div>
                </div>
              </div>
            )}
          </div>
          <div className='mt-4 flex items-center justify-between'>
            <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0, s-1))} className={`px-4 py-2 rounded-lg border transition-colors ${step===0?'opacity-50 cursor-not-allowed text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700':'text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Back</button>
            {step<2 ? (
              <button disabled={(step===0 && !valid0) || (step===1 && !valid1)} onClick={()=>setStep(s=>s+1)} className={`px-4 py-2 rounded-lg transition-colors ${((step===0 && valid0) || (step===1 && valid1)) ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'}`}>Next</button>
            ) : (
              <button onClick={()=>alert('Submitted Wizard 4!')} className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700'>Submit</button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Wizard 5: Card steps (clickable step cards at top)
const WizardCardSteps = () => {
  const steps = ['Info','Contact','Finish']
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const valid0 = name.trim().length>2
  const valid1 = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/i.test(email)

  return (
    <div className='space-y-5'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
        {steps.map((s, i)=>{
          const active = i===step
          const done = i<step
          return (
            <button key={s} type='button' onClick={()=>{
              if (i<=step) return setStep(i)
              if (step===0 && !valid0) return
              if (step===1 && !valid1) return
              setStep(i)
            }}
              className={`p-3 rounded-lg border text-left transition-colors ${active ? 'border-primary-600/50 bg-primary-500/10 dark:bg-primary-900/10' : done ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/10' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              <div className='text-xs text-gray-500 mb-1'>Step {i+1}</div>
              <div className='font-semibold text-gray-800 dark:text-gray-100'>{s}</div>
            </button>
          )
        })}
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {step===0 && (
          <Input id='w5-name' label='Your Name' placeholder='John Doe' value={name} onChange={e=>setName(e.target.value)} />
        )}
        {step===1 && (
          <Input id='w5-email' type='email' label='Email' placeholder='you@site.com' value={email} onChange={e=>setEmail(e.target.value)} error={email && !valid1 && 'Enter a valid email'} />
        )}
        {step===2 && (
          <div className='md:col-span-2 text-sm text-gray-700 dark:text-gray-300'>Review and submit your info.</div>
        )}
      </div>
      <div className='flex items-center justify-between'>
        <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0, s-1))} className={`px-4 py-2 rounded-lg border transition-colors ${step===0?'opacity-50 cursor-not-allowed text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700':'text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Back</button>
        {step<2 ? (
          <button disabled={(step===0 && !valid0) || (step===1 && !valid1)} onClick={()=>setStep(s=>s+1)} className={`px-4 py-2 rounded-lg transition-colors ${((step===0 && valid0) || (step===1 && valid1)) ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'}`}>Next</button>
        ) : (
          <button onClick={()=>alert('Submitted Wizard 5!')} className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700'>Submit</button>
        )}
      </div>
    </div>
  )
}

// Wizard 2: Side steps list with content on the right
const WizardSide = () => {
  const steps = ['Personal', 'Address', 'Review']
  const [step, setStep] = useState(0)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [city, setCity] = useState('')
  const [zip, setZip] = useState('')

  const valid1 = first.trim() && last.trim()
  const valid2 = city.trim() && /^\d{4,10}$/.test(zip)

  return (
    <div className='grid grid-cols-1 md:grid-cols-12 gap-5'>
      <div className='md:col-span-4'>
        <div className='space-y-2'>
          {steps.map((s, i)=>{
            const active = i===step
            const done = i<step
            return (
              <button key={s} onClick={()=>setStep(i)} className={`w-full text-left px-3 py-2 rounded-lg border flex items-center gap-2 transition-colors 
                ${active ? 'border-primary-600/50 bg-primary-500/10 dark:bg-primary-900/10 text-primary-700 dark:text-primary-300' : done ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-700 dark:text-emerald-300' : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                <span className={`w-5 h-5 inline-flex items-center justify-center rounded-full text-xs font-semibold 
                  ${active? 'bg-primary-600 text-white' : done? 'bg-emerald-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>{i+1}</span>
                {s}
              </button>
            )
          })}
        </div>
      </div>
      <div className='md:col-span-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {step===0 && (<>
            <Input id='w2-first' label='First name' value={first} onChange={e=>setFirst(e.target.value)} />
            <Input id='w2-last' label='Last name' value={last} onChange={e=>setLast(e.target.value)} />
          </>)}
          {step===1 && (<>
            <Input id='w2-city' label='City' value={city} onChange={e=>setCity(e.target.value)} />
            <Input id='w2-zip' label='Zip Code' value={zip} onChange={e=>setZip(e.target.value)} error={zip && !/^\d{4,10}$/.test(zip) && 'Digits only (4-10)'} />
          </>)}
          {step===2 && (
            <div className='md:col-span-2 text-sm text-gray-700 dark:text-gray-300'>
              <div className='rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-1 bg-gray-50 dark:bg-gray-900/30'>
                <div><span className='font-medium'>Name:</span> {first} {last}</div>
                <div><span className='font-medium'>City/Zip:</span> {city} {zip}</div>
              </div>
            </div>
          )}
        </div>
        <div className='mt-4 flex items-center justify-between'>
          <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0, s-1))} className={`px-4 py-2 rounded-lg border transition-colors ${step===0?'opacity-50 cursor-not-allowed text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700':'text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Back</button>
          {step<2 ? (
            <button disabled={(step===0 && !valid1) || (step===1 && !valid2)} onClick={()=>setStep(s=>s+1)} className={`px-4 py-2 rounded-lg transition-colors ${((step===0 && valid1) || (step===1 && valid2)) ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'}`}>Next</button>
          ) : (
            <button onClick={()=>alert('Submitted Wizard 2!')} className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700'>Submit</button>
          )}
        </div>
      </div>
    </div>
  )
}

// Wizard 3: Minimal progress bar wizard
const WizardProgress = () => {
  const steps = ['Details','Contact','Finish']
  const [step, setStep] = useState(0)
  const pct = (step)/(steps.length-1) * 100
  const [d1, setD1] = useState('')
  const [d2, setD2] = useState('')

  const valid = step===0 ? d1.trim().length>2 : step===1 ? /@/.test(d2) : true

  return (
    <div className='space-y-5'>
      <div className='h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden'>
        <div className='h-full bg-primary-500 transition-all' style={{ width: `${pct}%` }} />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {step===0 && <Input id='w3-title' label='Project Title' placeholder='Awesome App' value={d1} onChange={e=>setD1(e.target.value)} />}
        {step===1 && <Input id='w3-contact' type='email' label='Contact Email' placeholder='you@site.com' value={d2} onChange={e=>setD2(e.target.value)} error={d2 && !/@/.test(d2) && 'Enter a valid email'} />}
        {step===2 && (
          <div className='md:col-span-2 text-sm text-gray-700 dark:text-gray-300'>Almost there! Click submit to finish.</div>
        )}
      </div>
      <div className='flex items-center justify-between'>
        <button disabled={step===0} onClick={()=>setStep(s=>Math.max(0, s-1))} className={`px-4 py-2 rounded-lg border transition-colors ${step===0?'opacity-50 cursor-not-allowed text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700':'text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>Back</button>
        {step<2 ? (
          <button disabled={!valid} onClick={()=>setStep(s=>s+1)} className={`px-4 py-2 rounded-lg transition-colors ${valid ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'}`}>Next</button>
        ) : (
          <button onClick={()=>alert('Submitted Wizard 3!')} className='px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700'>Submit</button>
        )}
      </div>
    </div>
  )
}

const FormWizard = () => {
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Form Wizard</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Multi-step forms with progress indicators</p>
        </div>
      </div>

      <Section title='Wizard 1: Top Stepper' desc='Multi-step with top stepper and per-step validation.'>
        <WizardTopStepper />
      </Section>

      <Section title='Wizard 2: Side Steps' desc='Vertical steps list with content panel on the right.'>
        <WizardSide />
      </Section>

      <Section title='Wizard 3: Minimal Progress' desc='Compact wizard with a simple progress bar.'>
        <WizardProgress />
      </Section>

      <Section title='Wizard 4: Timeline' desc='Left timeline with gating and progress.'>
        <WizardTimeline />
      </Section>

      <Section title='Wizard 5: Card Steps' desc='Clickable step cards across the top.'>
        <WizardCardSteps />
      </Section>
    </div>
  )
}

export default FormWizard;
