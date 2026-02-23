import React, { useState, useEffect } from 'react';
import RoutesPath from './routes/RoutesPath';
import Loader from './layout/Loader';

const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <RoutesPath />
  )
}

export default App;
