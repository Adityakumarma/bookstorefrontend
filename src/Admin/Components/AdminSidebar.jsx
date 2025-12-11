import React, { useContext, useEffect, useState } from 'react'
import { FaHome } from 'react-icons/fa'
import { FaGraduationCap } from 'react-icons/fa6'
import { IoMdSettings } from 'react-icons/io'
import { PiBooks } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import SERVERURL from '../../Services/serverURL'
import { adminProfileUpdateContext } from '../../context/ContextShare'

function AdminSidebar() {
    const [adminName, setAdminName] = useState("")
    const [existingProfile, setExistingProfile] = useState("")
    const {adminProfileUpdateStatus} = useContext(adminProfileUpdateContext)

    useEffect(() => {
        setAdminName(JSON.parse(sessionStorage.getItem("existingUser")).username)
        setExistingProfile(JSON.parse(sessionStorage.getItem("existingUser")).profile)
    }, [adminProfileUpdateStatus])
    return (
        <>
            <div className='bg-gray-200 w-full md:min-h-screen flex items-center flex-col'>
                <div >
                    <img className='mt-5 ms-4 mb-3' src={existingProfile == "" ? "https://www.pngmart.com/files/23/Profile-PNG-Photo.png" 
                        : `${SERVERURL}/imguploads/${existingProfile}` } style={{ width: "170px", height: "170px", borderRadius: "50%" }} alt="prof img" />
                </div>
                <h1 className='text-2xl mb-10'>{adminName}</h1>
                <div className='mb-10'>
                    <div className='mb-4 flex'>
                        {/* <input type="radio" id='home' readOnly /> */}
                        <Link to={"/admin-home"}><label className='flex ms-3' htmlFor="home"><FaHome className='mt-1 me-1' />Home</label></Link>
                    </div>
                    <div className='mb-4 flex'>
                        {/* <input type="radio" id='books' readOnly /> */}
                        <Link to={"/admin-books"}><label className='flex ms-3' htmlFor="books"><PiBooks className='mt-1 me-1' />Books</label></Link>
                    </div>
                    <div className='mb-4 flex'>
                        {/* <input type="radio" id='careers' readOnly /> */}
                        <Link to={"/admin-careers"}><label className='flex ms-3' htmlFor="careers"><FaGraduationCap className='mt-1 me-1' />Careers</label></Link>
                    </div>
                    <div className='mb-4 flex'>
                        {/* <input type="radio" id='settings' readOnly /> */}
                        <Link to={"/admin-settings"}><label className='flex ms-3' htmlFor="settings"><IoMdSettings className='mt-1 me-1' />Settings</label></Link>
                    </div>

                </div>

            </div>
        </>
    )
}

export default AdminSidebar