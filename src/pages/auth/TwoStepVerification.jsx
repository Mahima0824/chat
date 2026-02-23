import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { FiArrowRight } from 'react-icons/fi';
import authImg from "../../assets/auth-img.png";
import logoLight from "../../assets/logo/logo-light.png";
import logoDark from "../../assets/logo/logo-dark.png";

const TwoStepVerification = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [digits, setDigits] = React.useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = React.useState(30);
  const inputsRef = React.useRef([]);

  React.useEffect(() => {
    const t = setInterval(() => setResendTimer((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [])

  const handleChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...digits]
    next[idx] = val
    setDigits(next)
    if (val && idx < inputsRef.current.length - 1) inputsRef.current[idx + 1]?.focus()
  }

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus()
    }
    if (e.key === 'ArrowLeft' && idx > 0) inputsRef.current[idx - 1]?.focus()
    if (e.key === 'ArrowRight' && idx < inputsRef.current.length - 1) inputsRef.current[idx + 1]?.focus()
  }

  const handlePaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    const next = text.split('')
    while (next.length < 6) next.push('')
    setDigits(next)
    const lastIndex = Math.min(text.length, 5)
    inputsRef.current[lastIndex]?.focus()
    e.preventDefault()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const code = digits.join('')
    if (code.length === 6) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/auth/reset-password');
      }, 2000);
    } else {
      alert("Please enter all 6 digits");
    }
  };

  const handleResend = () => {
    if (resendTimer > 0) return
    setResendTimer(30)
  }

  return (
    <div className="relative min-h-screen w-full grid lg:grid-cols-12 bg-gray-100 dark:bg-gray-900 overflow-hidden">
      {/* Left form panel */}
      <div className="col-span-12 lg:col-span-7 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-xl mx-auto">
          <Card>
            <div className="md:p-8 relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
                    <Link to="/dashboard/logistics" className="inline-flex items-center justify-center rounded-xl hover:opacity-80 transition-opacity">
                      <img src={logoDark} alt="Fleetyu" className="h-7 w-auto block dark:hidden" />
                      <img src={logoLight} alt="Fleetyu" className="h-7 w-auto hidden dark:block" />
                    </Link>
                    <Link to="/auth/login" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Back to login</Link>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Two-step verification</h2>
                  <p className="text-gray-600 dark:text-gray-400">We sent a 6-digit code to your email. Enter it below to continue.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="flex flex-wrap items-center justify-center gap-3 select-none" onPaste={handlePaste}>
                    {digits.map((d, i) => (
                      <input key={i} ref={(el) => (inputsRef.current[i] = el)} name={`otp-${i}`} id={`otp-input-${i}`} inputMode="numeric" pattern="[0-9]*" maxLength={1} value={d}
                        onChange={(e) => handleChange(i, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(i, e)}
                        className="w-12 2xs:w-10 xs:w-14 h-14 text-center rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Didn't receive the code?</span>
                    <button type="button" 
                      onClick={handleResend} 
                      disabled={resendTimer > 0} 
                      className={`font-medium transition-colors ${
                        resendTimer > 0 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300'
                      }`}
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend code'}
                    </button>
                  </div>

                  <Button type="submit" variant="gradient" color="primary" size="xl" round="pill" block className="mt-2" disabled={loading || digits.some(d => d === '')}
                    rightIcon={!loading && <FiArrowRight className="rtl:rotate-180" />}
                  >
                    {/* Verify and continue */}
                    {loading ? "Verifying..." : "Verify and continue"}
                  </Button>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      By continuing, you agree to our{' '}
                      <Link to="" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Terms of Service</Link>{' '}
                      and{' '}
                      <Link to="" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Privacy Policy</Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Right visual panel */}
      <div className="hidden h-full overflow-hidden lg:block lg:col-span-5">
        <div className="relative h-full w-full overflow-hidden">
          <div className="h-full w-full relative">
            <img src={authImg} alt="Two-step verification" className="h-full w-full z-10 relative object-contain" />
          </div>
        </div>
        <div className='absolute w-16 h-16 rounded-[35px_0_0] z-40 bottom-0 right-0 bg-primary flex ltr:justify-end items-center'>
          <svg className="svg-corner absolute left-[-30px] rotate-[180deg] bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
          <svg className="svg-corner absolute ltr:right-0 rtl:right-0 top-[-30px] rotate-[180deg] bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
        </div>
        <div className='absolute w-16 h-16 rounded-[0_0_35px] z-40 top-0 left-0 bg-primary flex ltr:justify-end items-center'>
          <svg className="svg-corner absolute left-0 bottom-[-30px] corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
          <svg className="svg-corner absolute ltr:right-[-30px] rtl:right-[-30px] top-0 rotate- bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
        </div>
      </div>
    </div>
  )
}

export default TwoStepVerification;