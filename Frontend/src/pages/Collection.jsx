import React, { useContext , useEffect, useState } from 'react'
import {ShopContext} from "../context/ShopContext"
import { assets} from '../assets/frontend_assets/assets';
import Title from "../components/Title";
import ProductItem from "../components/ProductItem"

const Collection = () => {

  const {products , Search , ShowSearch} = useContext(ShopContext);
  const [ShowFilter, setShowFilter] = useState(false);
  const [FilterProducts, setFilterProducts] = useState([]);
  const [Category, setCategory] = useState([]);
  const [SubCategory, setSubCategory] = useState([]);
  const [SortType, setSortType] = useState("relavent")

  const toggleCategory = (e)=>{
    if(Category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item !== e.target.value));
    }else{
      setCategory(prev=>[...prev , e.target.value]);
    }
  }

  const toggleSubCategory = (e)=>{
    if(SubCategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    }else{
      setSubCategory(prev=>[...prev , e.target.value]);
    }
  }

  const applyFilter = ()=>{
    let productsCopy = products.slice();
    if(Search && ShowSearch){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(Search.toLowerCase()))
    }
    if(Category.length > 0){
      productsCopy = productsCopy.filter(item => Category.includes(item.category));
    }
    if(SubCategory.length > 0){
      productsCopy = productsCopy.filter(item => SubCategory.includes(item.subCategory));
    }
    setFilterProducts(productsCopy);
  }

  const sortProduct = ()=>{
    let fpCopy = FilterProducts.slice();

    switch (SortType) {
      case "low-high":
        setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)));
        break;
      case "high-low":
        setFilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }

  }

  useEffect(()=>{
    applyFilter();
  },[Category , SubCategory , Search , ShowSearch , products]);

  useEffect(()=>{
    sortProduct();
  },[SortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 pt-10 border-t'>

      <div>
        {/* filter options */}
      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!ShowFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS</p>
        <img className={`h-3 w-3 sm:hidden ${ShowFilter ? "rotate-90" : ""}`} src={assets.dropdown_icon} alt="" />
      {/* Category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 sm:block ${ShowFilter ? "" : "hidden"}`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Men"} onChange={toggleCategory}/> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Women"} onChange={toggleCategory}/> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Kids"} onChange={toggleCategory}/> Kids
            </p>
          </div>
        </div>
      </div>

      {/* SubCategory filter */}
      <div className={`border border-gray-300 pl-5 py-3 my-5 sm:block ${ShowFilter ? "" : "hidden"}`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Topwear"} onChange={toggleSubCategory}/> Topwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Bottomwear"} onChange={toggleSubCategory}/> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3 ' type="checkbox" value={"Winterwear"} onChange={toggleSubCategory}/> Winterwear
            </p>
          </div>
      </div>
      </div>

      {/* Right side */}
      <div className='flex-1 sm:px-10'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={"All"} text2={"COLLECTIONS"}/>
          {/* Product */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to Hight</option>
            <option value="high-low">Sort by: Hight to low</option>
          </select>
        </div>
        {/* products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            FilterProducts.map((product , index)=>(
              <>
                <ProductItem key={index} name={product.name} id={product._id} price={product.price} image={product.image[0]}/>
              </>
            ))
          }
        </div>
      </div>

    </div>
  )
}

export default Collection