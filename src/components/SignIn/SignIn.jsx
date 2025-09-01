import React, { useEffect, useState } from 'react'
import assets from '../../assets/assets';

const SignIn = ({setSignUp}) => {
    const [currState, setCurrState] = useState("Login");

  return (
    <div className='signUp-popup fixed inset-0 grid place-items-center z-50 w-[100%] h-[100%] px-4 sm:px-6 bg-black/60'>    
        <form className='signUp-form flex flex-col w-full max-w-[280px] sm:max-w-[400px] md:max-w-[480px] bg-white gap-4 px-6 py-8 mr-[120px] sm:mr-0 rounded-xl text-center text-[16px] sm:text-[18px] shadow-lg'>
            <div className='signUp-title relative mb-1 text-center'>
                <h2 className='font-bold text-xl sm:text-2xl text-gray-800'>{currState}</h2>
                <img className='w-3 h-4 sm:w-5 sm:h-5 absolute top-0 right-0 cursor-pointer hover:scale-110 transition' onClick={()=>setSignUp(false)} src={assets.cross_icon} alt="cross-icon-img"/>
            </div>

            <div className='signUp-intro flex flex-col gap-3 sm:gap-4'>
                {currState==="Login"?<></>:<input type='text' placeholder='Enter Your Name' required className='border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-red-500 placeholder:text-sm'/>}
                <input type='email' placeholder='Enter Email' required className='border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-red-500 placeholder:text-sm'/>
                <input type='password' placeholder='Enter Password' required className='border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-red-500 placeholder:text-sm'/>
            </div>

            <button className='px-4 py-2 bg-red-500 text-white font-semibold rounded-md hover:bg-red-600 transition-shadow shadow-md hover:shadow-lg'>{currState==="Sign Up"?"Create Account":"Login"}</button>

            <div className='login-popup-condition flex items-start gap-1.5 text-xs sm:text-sm text-gray-600'>
                <input type='checkbox' required className='mt-1.5'/>
                <p>By continuing, i agree to the <span className='text-blue-600 underline cursor:pointer'>terms of use</span> & <span className='text-blue-600 underline cursor:pointer'>privacy policy</span></p>
            </div>

            {currState==="Login"
                ?<p className='text-xs sm:text-sm text-gray-700'>Create a new account? <span className="text-blue-600 cursor-pointer ml-1" onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
                :<p className='text-xs sm:text-sm text-gray-700'>Already have an account? <span className="text-blue-600 cursor-pointer ml-1" onClick={()=>setCurrState("Login")}>Login here</span></p>
            }
        </form>
    </div>
  );
};

export default SignIn;
