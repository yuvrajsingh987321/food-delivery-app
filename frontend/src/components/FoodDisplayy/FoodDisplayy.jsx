import React, { useContext } from 'react'
import './FoodDisplayy.css'
import { storeContext } from '../../contextapi/storeContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplayy = ({category}) => {
    const {food_list} = useContext(storeContext);
  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {
          food_list.map((item , index)=>{
            {console.log(category ,item.category);}
            if(category === "All" || category === item.category){
              return <FoodItem key={index}  id = {item._id} name={item.name} image={item.image} price={item.price} description={item.description} category = {item.category} />
            }
          })}
      </div>
    </div>
  )
}

export default FoodDisplayy
