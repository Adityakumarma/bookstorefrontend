import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { HiMagnifyingGlass } from "react-icons/hi2";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { getHomeBookAPI } from '../../Services/allAPI';
import { useEffect } from 'react';


function LandingPage() {

  const [homeBook, setHomeBook] = useState([])

  const getHomeBooks = async () => {
    const result = await getHomeBookAPI()
    console.log(result);
    
    setHomeBook(result.data)
  }

  useEffect(() => {
    getHomeBooks()
  }, [])
  return (

    <>
      <Header />
      {/* Landing page */}
      <div style={{ height: "500px" }} className=' flex flex-col  justify-center items-center 
      bg-[url(https://static.vecteezy.com/system/resources/thumbnails/051/488/668/small_2x/quiet-library-with-wooden-shelves-free-photo.jpg)] bg-no-repeat bg-cover'>
        <div className=' w-full flex flex-col h-screen justify-center items-center text-white ' style={{ height: "500px", backgroundColor: "rgba(0,0,0,0.5)" }}>
          <h1 className='text-5xl font-bold '>Wonderful Gifts</h1>
          <p>Give your Family and Friends a book</p>
          <div className='mt-9 flex'>
            <input type="text" placeholder='Search Books' className=' bg-white p-3 rounded-3xl placeholder-gray-500 w-100' />
            <HiMagnifyingGlass className='text-gray-900 text-2xl mt-3' style={{ marginLeft: "-40px" }} />

          </div>
        </div>

      </div>
      {/* New arrival */}
      <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold'> NEW ARRIVALS</h1>
        <h1>Explore Our Latest Collections </h1>
        {homeBook.length>0?
        <div className=' md:grid grid-cols-4 w-full mt-5'>

          {homeBook.map((item) => (
            <div className='p-3'>
              <div className='shadow-xl p-3 rounded'>
                <img height={"500px"} width={"200px"} src={item.imageUrl} alt={item.title} />
                <div className=' text-center mt-3'>
                  <p className='font-bold text-2xl'>{item.title}</p>
                  <p className='font-bold text-xl'>{item.author}</p>
                  <p className='font-bold '>₹ {item.price}</p>
                </div>
              </div>
            </div>
          ))
          }

        </div>
        :
        <p>Loading....</p>
        }

        <div className='text-center my-5'>
          <Link to={"/all-books"}><button className='px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Explore More</button></Link>
        </div>

      </section>
      {/* Featured Authors */}
      <div className="w-full px-30 py-10">
        <div className="md:grid grid-cols-2 gap-10">
          <div className='my-'>
            <h1 className='text-3xl text-center m-3 font-bold'>Featured Authors</h1>
            <h2 className='text-2xl text-center m-3 font-semibold'>Lorem ipsum dolor sit amet.</h2>
            <p className='text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas odio facilis voluptate asperiores dolor officiis recusandae ab, hic Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae, hic! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptas, cum.</p>
            <p className='text-justify mt-3'> culpa accusamus accusantium quam magni delectus dolores perspiciatis enim officia consectetur Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugiat fugit recusandae sapiente commodi iusto ab consequuntur at reprehenderit dignissimos delectus. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi, laboriosam. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste, amet? elit voluptatum similique.</p>
          </div>
          <div className='flex items-center justify-center'>
            <img className='rounded-4xl' src="https://media.istockphoto.com/id/1230749818/photo/portrait-of-smiling-male-owner-of-fashion-store-standing-in-front-of-clothing-display.jpg?s=612x612&w=0&k=20&c=xoWhF-hrQcbMEPDYncHiHF8HJX2YgmYt7T-KLCPZIpY=" alt="" />
          </div>
        </div>

      </div>
      {/* Testimonials */}
      <div>
        <h1 className='text-3xl text-center  font-bold'>Testimonials</h1>
        <h1 className='text-3xl text-center  font-bold mt-3'>Testimonials Details </h1>
        <div className="md:grid grid-cols-3 p-10 ">
          <div className='p-10' >
            <div className='felx items-center justify-center'>
              <img className='rounded-full' width={"500px"} height={"500px"} src="https://cinimage.org/wp-content/uploads/2021/10/Testimonial-Videos-1.png" alt="" />
            </div>
            <h1 className='text-center text-2xl mt-4 font-semibold'>Mathew</h1>
            <p className='text-justify mt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos dolorum rerum possimus ea quasi autem culpa suscipit ullam totam illo.</p>
          </div>
          {/* ---- */}
          <div className='p-10' >
            <div className=''>
              <img className='rounded-full' width={"500px"} height={"500px"} src="https://media.istockphoto.com/id/1230749818/photo/portrait-of-smiling-male-owner-of-fashion-store-standing-in-front-of-clothing-display.jpg?s=612x612&w=0&k=20&c=xoWhF-hrQcbMEPDYncHiHF8HJX2YgmYt7T-KLCPZIpY=" alt="" />
            </div>
            <h1 className='text-center text-2xl mt-4 font-semibold'>Jacob</h1>
            <p className='text-justify mt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos dolorum rerum possimus ea quasi autem culpa suscipit ullam totam illo.</p>
          </div>
          {/* ----- */}
          <div className='p-10' >
            <div className=''>
              <img className='rounded-full' width={"500px"} height={"500px"} src="https://media.istockphoto.com/id/1230749818/photo/portrait-of-smiling-male-owner-of-fashion-store-standing-in-front-of-clothing-display.jpg?s=612x612&w=0&k=20&c=xoWhF-hrQcbMEPDYncHiHF8HJX2YgmYt7T-KLCPZIpY=" alt="" />
            </div>
            <h1 className='text-center text-2xl mt-4 font-semibold'>Grace</h1>
            <p className='text-justify mt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos dolorum rerum possimus ea quasi autem culpa suscipit ullam totam illo.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default LandingPage