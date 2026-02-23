import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { FiHome, FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

const Error500 = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-rose-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 overflow-hidden p-6">
      <Card className="w-full max-w-2xl mx-auto relative overflow-hidden">
        <div className="md:p-12 relative">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">Error 500</span>
          </div>

          {/* Icon Illustration */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-rose-200/30 dark:bg-rose-500/10 rounded-full blur-2xl" aria-hidden />
              <div className="relative bg-gradient-to-br from-rose-500 to-rose-600 dark:from-rose-600 dark:to-rose-700 rounded-full p-12 shadow-2xl">
                <FiAlertTriangle className="w-32 h-32 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">Internal Server Error</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md mx-auto">Something went wrong on our end. We're working to fix the issue. Please try again later.</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="gradient" color="primary" size="lg" round="pill"
              leftIcon={<FiRefreshCw />}
              onClick={() => window.location.reload()}
              className="shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto"
            >
              Refresh Page
            </Button>
            <Button variant="outline" color="secondary" size="lg" round="pill"
              leftIcon={<FiHome />}
              onClick={() => navigate('/dashboard/logistics')}
              className="border-gray-300 dark:border-gray-700 hover:border-primary-500 w-full sm:w-auto"
            >
              Go to Dashboard
            </Button>
          </div>

          {/* Additional Help */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>Still having issues?</span>
              <Link to="/help" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">Contact Support</Link>
            </div>
          </div>
        </div>

        {/* Decorative corner SVGs */}

      </Card>
    </div>
  )
}

export default Error500;
