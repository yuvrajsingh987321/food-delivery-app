import React, { useState } from 'react'
import './Home_.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplayy from '../../components/FoodDisplayy/FoodDisplayy'
import AppDownload from '../../components/AppDownload/AppDownload'


const Home_ = () => {
    const [category , setCategory] = useState("All"); 

  return (
    <div>
      <Header/>
      <ExploreMenu category={category}  setCategory={setCategory}/>
      <FoodDisplayy category ={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home_
