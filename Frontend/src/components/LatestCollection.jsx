import React, { useContext, useEffect, useState } from 'react'
import ShopContextProvider, { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem';

const LatestCollection = () => {

  const {products} = useContext(ShopContext);
  const [LatestProducts, setLatestProducts] = useState([]);

  useEffect(()=>{
    if(products.length > 0){
      setLatestProducts(products.slice(0,5))
    }else{
      return;
    }
  },[products])

  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1="LATEST" text2="COLLECTION"/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo soluta nihil incidunt officiis accusantium sit sint sed.            
            </p>
        </div>
        {/* products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
          {
            LatestProducts.map((product , index)=>(
              <ProductItem key={index} id={product._id} name={product.name} image={product.image[0] || ""} price={product.price}/>
            ))
          }
        </div>
    </div>
  )
}

export default LatestCollection