import React, { useState } from 'react';
import Alerts from '../../../components/ui/Alerts';
import Card from '../../../components/ui/Card';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo']

const AlertsUi = () => {
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  const handleDismiss = (alertId) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  const isAlertVisible = (alertId) => !dismissedAlerts.has(alertId);
  return (
    <div className='space-y-4 sm:space-y-6 mb-4 sm:mb-6'>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Alert Components</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Contextual feedback messages for user actions</p>
        </div>
      </div>

      {/* Default Alerts */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Default Alerts</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`solid-${c}`) && (
              <Alerts
                key={`solid-${c}`}
                color={c}
                title={`${c} alert`}
                onClose={() => handleDismiss(`solid-${c}`)}
              >
                This is a {c} alert — check it out!
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Outline Alerts */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Outline Alerts</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`outline-${c}`) && (
              <Alerts
                key={`outline-${c}`}
                variant='outline'
                color={c}
                title={`${c} alert`}
                onClose={() => handleDismiss(`outline-${c}`)}
              >
                This is an outline {c} alert — check it out!
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Alerts With Icon */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Alerts With Icon</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`icon-${c}`) && (
              <Alerts
                key={`icon-${c}`}
                color={c}
                withIcon
                title={`${c} alert`}
                onClose={() => handleDismiss(`icon-${c}`)}
              >
                This is a {c} alert with icon.
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Alerts Outline With Icon */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Alerts Outline With Icon</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`icon-outline-${c}`) && (
              <Alerts
                key={`icon-outline-${c}`}
                variant='outline'
                color={c}
                withIcon
                title={`${c} alert`}
                onClose={() => handleDismiss(`icon-outline-${c}`)}
              >
                Outline {c} alert with icon.
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Links Alerts */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Links Alerts</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`links-${c}`) && (
              <Alerts
                key={`links-${c}`}
                color={c}
                title={`${c} alert`}
                onClose={() => handleDismiss(`links-${c}`)}
              >
                A simple {c} alert with a <a href="#" className='underline decoration-white/70 font-medium text-white'>link</a>.
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Links Outline Alerts */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Links Outline Alerts</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {COLORS.map(c => (
            isAlertVisible(`links-outline-${c}`) && (
              <Alerts
                key={`links-outline-${c}`}
                variant='outline'
                color={c}
                title={`${c} alert`}
                onClose={() => handleDismiss(`links-outline-${c}`)}
              >
                An outline {c} alert with a <a href="#" className='underline font-medium'>link</a>.
              </Alerts>
            )
          ))}
        </div>
      </Card>

      {/* Additional content */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Additional Content</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {isAlertVisible('additional-primary') && (
            <Alerts
              color='primary'
              withIcon
              title='Heads up!'
              onClose={() => handleDismiss('additional-primary')}
            >
              <p>You can use alerts to draw attention to important information.</p>
              <ul className='list-disc pl-5 mt-2 space-y-1'>
                <li>Informational messages</li>
                <li>Success confirmations</li>
                <li>Warnings and errors</li>
              </ul>
              <p className='mt-2'>Learn more in the <a href="#" className='underline decoration-white/70 font-medium text-white'>docs</a>.</p>
            </Alerts>
          )}
          {isAlertVisible('additional-success') && (
            <Alerts
              color='success'
              title='Well done!'
              onClose={() => handleDismiss('additional-success')}
            >
              <p>Great job! This is a success alert with additional text and a descriptive list.</p>
              <ol className='list-decimal pl-5 mt-2 space-y-1'>
                <li>Save your progress</li>
                <li>Proceed to the next step</li>
              </ol>
            </Alerts>
          )}
        </div>
      </Card>

      {/* Additional Content Outline */}
      <Card>
        <h3 className='text-lg mb-4 font-semibold text-gray-800 dark:text-gray-100'>Additional Content Outline</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {isAlertVisible('additional-outline-warning') && (
            <Alerts
              variant='outline'
              color='warning'
              withIcon
              title='Pay attention!'
              onClose={() => handleDismiss('additional-outline-warning')}
            >
              <p>This is an outline alert containing more detailed information and a list of actions.</p>
              <div className='mt-2'>
                <a href="#" className='underline font-medium'>View details</a>
                <span className='mx-2'>·</span>
                <a href="#" className='underline font-medium'>Retry</a>
              </div>
            </Alerts>
          )}
          {isAlertVisible('additional-outline-danger') && (
            <Alerts
              variant='outline'
              color='danger'
              title='Action required'
              onClose={() => handleDismiss('additional-outline-danger')}
            >
              <p>Please resolve the issues below before proceeding:</p>
              <ul className='list-disc pl-5 mt-2 space-y-1'>
                <li>Missing required fields</li>
                <li>Server responded with an error</li>
              </ul>
            </Alerts>
          )}
        </div>
      </Card>
    </div>
  )
}

export default AlertsUi;
