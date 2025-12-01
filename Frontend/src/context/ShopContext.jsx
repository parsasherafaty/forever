import { createContext, useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios"
import { backendUrl } from "../App";

export const ShopContext = createContext();

const ShopContextProvider = (props)=>{
    const currency = "$";
    const delivery_fee = 10;
    // const backendUrl = "http://localhost:4000";
    const [products, setProducts] = useState([]);
    const [Search, setSearch] = useState("");
    const [ShowSearch, setShowSearch] = useState(false);
    const [Cart, setCart] = useState({});
    const [token, setToken] = useState("");
    const navigate = useNavigate();

    const getProductsData = async()=>{
        try {
            const response = await axios.get(backendUrl + "/api/products/products-list");
            let data = response.data.products;
            if(response.data.success && Array.isArray(response.data.products)){
                setProducts(response.data.products);
            }else{
                toast.error(response.data.message);
            }
            // fetch(backendUrl + "/api/products/products-list").then(response => response.json()).then(data => {
            //     if (!Array.isArray(data.products)) {
            //         console.log("is not array")
            //         // setProducts(data); // ✅ If data is directly an array
            //     }else if (data.products && Array.isArray(data.products)) {
            //         console.log(data.products)
            //         setProducts(products => [...products , data.products]); // ✅ If array is inside an object
            //     }else {
            //         console.error("Unexpected API response:", data);
            //     }
            //     console.log(products);
            // }).catch(error => console.error("Error fetching data:", error));
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const addToCart =  async (itemId , size)=>{
        let cartData = structuredClone(Cart);

        if(!size){
            toast.error("Select product size");
        }

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] +=1
            }else{
                cartData[itemId][size] = 1
            }
        }else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCart(cartData);

        if(token && localStorage.getItem("token")){
            try {
                await axios.post(backendUrl + "/api/cart/add" , {itemId , size} , {headers : {token}});
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    } 

    const getCartCount = ()=>{
        let totalCount = 0;
        for(const items in Cart){   // items is id
            for(const item in Cart[items]){  // item is size
                try {
                    if(Cart[items][item] > 0){
                        totalCount += Cart[items][item];
                    }
                } catch (error) {
                    console.log(error);
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId , size , quantity)=>{
        let cartData = structuredClone(Cart);
        cartData[itemId][size] = quantity;
        setCart(cartData);

        if(token && localStorage.getItem("token")){
            try {
                await axios.post(backendUrl + "/api/cart/update" , {itemId , size , quantity} , {headers : {token}});
            } catch (error) {
                console.log(error)
            }
        }
    }

    const getCartAmount = ()=>{
        let totalAmount = 0;
        for(const items in Cart){
            let itemInfo = products.find((product)=> product._id === items)
            for(const item in Cart[items]){
                try {
                    if(Cart[items][item] > 0){
                        totalAmount += itemInfo.price * Cart[items][item];
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        }
        return totalAmount;
    }

    const getUserCart = async (token) =>{
        try {
            const response = await axios.post(backendUrl + "/api/cart/get" , {} , {headers : {token}});
            if(response.data.success){
                setCart(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const value = {
        products,
        currency,
        delivery_fee,
        Search,
        setSearch,
        ShowSearch,
        setShowSearch,
        addToCart,
        Cart,
        setCart,
        getCartCount,
        updateQuantity,
        getCartAmount,
        navigate,
        backendUrl,
        setProducts,
        getProductsData,
        token,
        setToken
    }

    useEffect(()=>{
        getProductsData();
    },[])

    useEffect(()=>{
        if(!token && localStorage.getItem("token")){
            setToken(localStorage.getItem("token"));
            getUserCart(localStorage.getItem("token"))
        }
    },[])

    return(
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;