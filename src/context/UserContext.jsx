import React, { createContext, useContext, useState } from 'react';
import user1 from '../assets/user/avatar-1.jpg';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 234 567 890',
    bio: 'Admin',
    dob: 'January 15, 1990',
    gender: 'Male',
    language: 'English',
    country: 'United States',
    city: 'New York, NY',
    postalCode: '10001',
    taxId: 'US12345678',
    streetAddress: '123 Main Street, Apartment 4B',
    region: 'New York',
    jobTitle: 'Admin',
    department: 'Administration',
    employeeId: 'EMP-2024-1234',
    joinDate: 'March 10, 2020',
    manager: 'Sarah Johnson',
    workLocation: 'New York Office - Hybrid',
    avatar: user1,
  });

  const updateUserData = (newData) => {
    setUserData(prev => ({ ...prev, ...newData }));
  };

  const fullName = `${userData.firstName} ${userData.lastName}`;

  return (
    <UserContext.Provider value={{ userData, updateUserData, fullName }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
