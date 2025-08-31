import React, { useContext } from 'react'
import { storeContext } from '../../components/Context/StoreContext'
import { useNavigate } from 'react-router';

const Cart = () => {
  const {cartItems, food_list, removeCart, getTotalCartAmount} = useContext(storeContext);
  const navigate = useNavigate();

  return (
    <div className='cart mt-24 px-4 sm:px-6 lg:px-12' id='cart'>
      <div className='cart-items bg-white shadow-md rounded-lg overflow-hidden'>
        <div className='cart-items-title hidden sm:grid grid-cols-6 items-center text-gray-600 font-semibold text-xs sm:text-sm px-3 sm:px-6 py-3 border-b bg-gray-50 sm:text-center'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br/>
        {food_list.map((item, index)=>{
          if(cartItems[item.id]>0){
            return(
              <div className='cart-display relative sm:text-center border-b px-3 sm:px-6 py-4 text-xs sm:text-sm'>
                <div className='cart-item-title grid sm:grid-cols-6 sm:items-center gap-3 sm:gap-0'>
                  <img className='w-14 h-14 sm:w-16 sm:h-16 rounded-md sm:mx-auto' src={item.image} alt="item-img"/>
                  <p className='font-medium'>{item.name}</p>
                  <p className='text-gray-600'>Rs.{item.price}</p>
                  <p className='text-gray-800'>{cartItems[item.id]}</p>
                  <p className='font-semibold text-gray-700'>Rs.{item.price*cartItems[item.id]}</p>
                  <p onClick={()=>removeCart(item.id)} className='absolute top-0 right-3 sm:static sm:top-auto sm:right-auto cursor-pointer text-red-500 hover:text-red-600 font-bold text-lg'>x</p>  
                </div>
              </div>
            )
          }
        })}
      </div>

      <div className='cart-bottom flex flex-col lg:flex-row justify-between gap-8 mt-10'>
        <div className='cart-totals bg-white shadow-md rounded-lg flex-1 p-4 sm:p-6'>
          <h2 className='font-bold text-lg sm:text-xl mb-4'>Cart Totals</h2>
          <div className='space-y-3 text-sm sm:text-base'>
            <div className='cart-total-details flex justify-between text-gray-600'>
              <p>SubTotal</p>
              <p>Rs.{getTotalCartAmount()}</p>
            </div>
            <hr className='mt-1 text-gray-400'/>
            <div className='cart-total-details flex justify-between text-gray-600'>
              <p>Delivery Fee</p>
              <p>Rs.{getTotalCartAmount()===0?0:7}</p>
            </div>
            <hr className='mt-1 text-gray-400'/>
            <div className='cart-total-details flex justify-between font-semibold text-gray-600'>
              <p>Total</p>
              <p>Rs.{getTotalCartAmount()===0?0:getTotalCartAmount()+7}</p>
            </div>
            <hr className='mt-1 text-gray-400'/>
          </div>

          <button onClick={()=>navigate('/order')} className='mt-6 w-full sm:w-48 bg-red-500 text-white py-2 rounded-lg font-medium cursor-pointer hover:bg-red-600 transition'>Proceed To Checkout</button>
        </div>  

        <div className='cart-promocode bg-white shadow-md rouded-lg p-4 sm:p-6 w-full lg:w-[35%]'>
          <div>
            <p className='text-gray-600 text-sm sm:text-md'>If you have a promo code, Enter it here:</p>
            <div className='promocode-input flex flex-col sm:flex-row mt-4 gap-2'>
              <input className='flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm sm:text-base' type='text' placeholder='promo code'/>
              <button className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 tarnsition'>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
