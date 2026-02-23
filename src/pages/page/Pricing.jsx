import React, { useState } from 'react';
import { FiUser, FiZap, FiUsers, FiCheck, FiStar } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badges from '../../components/ui/Badges';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false)

  const pricingData = {
    monthly: {
      personal: { price: '$0', period: '/month' },
      professional: { price: '$19', period: '/month' },
      team: { price: '$49', period: '/month' }
    },
    yearly: {
      personal: { price: '$0', period: '/free' },
      professional: { price: '$99', period: '/year' },
      team: { price: '$299', period: '/year' }
    }
  }

  const currentPricing = isYearly ? pricingData.yearly : pricingData.monthly

  return (
    <div className="mb-4 sm:mb-6">
      <div className="">

        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Plan & Pricing</h1>
          <p className="text-gray-600 dark:text-gray-400">Simple pricing. No hidden fees. Advanced features for your business</p>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center mt-8">
            <div className="relative inline-flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1">
              {/* Sliding Background */}
              <div className={`absolute top-1 bottom-1 bg-primary-500 dark:bg-primary-500 rounded-full shadow-sm transition-all duration-300 ease-in-out ${isYearly ? 'ltr:left-1/2 rtl:right-1/2 rtl:left-1 ltr:right-1' : 'ltr:left-1 rtl:right-1 rtl:left-1/2 ltr:right-1/2'}`}/>

              <button onClick={() => setIsYearly(false)}
                className={`relative z-10 px-6 py-2.5 text-md font-medium rounded-full transition-colors duration-300 ${!isYearly
                    ? 'text-white dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                Monthly
              </button>
              <button onClick={() => setIsYearly(true)}
                className={`relative z-10 px-6 py-2.5 text-md font-medium rounded-full transition-colors duration-300 ${isYearly
                    ? 'text-white dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                Yearly
              </button>

            </div>
          </div>
        </div>
        {/* Pricing Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">

          {/* Personal Plan */}
          <Card className="relative group">
            <div className="text-center">
              {/* Icon */}
              <div className="w-16 h-16 bg-primary-500/30 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiUser className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Personal</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Perfect plan for Starters</p>

              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">{currentPricing.personal.price}</span>
                <span className="text-gray-600 dark:text-gray-400 ltr:ml-2 rtl:mr-2">{currentPricing.personal.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8 lrt:text-left rtl:text-right">
                <li className="flex items-center gap-3">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">Unlimited projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">Share with 3 team members</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">Sync across devices</span>
                </li>
              </ul>

              <Button variant="solid" color="primary" size="lg" block>Current Plan</Button>
            </div>
          </Card>

          {/* Professional Plan */}
          <Card className="relative group">
            <div className="text-center">
              {/* Icon */}
              <div className="w-16 h-16 bg-primary-500/30 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiZap className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Professional</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">For users who want to do more</p>

              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">{currentPricing.professional.price}</span>
                <span className="text-gray-600 dark:text-gray-400 ltr:ml-2 rtl:mr-2">{currentPricing.professional.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8 lrt:text-left rtl:text-right">
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-primary-600 dark:text-primary-400">Everything in Personal Plan</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">Unlimited projects</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">Share with 10 team members</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-primary-500" />
                  <span className="text-gray-700 dark:text-gray-300">30 day version history</span>
                </li>
              </ul>

              <Button variant="solid" color="primary" size="lg" block>Choose</Button>
            </div>
          </Card>

          {/* Team Plan */}
          <Card className="relative transform  bg-primary-500 dark:bg-primary-500">
            {/* Recommended Badge */}
            <div className="absolute -top-3 right-6">
              <Badges variant="solid" color="secondary" size="sm">
                <FiStar className="w-3 h-3 ltr:mr-1 rtl:ml-1" /> Recommended
              </Badges>
            </div>

            <div className="text-center">
              {/* Icon */}
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiUsers className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">Team</h3>
              <p className="text-white text-opacity-90 mb-6">Your entire team in one place</p>

              <div className="mb-8">
                <span className="text-4xl font-bold text-white">{currentPricing.team.price}</span>
                <span className="text-white text-opacity-90 ltr:ml-2 rtl:mr-2">{currentPricing.team.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8 lrt:text-left rtl:text-right">
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-white" />
                  <span className="text-white">Everything in Professional Plan</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-white" />
                  <span className="text-white">Unlimited team members</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-white" />
                  <span className="text-white">Collaborative workspace</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-white" />
                  <span className="text-white">Sharing permissions</span>
                </li>
                <li className="flex gap-3 items-center">
                  <FiCheck className="w-5 h-5 text-white" />
                  <span className="text-white">Admin tools</span>
                </li>
              </ul>

              <Button variant="soft" color="secondary" size="lg" block>Choose</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Pricing;
