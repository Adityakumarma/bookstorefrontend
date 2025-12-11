import React from 'react'
import { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'
import { userAuthContext } from '../../context/AuthContext'

function AdminHeader() {
    const navigate = useNavigate()
    const {setAuthorisedUser} = useContext(userAuthContext)
    const handleLogout = () => {
        sessionStorage.clear();
        setAuthorisedUser(false)
        navigate("/login");
    };
    return (
        <>
            <nav className="px-5 py-3 flex items-center">
                {/* logo */}
                <div className='flex items-center'>
                    <Link to={"/"}><img width={"80px"} height={"80px"} src="https://png.pngtree.com/png-vector/20221030/ourmid/pngtree-book-logo-template-vector-illustration-studying-sign-page-vector-png-image_39898376.png" alt="" /></Link>
                    <h1 className='font-bold flex text-2xl ms-5'>BOOKSTORE</h1>
                </div>
                {/* logout */}
                <div className='ms-auto'>
                    <button onClick={handleLogout} type='button' className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'><FaPowerOff className='me-3' />Logout </button>




                </div>
            </nav>
        </>
    )
}

export default AdminHeader