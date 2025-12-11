import React, { useContext } from 'react'
import AdminHeader from '../Components/AdminHeader'
import Footer from '../../Common/Components/Footer'
import AdminSidebar from '../Components/AdminSidebar'
import { FaRegEdit } from 'react-icons/fa'
import { useState } from 'react'
import { useEffect } from 'react'
import { updateAdminProfileAPI } from '../../Services/allAPI'
import { toast } from 'react-toastify'
import SERVERURL from '../../Services/serverURL'
import { adminProfileUpdateContext } from '../../context/ContextShare'

function AdminSettings() {
  const [token, setToken] = useState('')
  const [existingProfile, setExistingProfile] = useState('')
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profile: ""
  })
  const [preview, setPreview] = useState("")

  const handleSubmit = async () => {
    const { username, password, confirmPassword } = adminDetails
    if (!username || !password || !confirmPassword) {
      toast.info("Please Fill all Details!")
    } else {
      if (password != confirmPassword) {
        toast.warning("Password Doesn't Match")
      } else {
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }

        if (preview) {
          const reqBody = new FormData()
          for (let key in adminDetails) {
            reqBody.append(key, adminDetails[key])
          }

          const result = await updateAdminProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile updated successfully!")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)

          } else {
            toast.error("Something Went wrong")
          }
        } else {
          const result = await updateAdminProfileAPI({ username, password, profile: existingProfile }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile Updated Successfully!!!")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error("Something Went wrong")
          }
        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem('token'))
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
      setExistingProfile(user.profile)
    }
  }, [])

  const handleReset = () => {
    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
    setExistingProfile(user.profile)
    setPreview("")
  }

  const handleFile = (e) => {
    setAdminDetails({ ...adminDetails, profile: e.target.files[0] })
    setPreview(URL.createObjectURL(e.target.files[0]))
  }

  const {setAdminProfileUpdateStatus} = useContext(adminProfileUpdateContext)

  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-2 '>
          <h1 className='text-3xl text-center font-semibold '>Settings</h1>
          <div className='md:grid grid-cols-2 mt-10'>
            <div className='md:px-10 px-5'>
              <p className='text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius nam, sed libero sit laboriosam consequatur architecto
                temporibus natus. Iste harum, placeat a architecto consectetur Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Velit aliquid ea odit tempora magni quod mollitia exercitationem
                vitae molestiae. Qui consequatur, nihil assumenda quod unde eaque quam explicabo sint enim.
                nam necessitatibus sint maiores praesentium voluptatibus?</p>
              <p className='text-justify mt-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia a illo, laboriosam porro distinctio
                nostrum ad. Aliquam, veritatis atque est commodi corporis cum magnam rem dolores incidunt? Labore e
                arum aliquid, adipisci eligendi pariatur repellat ad obcaecati deserunt officia architecto, aspernatur
                id accusantium sed alias facilis, a esse vel optio. Accusamus corrupti alias ipsam odio veritatis saepe asperiores,
                aspernatur eos quam mollitia, nemo voluptatem possimus, facilis omnis. Praesentium odit
                perspiciatis repellendus consequatur.</p>
            </div>
            <div className='md:px-10 px-5'>
              <form action="" className='bg-blue-200 md:p-10 p-5 rounded my-10 md:my-0'>
                <div className='flex justify-center items-center my-10'>
                  <label htmlFor="editprofile">
                    <input onChange={(e) => handleFile(e)} type="file" id='editprofile' style={{ display: 'none' }} />
                    {existingProfile == "" ?
                      <img className=' ms-4 mb-3' src={preview ? preview : "https://www.pngmart.com/files/23/Profile-PNG-Photo.png"}
                        style={{ width: "170px", height: "170px", borderRadius: "50%" }} alt="prof img" />
                      : <img className=' ms-4 mb-3' src={preview ? preview : `${SERVERURL}/imguploads/${existingProfile}`}
                        style={{ width: "170px", height: "170px", borderRadius: "50%" }} alt="prof img" />}
                  </label>

                </div>
                <div className='mb-3'>
                  <label htmlFor="">Username :</label>
                  <input value={adminDetails?.username} onChange={(e) => setAdminDetails({ ...adminDetails, username: e.target.value })} type="text" placeholder='username ' className=' mt-2 bg-white rounded w-full p-2' />

                </div>
                <div className='mb-3'>
                  <label htmlFor="">Password :</label>
                  <input value={adminDetails?.password} onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })} type="text" placeholder='password ' className=' mt-2 bg-white rounded w-full p-2' />

                </div>
                <div className='mb-3'>
                  <label htmlFor="">Confirm Password :</label>
                  <input value={adminDetails?.confirmPassword} onChange={(e) => setAdminDetails({ ...adminDetails, confirmPassword: e.target.value })} type="text" placeholder='Confirm password ' className=' mt-2 bg-white rounded w-full p-2' />

                </div >
                <div className='flex justify-between mt-10 '>
                  <button type='button' onClick={handleReset} className='bg-amber-600 text-white rounded p-4 w-1/2 hover:border hover:border-amber-600 hover:text-amber-600 hover:bg-white me-3'>Reset</button>
                  <button type='button' onClick={handleSubmit} className='bg-green-600 text-white rounded p-4 w-1/2 hover:border hover:border-green-600 hover:text-green-600 hover:bg-white'>Update</button>
                </div>

              </form>

            </div>

          </div>

        </div>

      </div>
      <Footer />
    </>
  )
}

export default AdminSettings