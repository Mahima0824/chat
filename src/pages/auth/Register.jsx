import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { FiArrowRight, FiLock, FiMail, FiUser, FiCheck } from 'react-icons/fi';
import { FaGoogle, FaApple, FaGithub } from 'react-icons/fa';
import authImg from "../../assets/auth-img.png";
import logoLight from "../../assets/logo/logo-light.png";
import logoDark from "../../assets/logo/logo-dark.png";

const Register = () => {
  const navigate = useNavigate()
  const [name, setName] = React.useState('John Doe')
  const [email, setEmail] = React.useState('john@example.com')
  const [password, setPassword] = React.useState('1234')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [agree, setAgree] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsLoading(false)
    navigate('/dashboard/logistics')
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
                    <Link to="/dashboard/logistics" className="inline-flex items-center justify-center  rounded-xl hover:opacity-80 transition-opacity">
                      <img src={logoDark} alt="Fleetyu" className="h-7 w-auto block dark:hidden" />
                      <img src={logoLight} alt="Fleetyu" className="h-7 w-auto hidden dark:block" />
                    </Link>
                    <Link to="/auth/login" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Sign in</Link>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Create your account</h2>
                  <p className="text-gray-600 dark:text-gray-400">Enter your details to create your account</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-5">
                    <Input id="reg-name" name="reg-name" type="text" label="Full name" placeholder="Enter your full name" variant="outline" color="primary" size="lg"
                      leadingIcon={<FiUser />}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="on" required
                    />

                    <Input id="reg-email" name="reg-email" type="email" label="Email address" placeholder="Enter your email" variant="outline" color="primary" size="lg"
                      leadingIcon={<FiMail />}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="on" required
                    />

                    <div className="relative">
                      <Input id="reg-password" name="reg-password" label="Password" placeholder="Create a password" variant="outline" color="primary" size="lg"
                        type={showPassword ? "text" : "password"}
                        leadingIcon={<FiLock />}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password" required
                      />
                    </div>

                  </div>

                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-3 cursor-pointer group">
                      <div className="relative">
                        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="sr-only"/>
                        <div className={`w-5 h-5 flex items-center justify-center  rounded-lg border-2 transition-all duration-200 ${agree
                          ? 'bg-gradient-to-br from-primary-500 to-primary-600 border-primary-500 shadow-lg shadow-primary-500/25'
                          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 group-hover:border-primary-400'
                          }`}>
                          <FiCheck className={`w-3 h-3 text-white  transition-opacity duration-200 ${agree ? 'opacity-100' : 'opacity-0'}`} />
                        </div>
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
                        I agree to the{' '}
                        <Link to="" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Terms of Service</Link>{' '}
                        and{' '}
                        <Link to="" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">Privacy Policy</Link>
                      </span>
                    </label>
                  </div>

                  <Button type="submit" variant="gradient" color="primary" size="xl" round="pill" block className="mt-2"
                    rightIcon={isLoading ? null : <FiArrowRight className="rtl:rotate-180" />}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...
                      </div>
                    ) : (
                      'Create Account'
                    )}
                  </Button>

                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-gray-200 dark:border-gray-700" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 bg-white/90 dark:bg-gray-800 backdrop-blur-sm ">Or continue with</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center md:grid md:grid-cols-3 gap-3">
                    <Button variant="outline" color="secondary" size="lg" className='rounded-lg hover:text-white' disabled={isLoading} leftIcon={<FaGoogle className="text-current" />}>Google</Button>
                    <Button variant="outline" color="secondary" size="lg" className='rounded-lg hover:text-white' disabled={isLoading} leftIcon={<FaApple className="text-current" />}>Apple</Button>
                    <Button variant="outline" color="secondary" size="lg" className='rounded-lg hover:text-white' disabled={isLoading} leftIcon={<FaGithub className="text-current" />}>GitHub</Button>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      By creating an account, you agree to our{' '}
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
      <div className="hidden h-full overflow-hidden lg:block lg:col-span-5  ">
        <div className="relative h-full w-full  overflow-hidden">
          <div className="h-full w-full relative">
            <img src={authImg} alt={`Slide `} className="h-full w-full z-10 relative object-contain" />
          </div>
        </div>
        <div className='absolute w-16 h-16 rounded-[35px_0_0] z-40 bottom-0 right-0 bg-primary flex ltr:justify-end items-center'>
          <svg className="svg-corner absolute left-[-30px] rotate-[180deg] bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
          <svg className="svg-corner absolute ltr:right-0 rtl:right-0 top-[-30px] rotate-[180deg] bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
        </div>
        <div className='absolute w-16 h-16 rounded-[0_0_35px] z-40 top-0 left-0 bg-primary flex ltr:justify-end items-center'>
          <svg className="svg-corner absolute left-0  bottom-[-30px] corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
          <svg className="svg-corner absolute ltr:right-[-30px] rtl:right-[-30px] top-0 rotate- bottom-0 corner-slider-button-one text-primary dark:text-primary" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_310_2)"><path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" fill="currentColor"></path></g><defs><clipPath id="clip0_310_2"><rect width="30" height="30" fill="currentColor"></rect></clipPath></defs></svg>
        </div>
      </div>
    </div>

  )
}

export default Register;
