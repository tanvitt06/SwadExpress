import React, { useContext } from 'react'
import { storeContext } from '../Context/StoreContext'
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category}) => {
  const {food_list} = useContext(storeContext);

  return (
    <div className='food-display px-4 sm:px-6 md:px-8'>
      <h2 className='text-gray-800 font-bold text-2xl sm:3xl'>Top dishes near you</h2>
      <div className='food-display-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 justify-center'>
        {food_list.map((item, index)=>{
          if(category==="All" || category===item.category){
            return <FoodItem key={index} id={item.id} name={item.name} image={item.image} price={item.price} description={item.description}/>
          }
        })} 
      </div>
    </div>
  );
};

export default FoodDisplay;
