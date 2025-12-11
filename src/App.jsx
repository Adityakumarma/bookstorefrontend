import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Common/Pages/LandingPage';
import Auth from './Common/Pages/Auth';
import Contact from './Common/Pages/Contact';
import PagenotFound from './Common/Pages/PagenotFound';
import AllBooks from './User/Pages/AllBooks';
import Careers from './User/Pages/Careers';
import Profile from './User/Pages/Profile';
import ViewBooks from './User/Pages/ViewBooks';
import AdminBooks from './Admin/Pages/AdminBooks';
import AdminSettings from './Admin/Pages/AdminSettings';
import AdminHome from './Admin/Pages/AdminHome';
import AdminCareers from './Admin/Pages/AdminCareers';
import Preloader from './Common/Pages/Preloader';
import { ToastContainer } from 'react-toastify';
import PaymentSuccess from './User/Pages/PaymentSuccess';
import PaymentError from './User/Pages/PaymentError';
import { useContext } from 'react';
import { userAuthContext } from './context/AuthContext';

function App() {
  const [loader, setloader] = useState(true)
  const {role} = useContext(userAuthContext)

  useEffect(() => {
    setTimeout(() => {
      setloader(false)
    }, 3000)
  })
  return (
    <>


      <Routes>
        {/* Common */}
        <Route path='/' element={loader ? <Preloader /> : <LandingPage />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/careers' element={<Careers />} />

        {/* User */}
        {role == "user" &&
          <>
            <Route path='/all-books' element={<AllBooks />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/view-book/:id' element={<ViewBooks />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-error' element={<PaymentError />} />
          </>}


        {/* Admin */}
        {role == "admin" &&
          <>
            <Route path='/admin-books' element={<AdminBooks />} />
            <Route path='/admin-careers' element={<AdminCareers />} />
            <Route path='/admin-home' element={<AdminHome />} />
            <Route path='/admin-settings' element={<AdminSettings />} />
          </>}

        <Route path='*' element={<PagenotFound />} />


      </Routes>
      <ToastContainer position='top-center' autoClose={3000} theme='dark' />

    </>
  )
}

export default App