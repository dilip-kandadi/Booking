import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react'
import Login from './Login'
import Signup from './Signup'
import Dashboard from './Dashboard';
import CustomerDashboard from './CustomerDashboard';
import ProviderDashboard from './ProviderDashboard';
function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Navigate to="/login"/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/customer-dashboard" element={<CustomerDashboard />} />
      <Route path="/provider-dashboard" element={<ProviderDashboard />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App