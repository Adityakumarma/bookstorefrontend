import React, { useContext, useState } from 'react'
import { FaEye, FaHome, FaUserAlt } from 'react-icons/fa'
import { GoEyeClosed } from 'react-icons/go'
import { Link, useNavigate } from 'react-router-dom'
import { googleLoginAPI, loginAPI, registerAPI } from '../../Services/allAPI'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { userAuthContext } from '../../context/AuthContext'



function Auth({ register }) {

  const navigate = useNavigate()

  const [password, setPassword] = useState('false')
  const [UserDetails, SetUserDetails] = useState({
    username: '',
    email: "",
    password: ""
  })
  
  const { setAuthorisedUser } = useContext(userAuthContext)

  // console.log(UserDetails);
  const HandleRegister = async () => {
    const { username, email, password } = UserDetails
    if (!username || !email || !password) {
      Swal.fire({
        title: "Please Fill the Details!",
        icon: "warning"
      });

    } else {
      const result = await registerAPI(UserDetails)
      console.log(result);
      if (result.status == 200) {
        toast.success("Registration Successfull")
        SetUserDetails({
          username: '',
          email: "",
          password: ""
        })
        navigate("/login")


      } else if (result.status == 404) {
        toast.warning(result.response.data)
        SetUserDetails({
          username: '',
          email: "",
          password: ""
        })

      } else {
        toast.error("something went wrong")
      }

    }
  }

  const HandleLogin = async () => {
    const { email, password } = UserDetails
    if (!email || !password) {
      toast.info("Fill the Form Completely")
    } else {
      const result = await loginAPI(UserDetails)
      console.log(result);
      if (result.status == 200) {
        const loggedUser = result.data.existingUser
        sessionStorage.setItem("existingUser", JSON.stringify(loggedUser))
        sessionStorage.setItem("token", result.data.token)
        toast.success("Login Successfull")
        setAuthorisedUser(true)
        if (loggedUser.role == "admin") {
          navigate("/admin-home")
        } else {
          navigate("/")
        }
        SetUserDetails({
          username: "",
          email: "",
          password: ""
        })

      } else if (result.status == 401) {
        toast.warning("Invalid Credentials")
        SetUserDetails({
          username: "",
          email: "",
          password: ""
        })

      } else if (result.status == 404) {
        toast.warning("User Not Found, Please Register")
      } else {
        toast.error("something went wrong")
        SetUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }

  const handleGoogleLogin = async (credentialResponse) => {
    const googleData = jwtDecode(credentialResponse.credential)
    console.log(googleData);
    try {
      const result = await googleLoginAPI({
        password: "googlepassword", email: googleData.email, username: googleData.name, profile: googleData.picture
      })
      console.log(result);
      if (result.status == 200) {
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setAuthorisedUser(true)
        toast.success("Login Successfull!")
        if (result.data.existingUser.role == "admin") {
          navigate("/admin-home")
        } else {
          navigate("/")
        }
      } else {
        toast.error("Something went wrong")
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>

      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url("https://static.vecteezy.com/system/resources/thumbnails/036/596/544/small_2x/ai-generated-library-advertisment-background-with-copy-space-free-photo.jpg")] bg-cover '>

        <div className='p-10'>

          <div className='flex '>
            <h1 className='text-3xl font-semibold text-center text-white ms-35'>  BOOKSTORE</h1>
            <Link to={"/"}><FaHome className='text-2xl mt-2 ms-20  text-white ' /></Link>
          </div>
          <div style={{ width: '400px' }} className='bg-blue-950 text-white p-5 flex flex-col my-5 justify-center items-center'>
            <div style={{ width: "100px", height: "100px", borderRadius: "50%" }} className="border mb-3 flex justify-center items-center">
              <FaUserAlt className='text-center' />
            </div>
            <h1 className='text-2xl text-center'>{register ? "Register" : "Login"}</h1>
            <form action="">
              {register && <div className="my-4">
                <label htmlFor="">Username
                  <input value={UserDetails?.username} onChange={(e) => SetUserDetails({ ...UserDetails, username: e.target.value })} type="text" placeholder='Username' className='bg-white text-black p-2 w-full rounded mt-2 placeholder-gray-700' />
                </label>
              </div>}
              <div className="my-4">
                <label htmlFor="">Email
                  <input value={UserDetails?.email} onChange={(e) => SetUserDetails({ ...UserDetails, email: e.target.value })} type="text" placeholder='Email' className='bg-white p-2 text-black w-full rounded mt-2 placeholder-gray-700' />
                </label>
              </div>
              <div className="my-2 relative">
                <label htmlFor="">Password
                  <input value={UserDetails?.password} onChange={(e) => SetUserDetails({ ...UserDetails, password: e.target.value })} type={password ? 'text' : 'password'} placeholder='Password' className='bg-white text-black p-2 w-full rounded mt-2 placeholder-gray-700' />
                  {password ? <FaEye onClick={() => setPassword(!password)} className="text-gray-500 cursor-pointer mt-2 absolute right-2 top-9" /> :
                    <GoEyeClosed onClick={() => setPassword(!password)} className="text-gray-500 cursor-pointer mt-2 absolute right-2 top-9" />}
                </label>
              </div>
              <div >
                <p className='text-xs text-orange-400'> *Never share your Password with others</p>
              </div>
              <div className="mt-5 mb-3">
                {register ? <button type='button' onClick={() => HandleRegister()} className='bg-green-700 p-2 w-full rounded '>Register</button> :
                  <button type='button' onClick={() => HandleLogin()} className='bg-green-700 p-2 w-full rounded'>Login</button>}
              </div>

              {/* google authentication */}
              {!register &&
                <div className='mt-3'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>}


              <div className='mt-2 '>
                {register ? <p >Are you Already a user? <Link className='text-blue-600' to={'/login'}>Login</Link></p> :
                  <p className='ms-5' >Are you a new user? <Link className='text-blue-600' to={'/register'}>Register</Link></p>}
              </div>
            </form>

          </div>
        </div>

      </div>
    </>
  )
}

export default Auth