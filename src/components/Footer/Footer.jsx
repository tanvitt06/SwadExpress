import React from 'react'
import assets from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer bg-orange-600 mt-10' id='footer'>
        <div className='footer-content grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 px-6 sm:px-8 py-10 sm:py-12 gap-8 sm:gap-10 text-white'>
            <div className='footer-content-left flex flex-col gap-4 items-center sm:items-start text-center sm:text-left'>
                <img className='w-20 h-auto mx-auto sm:mx-0' src={assets.logo} alt="logo-img"/>
                <p className='max-w-[80%] mx-auto sm:mx-0'>Swad Express - Serving fresh, delicious, and hygienic food with the authentic taste you love.</p>
                <div className='footer-social-icons flex gap-2 justify-center sm:justify-start'>
                    <img className='cursor-pointer' src={assets.facebook_icon} alt="icon-img"/>
                    <img className='cursor-pointer w-16' src={assets.twitter_icon} alt="icon-img"/>
                    <img className='cursor-pointer' src={assets.linkedin_icon} alt="icon-img"/>
                </div>
            </div>
            <div className='footer-content-center text-center sm:text-left'>
                <h2 className='font-semibold text-xl sm:text-2xl mb-3'>COMPANY</h2>
                <ul className='space-y-2'> 
                    <li className='cursor-pointer hover:underline'>Home</li>
                    <li className='cursor-pointer hover:underline'>About us</li>
                    <li className='cursor-pointer hover:underline'>Delivery</li>
                    <li className='cursor-pointer hover:underline'>Privacy Policy</li>
                </ul>
            </div>
            <div className='footer-content-right text-center sm:text-left'>
                <h2 className='font-semibold text-xl sm:text-2xl mb-3'>GET IN TOUCH</h2>
                <ul className='space-y-2'>
                    <li className='cursor-pointer hover:underline'>+1-263-734-9462</li>
                    <li className='cursor-pointer hover:underline'>contact@swadexpress.com</li>
                </ul>
            </div>
        </div>
        <hr className='my-2 mx-6 sm:mx-10 border-white/50'/>
        <p className='text-center text-sm text-white pb-6 sm:pb-10'>Copyright 2025 © SwadExpress.com - All Rights Reserved</p>  
    </div>
  );
};

export default Footer;
