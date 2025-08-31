import React from 'react'
import { menu_list } from '../../assets/assets';

const Menu = ({category, setCategory}) => {
  return (
    <div className='explore-menu flex flex-col gap-6 px-5 py-12' id='menu'>
      <h2 className='font-bold text-gray-800 text-3xl'>Explore Our Menu</h2>
      <p className='max-w-[80%] text-gray-800'>Indulge in a wide range of flavors crafted with care and passion. From starters to desserts, every dish is made to bring you comfort, joy, and unforgettable taste. Explore our menu and find your next favorite bite.</p>
      <div className='menu-list flex items-center gap-6 text-center overflow-x-auto whitespace-nowrap scrollbar-hide'>
        {menu_list.map((item, index)=>{
            return(
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='menu-list-item inline-block sm:block min-w-[100px] flex-shrink-0'>
                    <img className={`w-[150px] h-[150px] object-cover rounded-full cursor-pointer transition-transform duration-200 ${category===item.menu_name?"scale-95 border-2 border-gray-600":"hover:scale-95"}`}src={item.menu_img}alt="menu-img"/>
                    <p className='mt-2 text-[18px] text-gray-800'>{item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr className='border-none h-[1px] bg-gray-300 mt-8'/>
    </div>  
  );
};

export default Menu;
