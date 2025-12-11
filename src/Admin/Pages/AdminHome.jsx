import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { FaBook, FaUserGraduate, FaUsers } from 'react-icons/fa6'
import { getAllBooksAdminAPI, getAllUsersAPI } from '../../Services/allAPI'

function AdminHome() {
  const [allUsers, setAllUsers] = useState([])
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])

  const getAllBooks = async () => {
    try {
      const result = await getAllBooksAdminAPI()
      console.log(result);
      if (result.status == 200) {
        setAllBooks(result.data)
      }


    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if (token) {
      getAllBooks()
      getAllUsers()
    }
  }, [token])

  const getAllUsers = async () => {
    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await getAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAllUsers(result.data)
      }

    } catch (error) {

    }
  }




  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-4'>
          <div className='md:grid grid-cols-3 text-white'>
            <div className="px-5">
              <div className="grid grid-cols-[1fr_3fr] bg-blue-700 rounded p-4 ">
                <div className='flex justify-center items-center'><FaBook className='text-3xl' /></div>
                <div>
                  <h1>Total No of Books : <span className='text-xl'>{allBooks.length}</span></h1>

                </div>
              </div>
            </div>
            <div className="px-5">
              <div className="grid grid-cols-[1fr_3fr] bg-green-700 rounded p-4 ">
                <div className='flex justify-center items-center'><FaUsers className='text-3xl' /></div>
                <div>
                  <h1>Total No of Users : <span className='text-xl'>{allUsers.length}</span></h1>

                </div>
              </div>
            </div>
            <div className="px-5">
              <div className="grid grid-cols-[1fr_3fr] bg-yellow-500 rounded p-4 ">
                <div className='flex justify-center items-center'><FaUserGraduate className='text-3xl' /></div>
                <div>
                  <h1>Total No of Applicants : <span className='text-xl'>85</span></h1>

                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  )
}

export default AdminHome