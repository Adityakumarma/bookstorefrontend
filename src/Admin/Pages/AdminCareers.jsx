import React, { useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { IoLocationSharp } from 'react-icons/io5'
import { MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'

function AdminCareers() {
  const [JobList, setJobList] = useState(true)
  const [Applicants, SetApplicants] = useState(false)
  return (
    <>
      <AdminHeader />
      <div className=' md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-center text-3xl font-bold'>Careers</h1>
          {/* tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => { SetApplicants(false), setJobList(true) }} className={JobList ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Job Post</p>
            <p onClick={() => { SetApplicants(true), setJobList(false) }} className={Applicants ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Applicants List</p>
          </div>





          {JobList &&
  <div>
            <div className=''>
    <div className='md:flex justify-between items-center my-8 w-full md:px-20 px-5'>
      <div className='md:flex w-full ms-2 md:ms-0'>
        <input type="text" placeholder='Search By JobTitle' className='border border-gray-200 placeholder-gray-200 p-2 md:w-1/4 w-3/4' />
        <button className='bg-green-800 mt-5 md:mt-0 text-white p-2 rounded md:ms-2 hover:bg-white hover:border hover:border-green-700 hover:text-green-800'>Search</button>
  
  
      </div>
      <div>
        <button className='bg-blue-800 mt-5 md:mt-0 w-full text-white p-2 rounded md:ms-2 hover:bg-white hover:border hover:border-blue-700 hover:text-blue-800'>Add +</button>
      </div>
  
    </div>
  
   </div>
  
            
  
              <div className='border border-gray-200 p-5 shadow my-5'>
                <div className='flex mb-5'>
                  <div className='w-full'>
                    <h1 className='text-xl pb-3 font-bold'>Frontend Developer</h1>
                    <hr />
  
                  </div>
                  <button className='bg-red-600  text-white hover:text-red-600 hover:bg-white hover:border p-3 ms-5 flex items-center'>Delete <MdDelete className='ms-2' /></button>
  
                </div>
                <p className='flex'> <IoLocationSharp className='me-2 mt-1' />Kochi</p>
                <p className='text-lg my-2'><b>Job Type</b> : Full Time</p>
                <p className='text-lg my-2'><b>Salary</b>: 20000-30000/month</p>
                <p className='text-lg my-2'><b>Qualification</b>:B.Tech</p>
                <p className='text-lg my-2'><b>Experience</b>:1-2 yrs</p>
                <p className='text-lg my-2 text-justify'><b>Description </b>: Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus molestias, accusantium distinctio sint minima exercitationem sequi reprehenderit dolore neque omnis vitae, soluta quod blandi
                  tiis obcaecati cupiditate veritatis hic consequatur veniam.</p>
  
              </div>
              <p className='text-red-500 font bold text-4xl text-center'>No Job Posts Available</p>
  </div>
          }

          
          {Applicants &&
            <div className='p-10'>
              <table className='w-full my-3 shadow'>
                <thead>
                  <tr>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Sl. No</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Job Title</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Name</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Qualification</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Email</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Phone</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Cover Letter</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Resume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className='border border-gray-500 p-3 text-center'>1</td>
                    <td className='border border-gray-500 p-3 text-center'>Software Tester</td>
                    <td className='border border-gray-500 p-3 text-center'>Adityakumar</td>
                    <td className='border border-gray-500 p-3 text-center'>Btech</td>
                    <td className='border border-gray-500 p-3 text-center'>adityakumarma@gmail.com</td>
                    <td className='border border-gray-500 p-3 text-center'>1234567890</td>
                    <td className='border border-gray-500 p-3 text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos accusamus enim amet. Consequuntur voluptate maxime eveniet dolorem est, recusandae commodi laborum doloremque iste dolorum. Accusantium labore nemo asperiores odio repudiandae?</td>
                    <td className='border border-gray-500 p-3 text-center'><Link className='text-blue-500 underline'>Resume</Link></td>
                  </tr>
                </tbody>
              </table>
                            <p className='text-red-500 font-bold text-4xl text-center'>No Applicants Available</p>

              
            </div>}


        </div>



      </div>


    </>
  )
}

export default AdminCareers