import React, { useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { FaBackward, FaRegEye } from 'react-icons/fa6'
import { Link, useParams } from 'react-router-dom'
import { getABookAPI, makePaymentAPI } from '../../Services/allAPI'
import SERVERURL from '../../Services/serverURL'
import {loadStripe} from '@stripe/stripe-js'

function ViewBooks() {
  const [modal,setModal] = useState(false)
  const [bookDetails,setBookDetails] = useState({})

  const {id} = useParams()

  const getABook = async() =>{
    const token = sessionStorage.getItem("token")
    const reqHeader = {"Authorization" : `Bearer ${token}`}
    try {
      const result = await getABookAPI(id,reqHeader)
      // console.log(result);
      setBookDetails(result.data)
      
    } catch (error) {
      console.log(error);
      
      
    }
  }

  useEffect(()=>{
    getABook()
  })

  const handlePurchase = async()=>{
    const stripe = await loadStripe("pk_test_51ScgRKAC2ToGhduVOxGtLnyoJ7dCcPDDB048fG5o853zvtrz5WUgP3zf0keAVP0qv79oTORKoZNXoLkbD6tuFeZy00vm2gtuF7");
    console.log(stripe);
    const token = sessionStorage.getItem("token")
    if(token){
      const reqHeader = {
        "Authorization" : `Bearer ${token}`
      }
      try {
        const result = await makePaymentAPI(bookDetails,reqHeader)
        console.log(result);
        const checkoutSessionUrl = result.data.checkoutSessionUrl
        if(checkoutSessionUrl){
          window.location.href = checkoutSessionUrl
        }
        
        
      } catch (error) {
        console.log(error);
        
      }
    }
    
  }
  return (
    <>
      <Header />
      <div className=' md:p-20 p-5'>
        <div className='shadow-2xl w-full md:p-10 p-5'>
          <div className='flex justify-end'>
            <FaRegEye onClick={()=>setModal(true)} />

          </div>
          <div className='md:grid grid-cols-[1fr_3fr] w-full'>
            <div>
              <img className='w-full h-100' src={bookDetails?.imageUrl} alt="" />
            </div>
            <div className='px-4'>
              <h1 className='text-center font-medium text-2xl text-red-600'>{bookDetails?.title} </h1>
              <p className='text-center text-blue-500'>- {bookDetails?.author}</p>
              <div className='md:flex justify-between mt-10'>
                <p>Publisher : {bookDetails?.publisher}</p>
                <p>Language : {bookDetails?.language}</p>
                <p>No of Pages : {bookDetails?.noOfPages}</p>
              </div>
               <div className='md:flex justify-between mt-10'>
            <p>Seller mail : {bookDetails?.userMail}</p>
            <p>Real price : ₹ {bookDetails?.price}</p>
            <p>ISBN : {bookDetails?.isbn}</p>
          </div>
          <p className='text-justify mt-10 text-gray-600'>{bookDetails?.abstract}</p>
            <div className='mt-10 flex justify-end'>
              <Link to={"/all-books"}><button className=' flex px-4 py-3 bg-blue-800 rounded text-white hover:bg-white hover:text-blue-800 hover:border hover:border-blue-800 ms-5'>< FaBackward className='me-2 mt-1'/>BACK</button></Link>
              <button onClick={handlePurchase} type='button' className='px-4 py-3 bg-green-800 rounded text-white hover:bg-white hover:text-green-800 hover:border hover:border-green-800 ms-5'>BUY @ ₹ {bookDetails?.dprice} </button>
            </div>

            </div>

          </div>
        </div>
      </div>

      {modal  && 
      <div  className='relative z-10 overflow y-hidden'>
        <div className='bg-gray-500/75 fixed inset-0'>
        <div className='flex justify-center items-center min-h-screen scroll-auto'>
          <div className='bg-white rounded-2xl md:w-250 w-100'>
          <div className='bg-black text-white flex justify-between items-center p-3'>
            <h3>Book Images</h3>
            <button onClick={()=>setModal(false)}>X</button>


          </div>
          <div className='relative p-5'>
            <p className='text-blue-600'>camera click of the book in the hand of seller</p>

          </div>
          <div className='md:flex flex-wrap my-4 overflow-y-hidden'>
            {bookDetails?.uploadImages.length>0 ?
              bookDetails?.uploadImages?.map(img=>(<img style={{width:'200px', height:'300px'}} className='mx-3 md:mb-0 mb-5' src={`${SERVERURL}/imguploads/${img}`} alt="" />)) 
              :
            <p className='ms-5 font-bold text-red-600'>user upload book images are unavaliable.....</p> 
            }

          </div>

        </div>

        </div>

      </div>
      </div>
      }

      <Footer />
    </>
  )
}

export default ViewBooks