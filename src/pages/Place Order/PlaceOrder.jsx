import React, { useContext } from 'react'
import { storeContext } from '../../components/Context/StoreContext';

const PlaceOrder = () => {
  const {getTotalCartAmount} = useContext(storeContext)

  return (
    <form className='place-order flex flex-col lg:flex-row gap-8 px-6 sm:px-10 py-20 sm:py-30 bg-gray-50 min-h-screen'>
      <div className='place-order-left flex-1 bg-white rounded-xl shadow-md p-6 sm:p-8'>
        <p className='text-xl sm:text-2xl font-bold text-gray-800 mb-6'>Delivery Information</p>
        <div className='multi-inputs grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='First Name'/>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='Last Name'/>
        </div>
        <input className='w-full mb-4 border border-gray-300 rounded-lg px-3 py-2 text-sm' type='email' placeholder='Email address'/>
        <input className='w-full mb-4 border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='Street'/>
        <div className='multi-inputs grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='City'/>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='State'/>
        </div>
        <div className='multi-inputs grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='Pin Code'/>
          <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-sm' type='text' placeholder='Country'/>
        </div>
        <input className='border border-gray-300 rounded-lg px-3 py-2 text-sm' type='number' placeholder='Phone no'/>
      </div>

      <div className='place-order-right w-full lg:w-[35%]'>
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

          <button className='mt-6 w-full sm:w-48 bg-red-500 text-white py-2 rounded-lg font-medium cursor-pointer hover:bg-red-600 transition'>Proceed To Payment</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
