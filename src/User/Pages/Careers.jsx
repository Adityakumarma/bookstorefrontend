import React, { useState } from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { IoLocationSharp } from 'react-icons/io5'

function Careers() {
  const [applymodal,setApplyModal] = useState(false)  
  return (
    <>
      <Header />
      <div className='md:px-40 p-5'>
        <div className='text-center my-5'>
          <h1 className='text-3xl font-bold mb-5'>Careers</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias velit pro
            vident quae libero rem illum veritatis ipsam rerum eveniet perspiciatis facilis tenetur eum ducimus invent
            ore, asperiores quos culpa. Sit, enim. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum, voluptates sequi
            tenetur natus possimus adipisci cumque odio sed. Quasi nostrum
            asperiores officiis earum sapiente! Ea iure magni perferendis dolores. Est!</p>
        </div>
       <div className='my-10'>
        <h1 className='text-2xl font-semibold'>Current Opening</h1>
        <div className=" flex my-5 justify-center items-center">
          <input type="text" className='p-2 border border-gray-500  text-black w-100 placeholder-gray-500 rounded-s-lg' placeholder='Search by title' />
          <button type="button" className='bg-blue-900 text-white p-2 ms-1 rounded-e-lg hover:bg-white hover:border hover:text-blue-900 hover:border-blue-900'>Search</button>
        </div>
      </div>
        {/* joblisting */}
        <div className='border border-gray-200 p-5 shadow my-5'>
          <div className='flex mb-5'>
            <div className='w-full'>
              <h1 className='text-xl pb-3 font-bold'>Frontend Developer</h1>
              <hr />

            </div>
            <button onClick={()=>setApplyModal(true)} className='bg-blue-900  text-white hover:text-blue-900 hover:bg-white hover:border p-3 ms-5 flex items-center'>Apply <FaArrowUpRightFromSquare className='ms-2'/></button>

          </div>
          <p className='flex'> <IoLocationSharp className='me-2 mt-1'/>Kochi</p>
                    <p className='text-lg my-2'><b>Job Type</b> : Full Time</p>
                    <p className='text-lg my-2'><b>Salary</b>: 20000-30000/month</p>
                    <p className='text-lg my-2'><b>Qualification</b>:B.Tech</p>
                    <p className='text-lg my-2'><b>Experience</b>:1-2 yrs</p>
                    <p className='text-lg my-2 text-justify'><b>Description </b>: Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus molestias, accusantium distinctio sint minima exercitationem sequi reprehenderit dolore neque omnis vitae, soluta quod blandi
                      tiis obcaecati cupiditate veritatis hic consequatur veniam.</p>

        </div>
      </div>

      {/* apply modal */}

       {applymodal  && 
      <div  className='relative z-10 overflow y-hidden'>
        <div  className='bg-gray-500/75 fixed inset-0'>
        <div className='flex justify-center items-center min-h-screen scroll-auto'>
          <div className='bg-white rounded-2xl md:w-115 w-100'>
          <div className='bg-black text-white flex justify-between items-center p-3'>
            <h3>Application Form</h3>
            <button onClick={()=>setApplyModal(false)}>X</button>


          </div>
          <div className='grid grid-cols-1'>
            <div className='ms-5 mt-4'>
              <input className='w-50 h-8  border-gray-400 border-1 rounded' type="text" placeholder='  Full Name' />
              <input className='w-50 h-8 ms-5 border-gray-400 border-1 rounded ' type="text" placeholder='  Qualification' /> <br /> 
              <input className='w-50 h-8  border-gray-400 border-1 rounded mt-3' type="text" placeholder= '  Email Id' />
              <input className='w-50 h-8 ms-5 border-gray-400 border-1 rounded' type="text" placeholder='  Phone' />
            </div>
            <textarea className='ms-5 w-105 mt-2  border-gray-400 border-1 rounded' placeholder=' Cover Letter'></textarea>
            <label className='mt-3 ms-5' htmlFor="resume">Upload Resume :
              <input className=' file:bg-gray-300 file:h-8 file:ps-2 file:pe-2 w-105 h-8  border-gray-400 border-1 rounded mb-5' type="file" name="" id="resume" placeholder='No file Chosen' />
            </label>
            <div className='w-full bg-gray-300 justify-end flex'>
              <button className='bg-amber-600 rounded p-1 border border-amber-600  hover:bg-white hover:text-amber-600 m-2'>Reset</button>
              <button className='bg-green-600 rounded p-1 border border-green-600 hover:bg-white hover:text-green-600 ms-2 m-2 '>Submit</button>

            </div>

          </div>
          
          </div>

        </div>

        </div>

      </div>}
      <Footer />

    </>
  )
}

export default Careers