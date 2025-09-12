# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
//
import { createContext, useEffect, useState } from "react";
import {food_list} from '../assets/assets'
export const storeContext = createContext(null);
    
 const StoreContextProvider =(props)=>{
    const [cartItems,setCartItems] = useState({});

    const addToCart = (itemId) =>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev , [itemId] :1}))
        }else{
            setCartItems((prev)=> ({...prev , [itemId]:prev[itemId]+1}))
        }
    }

    const removeFromCart=(itemId)=>{
        setCartItems((prev)=>({...prev , [itemId]:prev[itemId]-1}))
    }
    useEffect(()=>{
        console.log(cartItems);
    },[cartItems])

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart
    }

    const contextlist = {
        food_list
    };
    return (
        <storeContext.Provider value={contextlist} >
            {props.children}
        </storeContext.Provider>
    )
}

export default StoreContextProvider
//
import { createContext, useEffect, useState } from "react";
import {food_list} from '../assets/assets'
export const storeContext = createContext(null);
    
 const StoreContextProvider =(props)=>{
    const [cartItems,setCartItems] = useState({});

    const addToCart = (itemId) =>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev , [itemId] :1}))
        }
        else{
            setCartItems((prev)=> ({...prev , [itemId]:prev[itemId]+1}))
        }
    }

    const removeFromCart=(itemId)=>{
        setCartItems((prev)=>({...prev , [itemId]:prev[itemId]-1}))
    }
    useEffect(()=>{
        console.log(cartItems);
    },[cartItems])

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart
        
    }

    const contextlist = {
        food_list
    };
    return (
        <storeContext.Provider value={contextlist} >
            {props.children}
        </storeContext.Provider>
    )
}

export default StoreContextProvider
