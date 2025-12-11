import React, { useContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { FaEdit } from 'react-icons/fa'
import SERVERURL from '../../Services/serverURL'
import { toast } from 'react-toastify'
import { updateUserProfileAPI } from '../../Services/allAPI'
import { userProfileUpdateContext } from '../../context/ContextShare'

function EditProfile() {

    const [offcanvas, setOffCanvas] = useState(false)
    const [userDetails, setUserDetails] = useState({
        username: "",
        password: "",
        confirmPassword: "",
        bio: "",
        role: "",
        profile: "",

    })

    const [token, setToken] = useState("")
    const [existingProfile, setExistingProfile] = useState("")
    const [preview, setPreview] = useState("")

    const {setUserProfileUpdateStatus} = useContext(userProfileUpdateContext)

    // const handleUpdateProfile = async () => {
    //     const { username, password, confirmPassword, bio, profile } = userDetails;
    //     if ((!username || !password || !confirmPassword || !bio)) {
    //       return  toast.warning("Please Fill All details!")
    //     }
    //     if (password != confirmPassword) {
    //       return  toast.error("Password Doesn't Match")
    //     }

    //     const reqHeader = {
    //         "Authorization": `Bearer ${token}`
    //     }
    //     let reqBody

    //     if (preview) {
    //         reqBody = new FormData()
    //         reqBody.append("username", username)
    //         reqBody.append("password", password)
    //         reqBody.append("bio", bio)
    //         reqBody.append("profile", profile)

    //     } else {
    //         reqBody = {
    //             username,
    //             password,
    //             bio
    //         }
    //     }

    //     try {
    //         const result = await updateUserProfileAPI(reqBody, reqHeader)
    //         if (result.status == 200) {
    //             toast.success("Profile Updated Successfully")
    //             sessionStorage.setItem("existingUser", JSON.stringify(result.data))
    //             setExistingProfile(result.data.profile)
    //             setOffCanvas(false)
    //             window.location.reload()
    //         } else {
    //             toast.error("Failed to update Profile!")
    //         }
    //     } catch (error) {
    //         toast.error("Something Went Wrong!")

    //     }
    // }

    const handleUpdate = async () => {
        const { username, password, confirmPassword, bio, role, profile } = userDetails
        if (!username || !password || !confirmPassword || !bio) {
            toast.info("Please Fill All Details")
        } else {
            if (password != confirmPassword) {
                toast.warning("Password Doesn't Match")
            } else {
                const reqHeader = {
                    "Authorization": `Bearer ${token}`
                }
                const reqBody = new FormData()
                if (preview) {
                    for (let key in userDetails) {
                        reqBody.append(key, userDetails[key])
                    }
                    const result = await updateUserProfileAPI(reqBody, reqHeader)
                    console.log(result);
                    if (result.status == 200) {
                        toast.success("Profile Updated Successfully!")
                        sessionStorage.setItem("existingUser", JSON.stringify(result.data))
                        setUserProfileUpdateStatus(result)
                        setOffCanvas(false)
                    } else {
                        toast.error("Something went wrong!")
                    }

                } else {
                    const result = await updateUserProfileAPI({ username, password, bio, role, profile: existingProfile }, reqHeader)
                    console.log(result);
                    if (result.status == 200) {
                        toast.success("Profile Updated Successfully!")
                        sessionStorage.setItem("existingUser", JSON.stringify(result.data))
                        setUserProfileUpdateStatus(result)
                        setOffCanvas(false)
                    } else {
                        toast.error("Something went wrong!")
                    }


                }
            }
        }
    }

    const reset = () => {
        const user = JSON.parse(sessionStorage.getItem("existingUser"))
        setUserDetails({
            username: user.username,
            password: user.password,
            confirmPassword: user.password,
            bio: user.bio,
            role: user.role
        })
        setExistingProfile(user.profile)
        setPreview("")
    }

    const handleImageUpload = (e) => {
        setUserDetails({ ...userDetails, profile: e.target.files[0] })
        const url = URL.createObjectURL(e.target.files[0])
        setPreview(url)
    }

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            setToken(sessionStorage.getItem("token"))
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserDetails({
                username: user.username,
                password: user.password,
                confirmPassword: user.password,
                bio: user.bio,
                role: user.role
            })
            setExistingProfile(user.profile)
        }
    }, [])

    return (
        <>
            <div className=''>
                <button onClick={() => setOffCanvas(true)} className='flex bg-blue-600 px-4 py-3 font-bold border border-blue-200 rounded hover:bg-white hover:text-blue-600 hover:border-blue-600 text-white'>Edit <FaEdit className='mt-1 ms-2' /></button>
            </div>

            {offcanvas && <div>
                <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
                <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
                    <div className='bg-gray-900 px-3 py-4 flex justify-between text-white text-2xl'>
                        <h1 className='font-bold'>Edit User Profile</h1>
                        <button onClick={() => setOffCanvas(false)}>X</button>
                    </div>
                    <div className='flex justify-center items-center flex-col my-5'>
                        <label htmlFor="profilepic">
                            <input onChange={(e) => handleImageUpload(e)} type="file" style={{ display: "none" }} id='profilepic' />
                            {existingProfile == "" ?
                                <img src={preview ? preview : "https://www.pngmart.com/files/23/Profile-PNG-Photo.png"} alt="" style={{ height: "150px", width: "150px ", borderRadius: "50%" }} />
                                :
                                <img src={preview ? preview : `${SERVERURL}/imguploads/${existingProfile}`} alt="" style={{ height: "150px", width: "150px ", borderRadius: "50%" }} />}

                        </label>
                        <div className='mt-5 mb-3 w-full px-5'>
                            <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='username' className='w-full border border-gray-300  placeholder-gray-500 p-2 rounded' />
                        </div>
                        <div className='mt-3 mb-3 w-full px-5'>
                            <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="text" placeholder='password' className='w-full border border-gray-300  placeholder-gray-500 p-2 rounded' />
                        </div>
                        <div className='mt-3 mb-3 w-full px-5'>
                            <input value={userDetails.confirmPassword} type="text" placeholder='confirm Password' onChange={(e) => setUserDetails({ ...userDetails, confirmPassword: e.target.value })} className='w-full border border-gray-300  placeholder-gray-500 p-2 rounded' />
                        </div>
                        <div className='mt-3 mb-3 w-full px-5'>
                            <textarea value={userDetails.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} type="text" placeholder='Bio' className='w-full border border-gray-300  placeholder-gray-500 p-2 rounded' />
                        </div>
                    </div>
                    <div className='flex justify-end w-full px-5'>
                        <button onClick={reset} className='bg-amber-600 text-white  border py-3 px-4 hover:text-amber-600 hover:border-amber-300 hover:bg-white rounded'>
                            reset
                        </button>
                        <button onClick={handleUpdate} type='button' className='bg-green-600 ms-2 text-white  border py-3 px-4 hover:text-green-600 hover:border-green-300 hover:bg-white rounded'>
                            update
                        </button>

                    </div>
                </div>
            </div>}

        </>
    )
}

export default EditProfile
