import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { FiArrowRight, FiLock } from 'react-icons/fi';
import authImg from "../../assets/auth-img.png";
import logoLight from "../../assets/logo/logo-light.png";
import logoDark from "../../assets/logo/logo-dark.png";

const ResetPassword = () => {
  const navigate = useNavigate()
  const [password, setPassword] = React.useState('1234')
  const [confirmPassword, setConfirmPassword] = React.useState('1234')

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/auth/login')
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
                    <Link to="/auth/login" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">
                      Back to sign in
                    </Link>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Reset password</h2>
                  <p className="text-gray-600 dark:text-gray-400">Enter a new password for your account. Make it strong and unique.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-5">
                    <Input id="new-password" name="new-password" type="password" label="New Password" placeholder="Enter new password" variant="outline" color="primary" size="lg"
                      leadingIcon={<FiLock />}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      helper="Use 8+ characters with a mix of letters, numbers and symbols"
                      autoComplete="new-password" required
                    />

                    <Input id="confirmPassword" name="confirmPassword" type="password" label="Confirm Password" placeholder="Re-enter your new password" variant="outline" color="primary" size="lg"
                      leadingIcon={<FiLock />}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password" required
                    />
                  </div>

                  <Button type="submit" variant="gradient" color="primary" size="xl" round="pill" block className="mt-2"
                    rightIcon={<FiArrowRight className="rtl:rotate-180" />}
                  >
                    Update password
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
            <img src={authImg} alt="Reset password" className="h-full w-full z-10 relative object-contain" />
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

export default ResetPassword;