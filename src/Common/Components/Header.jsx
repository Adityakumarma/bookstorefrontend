import React, { useContext, useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { TiThMenu } from "react-icons/ti";
import SERVERURL from '../../Services/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';
import { userAuthContext } from '../../context/AuthContext';




function Header() {
    const [listStatus, SetListStatus] = useState(false)
    const [DropDownStatus, setDropDownStatus] = useState(false)
    const [token, settoken] = useState("")
    const [username, setUsername] = useState("")
    const [userProfile, setUserProfile] = useState("")
    const { userProfileUpdateStatus } = useContext(userProfileUpdateContext)
    const navigate = useNavigate()
    const { setAuthorisedUser } = useContext(userAuthContext)
    const handleLogout = () => {
        sessionStorage.clear();
        setAuthorisedUser(false)
        navigate("/login");

    };



    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            settoken(sessionStorage.getItem("token"))
        }
        if (sessionStorage.getItem("existingUser")) {
            const name = JSON.parse(sessionStorage.getItem("existingUser"))
            setUsername(name.username)
            const existingProfile = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserProfile(existingProfile.profile)

        }
    }, [userProfileUpdateStatus])
    return (
        <>
            <div className="grid grid-cols-3 p-2">
                {/* logo */}
                <div className='flex items-center'>
                    <Link to={"/"}><img width={"80px"} height={"80px"} src="https://png.pngtree.com/png-vector/20221030/ourmid/pngtree-book-logo-template-vector-illustration-studying-sign-page-vector-png-image_39898376.png" alt="" /></Link>
                    <h1 className='font-bold text-2xl  md:hidden'>BOOKSTORE</h1>
                </div>
                {/* title */}
                <div className=' md:flex justify-center items-center hidden'>
                    <h1 className=' text-3xl font-bold'>BOOKSTORE</h1>
                </div>
                {/* login */}
                <div className='md:flex justify-end items-center hidden'>
                    <FaInstagram className='me-3 text-2xl' />
                    <FaXTwitter className='me-3 text-2xl' />
                    <FaFacebookSquare className='me-3 text-2xl' />

                    {!token ? <Link to={"/login"}><button className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'><FaRegUser />Login</button></Link>

                        :
                        <div className='relative inline-block text-left'>
                            <button onClick={() => setDropDownStatus(!DropDownStatus)} className='w-full flex items-center bg-white px-3 py-2 shadow-xs hover:bg-gray-100'>
                                <img src={userProfile == "" ? "https://static.vecteezy.com/system/resources/previews/036/280/651/original/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg" : userProfile.startsWith("https") ? userProfile : `${SERVERURL}/imguploads/${userProfile}`} width={"38px"} height={"40px"} style={{ borderRadius: "50%" }} alt="" />
                                <p className='ms-3'>{username}</p>
                            </button>
                            {DropDownStatus &&
                                <div className='absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg'>
                                    <Link to={"/profile"} className='block px-4 py-2 text-sm '>Profile</Link>
                                    <button onClick={handleLogout} type='button' className='block px-4 py-2 text-sm  '>Logout</button>
                                </div>}
                        </div>}
                </div>
            </div>
            <nav className='w-full  bg-gray-900 text-white p-5'>
                <div className='flex justify-between items-center md:hidden'>
                    <button onClick={() => SetListStatus(!listStatus)}><TiThMenu className='text-2xl' /></button>
                    <Link to={"/login"}><button className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'><FaRegUser className='me-2' />Login</button></Link>

                </div>
                <ul className={listStatus ? "flex flex-col" : 'md:flex justify-center items-center hidden'}>
                    <li className='md:mx-4 mt-2 md:mt-0'><Link to={"/"} >Home</Link></li>
                    <li className='md:mx-4 mt-2 md:mt-0'><Link to={"/all-books"} >Books</Link></li>
                    <li className='md:mx-4 mt-2 md:mt-0'><Link to={"/careers"}>Careers</Link></li>
                    <li className='md:mx-4 mt-2 md:mt-0'><Link to={"/contact"}>Contact</Link></li>
                </ul>
            </nav>
        </>
    )
}

export default Header