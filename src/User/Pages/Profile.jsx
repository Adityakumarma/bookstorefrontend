import React, { useContext, useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { MdVerified } from 'react-icons/md'
import { ToastContainer, toast } from 'react-toastify';
import { addBookAPI, deleteUserAddedBookAPI, getUserBooksAPI, getUserPurchaseHistoryAPI } from '../../Services/allAPI'
import EditProfile from '../Components/EditProfile'
import SERVERURL from '../../Services/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';

function Profile() {
  const [sellBook, SetSellBook] = useState(true)
  const [BookStatus, SetBookStatus] = useState(false)
  const [Purchasehist, SetPurchasehist] = useState(false)
  const [preview, setPreview] = useState("")
  const [allUploadImages, setAllUploadImages] = useState([])
  const [token, settoken] = useState("")
  const [username, setUsername] = useState("")
  const [bio, setbio] = useState("")
  const [userProfile, setUserProfile] = useState("")
  const [userAddedBooks, setUserAddedBooks] = useState([])
  const [deleteBookStatus, setDeleteBookStatus] = useState(false)
  const [purchaseHistory, setPurchasehistory] = useState([])

  const {userProfileUpdateStatus} = useContext(userProfileUpdateContext)


  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    noOfPages: "",
    imageUrl: "",
    price: "",
    dprice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadImages: []
  })
  // console.log(bookDetails);

  const reset = () => {
    setBookDetails({
      title: "",
      author: "",
      noOfPages: "",
      imageUrl: "",
      price: "",
      dprice: "",
      abstract: "",
      publisher: "",
      language: "",
      isbn: "",
      category: "",
      uploadImages: []

    })
    setAllUploadImages([])
    setPreview("")
  }

  const handleFile = (e) => {
    // console.log(e.target.files[0]);
    const fileArray = bookDetails.uploadImages
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadImages: fileArray })

    // Convert files to URL
    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)
    let images = allUploadImages
    images.push(url)
    setAllUploadImages(images)

  }
  // console.log(allUploadImages);

  const handleAddBook = async () => {
    const {
      title, author, noOfPages, imageUrl, price, dprice, abstract, publisher, language, isbn, category, uploadImages } = bookDetails
    if (!title || !author || !noOfPages || !imageUrl || !price || !dprice || !abstract || !publisher || !language || !isbn || !category || uploadImages.length == 0) {
      toast.info("Fill Form completely")
    } else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImages.forEach(img => {
            reqBody.append("uploadImages", img)
          })
        }
      }
      try {
        const result = await addBookAPI(reqBody, reqHeader)
        console.log(result);
        if (result.status == 200) {
          toast.success("Book Added Successfully")
          reset()
        } else if (result.status == 401) {
          toast.warning(result.response.data)
        } else {
          toast.error("Book Not Added")
          reset()
        }

      }
      catch (error) {
        toast.error("Something Went Wrong")

      }
    }
  }

  // get user added Books

  const getUserAddedBooks = async () => {
    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await getUserBooksAPI(reqHeader)
      console.log(result);
      setUserAddedBooks(result.data)


    } catch (error) {
      console.log(error);


    }
  }
  // console.log(userAddedBooks);

  useEffect(() => {
    if (Purchasehist == true)
      getPurchaseHistory()
  }, [Purchasehist])

  useEffect(() => {
    if (BookStatus == true) {
      getUserAddedBooks()

    }
  }, [BookStatus, deleteBookStatus])

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      settoken(sessionStorage.getItem("token"))
    }
    if (sessionStorage.getItem("existingUser")) {
      const name = JSON.parse(sessionStorage.getItem("existingUser"))
      setUsername(name.username)
      setbio(name.bio)
      setUserProfile(name.profile)

    }
  }, [userProfileUpdateStatus])

  const handleDeleteBook = async (id) => {
    try {
      const result = await deleteUserAddedBookAPI(id)
      if (result.status == 200) {
        setDeleteBookStatus(true)
        toast.success("Book Deleted Successfully")
      } else {
        toast.error("Something went wrong!")
      }

    } catch (error) {
      console.log(error);

    }
  }
  const getPurchaseHistory = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getUserPurchaseHistoryAPI(reqHeader)
      console.log(result);
      setPurchasehistory(result.data)
      getUserAddedBooks()
    } catch (error) {
      console.log(error);


    }
  }


  return (
    <>
      <Header />
      <div style={{ height: "200px" }} className='bg-black'></div>
      <div className='bg-white p-3' style={{ width: "230px", height: "230px", borderRadius: "52%", marginLeft: "70px", marginTop: "-130px" }}>
        <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src={userProfile == "" ? "https://static.vecteezy.com/system/resources/previews/036/280/651/original/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg" : userProfile.startsWith("http") ? userProfile : `${SERVERURL}/imguploads/${userProfile}`}  alt="" />
      </div>
      <div className='md:flex justify-between px-20 mt-5'>
        <div className='flex items-center'>
          <h1 className='font-bold md:text-3xl text-2xl'>{username}</h1>
          <MdVerified className='text-blue-500 ms-3 mt-2 text-xl' />
        </div>
        <EditProfile />

      </div>
      <p className='ms-22'>{bio}</p>
      <div>
        <div className='flex justify-center items-center my-8 font-medium text-lg'>
          <p onClick={() => { SetBookStatus(false), SetPurchasehist(false), SetSellBook(true) }} className={sellBook ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Sell Book</p>
          <p onClick={() => { SetBookStatus(true), SetPurchasehist(false), SetSellBook(false) }} className={BookStatus ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Book Status</p>
          <p onClick={() => { SetBookStatus(false), SetPurchasehist(true), SetSellBook(false) }} className={Purchasehist ? "text-blue-500 p-4 border-gray-200 border-t rounded cursor-pointer " : 'p-4 border-b border-gray-200 cursor-pointer'}>Purchase History</p>

        </div>

      </div>

      {sellBook && <div>
        <div className='bg-gray-200 p-5 mx-40 rounded mb-20'>
          <div>
            <h1 className='text-center font-bold text-2xl mb-3'>Book Details</h1>
          </div>
          <div className='grid grid-cols-2 '>
            <div className='ms-10 '>
              <input value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} className='bg-white border border-white rounded  mt-3 w-90 h-9 ' type="text" placeholder='  Title' /> <br />
              <input value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  Author' /><br />
              <input value={bookDetails.noOfPages} onChange={(e) => setBookDetails({ ...bookDetails, noOfPages: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  No of Pages' /> <br />
              <input value={bookDetails.imageUrl} onChange={(e) => setBookDetails({ ...bookDetails, imageUrl: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  Image Url' /> <br />
              <input value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  Price' /><br />
              <input value={bookDetails.dprice} onChange={(e) => setBookDetails({ ...bookDetails, dprice: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  Discount Price' /><br />
              <textarea value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} className='bg-white border border-white rounded  mt-3 w-90 h-9' type="" placeholder='  Abstract' /><br />

            </div>
            <div className='ms-10'>
              <input value={bookDetails.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} className='bg-white border border-white rounded  mt-3 w-90 h-9' type="text" placeholder='  Publisher' /> <br />
              <input value={bookDetails.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} className='bg-white border border-white rounded  mt-3 w-90 h-9' type="text" placeholder='  Language' /><br />
              <input value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} className='bg-white border border-white  rounded mt-3 w-90 h-9' type="text" placeholder='  ISBN' /> <br />
              <input value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} className='bg-white border border-white rounded mt-3 w-90 h-9' type="text" placeholder='  Category' /> <br />

              {preview ? <img src={preview} style={{ width: "200px", height: "200px", marginTop: "15px" }} alt="" />
                :
                <label htmlFor="uploadbook">
                  <input onChange={(e) => handleFile(e)} type="file" id='uploadbook' style={{ display: 'none' }} />
                  <img className=' ms-20 mb-3 mt-10' src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" style={{ width: "200px", height: "200px", borderRadius: "50%" }} alt="upload book" />

                </label>}

              <div className='mt-10 flex items-center gap-5'>

                {allUploadImages.map((item) => (
                  <img src={item} alt="" style={{ width: "50px", height: "50px" }} />

                ))
                }
                {(allUploadImages.length > 0 && allUploadImages.length < 3) &&
                  <label htmlFor="uploadbook">
                    <input onChange={(e) => handleFile(e)} type="file" id='uploadbook' style={{ display: 'none' }} />
                    <img className=' ms-20 mb-3 mt-10' src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" style={{ width: "50px", height: "50px", borderRadius: "50%" }} alt="upload book" />

                  </label>
                }





              </div>


            </div>


          </div>
          <div className='flex md:justify-end justify-center mt-5'>
            <button onClick={reset} type='submit' className='bg-amber-700 text-white px-5 py-3 rounded hover:border hover:border-amber-700 hover:bg-white hover:text-amber-700'>Reset</button>
            <button onClick={handleAddBook} type='submit' className='bg-green-700 text-white px-5 py-3 rounded hover:border hover:border-green-700 ms-4 hover:bg-white hover:text-green-700'>Submit </button>
          </div>

        </div>

      </div>}


      {BookStatus && <div>
        <div className='p-10 my-10 shadow rounded'>
          {userAddedBooks?.length > 0 ?
            userAddedBooks?.map((books) => (
              <div className='bg-gray-200 p-5 rounded mt-4'>
                <div className='md:grid grid-cols-[3fr_1fr]'>
                  <div className='px-4'>
                    <h1 className='text-2xl font-bold'>{books?.title}</h1>
                    <h2>{books?.author}</h2>
                    <h3 className='text-blue-600'> ₹ {books?.price}</h3>
                    <p>{books?.abstract}</p>
                    <div className='flex mt-5'>
                      {books?.status == "pending" ? <img style={{ width: "70px", height: "70px" }} src="https://www.psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="" />
                        : books?.status == "approved" ? <img style={{ width: "70px", height: "70px" }} src="https://juststickers.in/wp-content/uploads/2017/08/seal-of-approval.png" alt="" />
                          : <img style={{ width: "70px", height: "70px" }} src="https://cdn-icons-png.flaticon.com/512/6188/6188726.png" alt="" />
                      }
                    </div>

                  </div>
                  <div className='px-4 mt-4 md:mt-4'>
                    <img className='w-full' style={{ height: "300px" }} src={books.imageUrl} alt="" />
                    <div className='flex justify-end mt-4'>
                      <button type='button' onClick={() => handleDeleteBook(books?._id)} className='p-2 rounded bg-red-600 w-20 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'> Delete</button>

                    </div>

                  </div>

                </div>

              </div>
            ))

            :
            <div className='flex flex-col justify-center items-center mt-10'>
              <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt="" className='w-40 h-40' />
              <p className='text-red-600 text-xl sm:text-2xl'>No Books Added Yet</p>

            </div>}

        </div>

      </div>}


      {Purchasehist && <div>
        <div className='p-10 my-20 shadow rounded'>
          {purchaseHistory?.map((book) => (
            <div className='bg-gray-200 p-5 rounded mt-4'>

              <div className='md:grid grid-cols-[3fr_1fr]'>

                <div className='px-4'>
                  <h1 className='text-2xl font-bold'>{book.title}</h1>
                  <h2>{book.author}</h2>
                  <h3 className='text-blue-600'> ₹ {book.price}</h3>
                  <p>{book.abstract}</p>


                </div>

                <div className='px-4 mt-4 md:mt-4 '>
                  <img className='w-full' style={{ height: "250px" }} src={book.imageUrl} alt="" />

                </div>

              </div>


            </div>
          ))}
        </div>
      </div>}

      <Footer />

    </>
  )
}

export default Profile