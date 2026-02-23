import React from 'react';
import { useNavigate } from 'react-router-dom';
import SVGComponent from '../../assets/error/error';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { FiHome, FiArrowLeft } from 'react-icons/fi';

const Error404 = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 overflow-hidden p-6">
      <Card className="w-full max-w-2xl mx-auto relative ">
        {/* Decorative corner elements */}
        
        <div className="md:p-12 relative">
          {/* Badge */}
          <div className="flex justify-center">
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">Error 404</span>
          </div>

          {/* SVG Illustration */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md mx-auto">
              <SVGComponent className="w-full h-auto animated" />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="gradient" color="primary" size="lg" round="pill"
              leftIcon={<FiHome />}
              onClick={() => navigate('/dashboard/logistics')}
              className="shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto"
            >
              Go to Dashboard
            </Button>
            <Button variant="outline" color="secondary" size="lg" round="pill"
              leftIcon={<FiArrowLeft />}
              onClick={() => navigate(-1)}
              className="border-gray-300 dark:border-gray-700 hover:border-primary-500 w-full sm:w-auto"
            >
              Go Back
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Error404;
