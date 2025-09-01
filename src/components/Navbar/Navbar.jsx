import React, { useContext, useState } from 'react'
import assets from '../../assets/assets.js'
import { Link } from 'react-router';
import { storeContext } from '../Context/StoreContext.jsx';


const Navbar = ({setSignUp, setSearch}) => {
  const [menu, setMenu] = useState("home");
  const [showInput, setShowInput] = useState(false);
  const {getTotalCartAmount} = useContext(storeContext);
  const [isOpen, setIsOpen] = useState(false); 

  return (
    <div className='navbar fixed w-full bg-orange-700/70 z-50 flex items-center justify-between px-6 py-1 sm:py-2'> 
      <Link to='/'><img src={assets.logo} alt="logo-img" className="w-10 sm:w-16 md:w-20 h-auto cursor-pointer hover:scale-105 transition-transform duration-300"/></Link>
      <ul className="navbar-menu hidden sm:flex gap-4 md:gap-6 text-white font-medium ">
        <li><a href='#home' onClick={()=>setMenu("home")} className={`cursor-pointer border-b-2 border-transparent transition-all duration-300 ${menu==="home"? "border-white": ""}`}>Home</a></li>
        <li><a href='#menu' onClick={()=>setMenu("menu")} className={`cursor-pointer border-b-2 border-transparent transition-all duration-300 ${menu==="menu"? "border-white": ""}`}>Menu</a></li>
        <li><a href='#appdownload' onClick={()=>setMenu("mobile-app")} className={`cursor-pointer border-b-2 border-transparent transition-all duration-300 ${menu==="mobile-app"? "border-white": ""}`}>Mobile-app</a></li>
        <li><a href='#footer' onClick={()=>setMenu("contact us")} className={`cursor-pointer border-b-2 border-transparent transition-all duration-300 ${menu==="contact us"? "border-white": ""}`}>Contact us</a></li>
      </ul>

      <div className="navbar-right relative hidden sm:flex items-center gap-3 md:gap-5">
        <img onClick={()=>setShowInput(!showInput)} src={assets.search_icon} alt="search-icon-img" className='w-7 h-7 cursor-pointer font-bold hover:scale-110 transition-transform'/>
        <input className={`border border-white focus:outline-none focus:border-white/80 text-white rounded-full px-2 py-1 absolute right-44 tarnsition-all duration-500 ${showInput?"opacity-100 translate-x-0 w-40":"opacity-0 transition-x-10 w-0"}`} onChange={(e)=>setSearch(e.target.value)} type='text' placeholder='Search here'/> 

        <div className="navbar-basket relative cursor-pointer">
          <Link to='/cart'><img src={assets.basket_icon} alt="basket-icon-img" className='w-7 h-7 hover:scale-105 tarnsition'/></Link>
          <div className={`${getTotalCartAmount()===0?"":"absolute w-1.5 h-1.5 bg-white rounded-full -top-0.5 -right-0.5"}`}></div>
        </div>
        <button onClick={()=>setSignUp(true)} className='px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-orange-700 hover:text-white transition'>Sign In</button>
      </div>

      <button onClick={() => setIsOpen(!isOpen)} className="sm:hidden ml-auto flex flex-col gap-1 cursor-pointer">
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
      </button>


      {isOpen && (
        <div className="absolute top-10 right-0 w-[30%] bg-orange-700/90 flex flex-col px-8 py-5 gap-4 text-white font-medium sm:hidden">

          <div className="flex justify-end gap-3">
            <img onClick={()=>setShowInput(!showInput)} src={assets.search_icon} alt="search" className='w-6 h-6 cursor-pointer'/>
            <input className={`border border-white focus:outline-none focus:border-white/80 text-white rounded-full px-2 py-1 absolute right-24 tarnsition-all duration-500 ${showInput?"opacity-100 translate-x-0 w-20":"opacity-0 transition-x-10 w-0"}`}onChange={(e)=>setSearch(e.target.value)} type='text' placeholder='Search here'/>

            <div className="relative cursor-pointer">
              <Link to='/cart'><img src={assets.basket_icon} alt="basket" className='w-6 h-6'/></Link>
              <div className="dot absolute w-1.5 h-1.5 bg-white rounded-full -top-0.5 -right-0.5"></div>  
            </div>
          </div>

          <ul className='menu-list flex flex-col gap-4 mt-3'>
            <li><a href='#home' onClick={()=>setMenu("home")} className={`${menu==="home"? "underline": ""} list-none cursor-pointer`}>Home</a></li>
            <li><a href='#menu' onClick={()=>setMenu("menu")} className={`${menu==="menu"? "underline": ""} list-none cursor-pointer`}>Menu</a></li>
            <li><a href='#appdownload' onClick={()=>setMenu("mobile-app")} className={`${menu==="mobile-app"? "underline": ""} list-none cursor-pointer`}>Mobile-app</a></li>
            <li><a href='#footer' onClick={()=>setMenu("contact us")} className={`${menu==="contact us"? "underline": ""} list-none cursor-pointer`}>Contact us</a></li>
          </ul>

          <button onClick={()=>setSignUp(true)} className='px-2 py-2 bg-white text-black font-semibold rounded-lg hover:bg-orange-600 hover:text-white transition'>Sign In</button>
        </div>
      )}  

    </div>
  );
};

export default Navbar;
