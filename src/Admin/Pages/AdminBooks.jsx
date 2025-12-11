import React, { useEffect, useState } from 'react'
import AdminSidebar from '../Components/AdminSidebar'
import AdminHeader from '../Components/AdminHeader'
import { approveBookStatusAPI, getAllBooksAdminAPI, getAllUsersAPI } from '../../Services/allAPI'
import SERVERURL from '../../Services/serverURL'

function AdminBooks() {
  const [BooklistStatus, SetBookListStatus] = useState(true)
  const [UserStatus, SetUserStatus] = useState(false)
  const [token, setToken] = useState("")
  const [allUsers, setAllUsers] = useState([])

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

    getAllBooks()
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))

    }
  }, [])

  const handleapproval = async (id) => {
    console.log(id);
    try {
      const result = await approveBookStatusAPI(id)
      console.log(result);
      getAllBooks()


    } catch (error) {
      console.log(error);


    }


  }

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
      <div className=' md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-center text-3xl font-bold'>All Books</h1>
          {/* tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => { SetUserStatus(false), SetBookListStatus(true) }} className={BooklistStatus ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Book List</p>
            <p onClick={() => { SetUserStatus(true), SetBookListStatus(false), getAllUsers() }} className={UserStatus ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Users</p>
          </div>
          {BooklistStatus &&
            <div className='md:grid grid-cols-4 w-full my-5'>
              {allBooks?.length > 0 ?
                allBooks?.map((book, index) => (
                  <div key={index} className='shadow rounded p-3 m-4'>
                    <img width={"100%"} height={"300px"} src={book?.imageUrl} alt="" />
                    <div className='flex flex-col justify-center items-center mt-4'>
                      <p>{book?.title}</p>
                      <p>{book?.author}</p>
                      <p>₹ {book?.dprice}</p>
                      {book?.status == "pending" &&
                        <button onClick={() => handleapproval(book?._id)} className='w-full p-3 rounded border bg-green-700 text-white hover:border-green-600 mt-3 hover:bg-white hover:text-green-700'>Approve</button>}
                      {book?.status == "approved" &&
                        <div className='w-full flex justify-end'>
                          <img src="https://img.freepik.com/premium-vector/approved-stamp-seal-isolated-transparent-background_692379-606.jpg?w=2000" style={{ width: "50px", borderRadius: "50%" }}></img>
                        </div>}

                    </div>


                  </div>
                ))
                :
                <p>No books Available</p>
              }



            </div>
          }

          {UserStatus &&
            <div className=' md:grid grid-cols-3 w-full my-5'>
              {allUsers?.length > 0 ?
                allUsers.map((item,index) => (
                  <div key={index} className='shadow rounded p-2 m-2 bg-gray-200'>
                    <p className='text-red-700 font-bold ms-3'>ID : {item?._id}</p>
                    <div className='flex items-center mt-3'>
                      <img className='ms-2 me-2' style={{ borderRadius: "50%" }} width={"100px"} height={"100px"} src={`${SERVERURL}/imguploads/${item.profile}`}  alt="" />
                      <div className='flex flex-col ml-3 w-full'>
                        <p className='text-blue-800 text-lg font-bold'>{item.username}</p>
                        <p>{item.email}</p>
                      </div>

                    </div>

                  </div>
                ))



                :
                <div>
                  <p className='text-red-600'>No Users Available!</p>
                </div>}
            </div>

          }

        </div>



      </div>


    </>
  )
}

export default AdminBooks