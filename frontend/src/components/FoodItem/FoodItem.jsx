import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { storeContext } from '../../contextapi/storeContext';

const FoodItem = ({id , name,image ,price ,description,category}) => {
    const {cartItems ,addToCart , removeFromCart} = useContext(storeContext);

  return (
    <div className='food-item'>
      <div className='food-item-img-container'>
        <img className='food-item-img' src={image} alt="" />
        {!cartItems[id]
          ?<img className='add' onClick={()=> addToCart(id)} src={assets.add_icon_white}></img>
          : <div className="food-item-counter">
            <img onClick={()=> removeFromCart(id)} src={assets.remove_icon_red}></img>
            <p>{cartItems[id]}</p>
            <img onClick={()=>addToCart(id)} src={assets.add_icon_green}></img>
          </div>

        }
      </div>
      <div className="food-item-info">
            <div className="food-item-name-ratings">
                <p className="food-item-name">{name}</p>
                <img src={assets.rating_starts} alt="" className="food-item-ratings" />
            </div>
            <div className="food-item-des">{description}</div>
            <div className="food-item-price">Rs.{price}</div>
      </div>
    </div>
  )
}

export default FoodItem
