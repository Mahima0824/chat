import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className=' border-t border-gray-200 dark:border-gray-800 py-4'>
      <div className=' px-4'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-2'>
          <div className='text-center md:text-left'>
            <p className='text-sm text-gray-600  dark:text-gray-100/60 mb-0'>© {new Date().getFullYear()} Fleetyu. All Rights Reserved.</p>
          </div>
          <div className='text-center md:text-right'>
            <p className='text-sm text-gray-600 dark:text-gray-100/60 mb-0'>
              Expertly Designed & Developed by{' '}
              <Link  to="https://mantrakshdevs.com/"  target="_blank"  className='font-medium text-primary-500 hover:text-primary-700 transition-colors'>Mantraksh Devs</Link>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
