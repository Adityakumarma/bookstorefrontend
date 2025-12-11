import React from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { Link } from 'react-router-dom'
import { FaFilter } from 'react-icons/fa'
import { getAllBooksAPI } from '../../Services/allAPI'
import { useEffect } from 'react'
import { useState } from 'react'

function AllBooks() {

  const [token, settoken] = useState("")
  const [allbooks, setAllBooks] = useState([])
  const [allcategory, setAllCategory] = useState([])
  const [tempBooks, setTempBooks] = useState([])
  const [searchKey,setSearchKey] = useState("")

  const getAllBooks = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await getAllBooksAPI(searchKey,reqHeader)
    setAllBooks(result.data)
    setTempBooks(result.data)
    // setAllCategory(result.data.map(item => item.category))
    const tempCategory = result.data.map(item=>item.category)
    setAllCategory([...new Set(tempCategory)])
    // console.log(result);

  }

  useEffect(() => {
    const usertoken = sessionStorage.getItem("token");
    if (usertoken) {
      settoken(usertoken);
    }
  }, []);

  useEffect(() => {
    if (token) {
      getAllBooks();
    }
  }, [token,searchKey]);

const categoryFilter = (category)=>{
  if(category == "No Filter"){
    setAllBooks(tempBooks)
  }else{
    setAllBooks(tempBooks.filter(item=>item.category.toLowerCase() == category.toLowerCase()))
  }
    
}

  return (
    <>
      <Header />


      {token ?

        <>
          <div className='flex flex-col justify-center items-center my-5'>
            <h1 className='text-3xl font-bold my-5'>Collections</h1>
            <div className='flex my-5'>
              <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" className='p-2 border border-gray-200 text-black w-150 placeholder-gray-500 ' placeholder='Search By Title' />
              <button className='bg-blue-900 text-white p-2 hover:bg-white hover:text-blue-900 hover:border-blue-800 ms-1'>Search</button>

            </div>
          </div>
          <div className='md:grid grid-cols-4 md:px-20 p-5 mb-10'>
            {/* filter */}
            <div className='col-span-1'>
              <div className='flex  '>
                <h1>Filters</h1>
                <FaFilter className='mt-1 ms-3' />
              </div>

              {allcategory.map((item, index) => (
                <div onClick={()=>categoryFilter(item)} key={index} className='mt-3'>
                  <input type="radio" id={item} name='filter' />
                  <label className='ms-2' htmlFor={item}>{item}</label>
                </div>
              ))}

              <div onClick={()=>categoryFilter("No Filter")} className='mt-3'>
                <input type="radio" id="nofilter" name='filter' />
                <label className='ms-2' htmlFor="nofilter">No Filter</label>
              </div>

            </div>
            <div className='col-span-3'>
              {allbooks.length > 0 ?
                <div className='md:grid grid-cols-4 mt-5 md:mt-0'>
                  {allbooks.map((item, index) => (
                    <div key={index} className='shadow-2xl rounded p-3 mx-4 my-3'>
                      <img width={'100%'} height={"300px"} src={item.imageUrl} alt={item.title} />
                      <div className='flex flex-col justify-center items-center mt-4'>
                        <p className='text-center'>{item.title}</p>
                        <p className='text-blue-600'>{item.author}</p>
                        <Link to={`/view-book/${item?._id}`} className='bg-blue-900 text-white p-2 mt-1 hover:bg-white hover:text-blue-600 hover:border hover:border-blue-800 w-full text-center'>View Book</Link>

                      </div>
                    </div>
                  ))
                  }
                </div>
                :
                <p className='text-3xl text-red-600 text-center'>
                  No Books Available!
                </p>

              }
            </div>


          </div>
        </>
        :
        <div className='text-center items-center'>
          <img className='ms-130 mt-5' src="https://media.tenor.com/dnrRcPVbLMkAAAAi/locked-in-locked-out.gif" width={"300px"} height={"300px"} alt="" />
          <p className='font-semibold text-xl mt-5 mb-10'>Please <Link className='text-blue-900' to={"/login"}>Login</Link> to explore more</p>
        </div>}


      <Footer />

    </>
  )
}

export default AllBooks