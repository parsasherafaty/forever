import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const {productId} = useParams();
  const {products , currency , addToCart} = useContext(ShopContext);
  const [ProductData, setProductData] = useState(false);
  const [Image, setImage] = useState("");
  const [Size, setSize] = useState("")

  const fetchProductData = async ()=>{
    products.map((item)=>{
      if(item._id === productId){
        setProductData(item);
        setImage(item.image[0])
        return null;
      }
    })
  } 

  useEffect(()=>{
    fetchProductData(); 
  },[productId,products])

  return ProductData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 '>
      {/* Product data */}
      <div className='flex gap-12 flex-col sm:flex-row sm:gap-12'>
        {/* product images */}
        <div className='flex flex-1 flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              ProductData.image.map((pImg , index)=>(
                <img onClick={()=>setImage(pImg)} src={pImg} key={index} className='w-[20%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={Image} className='w-full h-auto' alt="" />
          </div>
        </div>
        {/* product information */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{ProductData.name}</h1>

          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} className='w-3.5' alt="" />
            <img src={assets.star_icon} className='w-3.5' alt="" />
            <img src={assets.star_icon} className='w-3.5' alt="" />
            <img src={assets.star_icon} className='w-3.5' alt="" />
            <img src={assets.star_icon} className='w-3.5' alt="" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium '>{currency}{ProductData.price}</p>

          <p className='mt-5 text-gray-500 md:w-4/5'>{ProductData.description}</p>

          <div className='flex flex-col gap-4 my-8'>
            <p>Select size</p>
            <div className='flex gap-2'>
              {
                ProductData.sizes.map((size , index)=>(
                  <button onClick={()=>setSize(size)} key={index} className={`border border-gray-600 py-2 px-4 bg-gray-100 ${size === Size ? "border-orange-500" : ""}`}>{size}</button>
                ))
              }
            </div>
          </div>

          <button onClick={()=>addToCart(ProductData._id , Size)} className='bg-black text-white px-8 py-3 text-sm hover:opacity-90 cursor-pointer active:bg-gray-700'>Add to cart</button>
          <hr className='mt-8 sm:4/5'/>
          <div className='text-sm text-gray-500 flex flex-col gap-1'>
            <p>100% Orginal product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>

        </div>
      </div>
      {/* Description & Review */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='px-5 py-[0.98px] text-sm'>Description</b>
          <p>Review (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta est possimus atque ullam quos beatae. Sit, repudiandae voluptates amet quam voluptate voluptatum? Nesciunt praesentium quisquam amet, alias neque harum? Aperiam, iste dolore earum eum, hic, at animi consequuntur voluptatem similique saepe accusamus nulla distinctio.</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam iste expedita ipsam non delectus vero voluptatum, minima inventore culpa numquam, at adipisci eveniet.</p>
        </div>
      </div>

      {/* related products */}
      <RelatedProducts Category={ProductData.category} SubCategory={ProductData.subCategory}/>
    </div>
  ) : (
    <div className='opacity-0'>

    </div>
  )

}

export default Product