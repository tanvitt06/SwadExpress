import React, { useContext, useState } from 'react'
import assets from '../../assets/assets'
import { storeContext } from '../Context/StoreContext';

const FoodItem = ({id, name, image, price, description}) => {
    const {cartItems, addCart, removeCart} = useContext(storeContext);

    
  return (
    <div className='food-item-list bg-white shadow-md overflow-hidden transition-transform duration-300 w-[90%] max-w-sm mx-auto sm:w-full'style={{ animation: 'fadeIn 3s ease-in-out forwards'}}>
        <div className='food-item-img relative w-full h-[22rem]  overflow-hidden'>
            <img className='w-full h-full object-scale-down md:object-cover mt-5' src={image} alt="food-img"/>
            {!cartItems[id]?(
                <img className='absolute bottom-2 right-2 w-8 h-8 sm:w-9 sm:h-9 cursor-pointer' src={assets.add_icon_white} onClick={()=>addCart(id)} alt="add-btn"/>
            ):(<div className='food-item-counter absolute bottom-2 right-2 flex items-center gap-2 bg-white rounded-full px-2 py-1 shadow'>
                    <img className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer'src={assets.remove_icon_red} onClick={()=>removeCart(id)} alt="remove-btn"/>
                    <p className='text-xs sm:text-sm font-semibold'>{cartItems[id]}</p>
                    <img className='w-5 h-6 sm:w-6 sm:h-6 cursor-pointer'src={assets.add_icon_green} onClick={()=>addCart(id)} alt="add-btn"/>
                </div>
            )}
        </div>

        <div className='food-item-info p-3 sm:p-4'>
            <div className='food-item-info-list flex items-center justify-between mb-2'>
                <p className='font-semibold text-base sm:text-lg text-gray-800'>{name}</p>
                <img className='h-4 sm:h-5' src={assets.rating_stars} alt="rating-img"/>
            </div>
            <p className='text-gray-600 text-sm sm:text-base mb-2 line-clamp-2'>{description}</p>
            <p className='font-semibold text-sm sm:text-base'>Rs.{price}</p>
        </div>
    </div>
  );
};

export default FoodItem;    
