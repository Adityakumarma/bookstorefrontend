import React from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { Link } from 'react-router-dom'

function PaymentSuccess() {
  return (
    <>
    <Header/>
    <div className='grid grid-cols-2 py-20 px-40 justify-center items-center'>
        <div>
            <h3 className='text-6xl text-blue-700'>Congratulations!</h3>
            <p className='mt-5 mb-10'>Thankyou For Shopping With Us, Hope you have a great time!</p>
            <Link className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'to={"/all-books"}>Explore More Books...</Link>
        </div>
        <div>
            <img src="https://convers8ions.com/chat/images/Payment-success.png" alt="" className='w-3/4 ' />
        </div>
    </div>


    <Footer/>
    
    </>
  )
}

export default PaymentSuccess