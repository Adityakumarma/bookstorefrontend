import React from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>
    <Header/>
    <div className='grid grid-cols-2 py-20 px-40 justify-center items-center'>
        <div>
            <h1 className='text-6xl text-red-600'>Sorry! Your Payment is Unsuccessfull!</h1>
            <p className='mt-5 mb-10'>We Apologise for the inconvinence caused and appreciate your time for the visit, Thankyou, Have a great day!</p>
            <Link className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore More Books...</Link>
        </div>
        <div>
            <img src="https://cdn1.iconfinder.com/data/icons/finance-763/512/FINANCE_PAYMENT_ERROR_SIDE_VIEW.png" alt="" className='w-3/4 ms-20' />
        </div>
    </div>
    <Footer/>
    
    </>
  )
}

export default PaymentError