import React, { useContext, useState } from 'react'
import { storeContext } from '../Context/StoreContext'
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category, search}) => {
  const {food_list} = useContext(storeContext);

  const filteredFood = food_list.filter((item)=>{
    const mathchesCategory = category==="All" || category===item.category;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return mathchesCategory && matchesSearch;
  });

  return (
    <div className='food-display px-4 sm:px-6 md:px-8'>
      <h2 className='text-gray-800 font-bold text-2xl sm:3xl'>Top dishes near you</h2>

      <div className='food-display-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 justify-center'>
        {filteredFood.length>0?(
          filteredFood.map((item, index)=>(
            <FoodItem key={index} id={item.id} name={item.name} image={item.image} price={item.price} description={item.description}/>
          ))
        ):(
          <p className='text-red-500 font-semibold col-span-full'>Not Available, please order something else</p>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
