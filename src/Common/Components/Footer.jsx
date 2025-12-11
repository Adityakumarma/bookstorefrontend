import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";





function Footer() {
    return (
        <>
            <div className=' md:grid grid-cols-3 md:gap-9 bg-gray-900 text-white p-10'>
                <div>
                    <h3 className=' font-bold'>About Us</h3>
                    <p className=' text-justify mt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat 
                        perspiciatis omnis accusantium! Suscipit labore, magni dicta qui quisquam ea
                         ipsum accusantium natus veniam ullam, harum adipisci nobis. Dignissimos, ab natus.</p>
                </div>
                <div>
                    <h3 className=' font-bold'>NEWSLETTER</h3>
                    <p className=' my-5'>Stay Updated without latest Trends</p>
                    <div className=' flex'>
                        <input type="text" placeholder='Email id' className=' p-2 bg-white placeholder-gray-500' />
                        <button className='bg-yellow-400 p-3 ms-1'><FaArrowRight /></button>
                    </div>
                </div>
                <div>
                    <h3 className=' font-bold'>Follow Us</h3>
                    <p className='my-2'>Let Us Be Social</p>
                    <div className=' flex '> 
                        <FaInstagram className='text-2xl me-2 ' />
                        <FaXTwitter className='text-2xl me-2 ' />
                        <FaFacebookSquare className='text-2xl me-2 ' />
                        <FaLinkedin className='text-2xl me-2 ' />






                    </div>
                </div>
            </div>
            <div className=' bg-gray-900 p-3 text-center text-white'>
                <p>Copyright © 2025 All rights reserved | This website is Developed By Adityakumar</p>
            </div>
        </>
    )
}

export default Footer