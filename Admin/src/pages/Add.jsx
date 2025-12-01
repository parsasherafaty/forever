import React, { useEffect, useState } from 'react'
import { assets } from '../assets/admin_assets/assets'
import axios from "axios"
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Add = ({token}) => {
  
  const [Image1, setImage1] = useState(false);
  const [Image2, setImage2] = useState(false);
  const [Image3, setImage3] = useState(false);
  const [Image4, setImage4] = useState(false);
  const [Name, setName] = useState("");
  const [Description, setDescription] = useState("");
  const [Price, setPrice] = useState("");
  const [Category, setCategory] = useState("Men");
  const [Subcategory, setSubcategory] = useState("Topwear");
  const [BestSeller, setBestSeller] = useState(false);
  const [Sizes, setSizes] = useState([]);

  const onSubmitHandler = async (e)=>{
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name",Name);
      data.append("description" , Description);
      data.append("price" , Price);
      data.append("category" , Category);
      data.append("subCategory" , Subcategory);
      data.append("bestSeller" , BestSeller);
      data.append("sizes" , JSON.stringify(Sizes));

      Image1 && data.append("image1" , Image1);
      Image2 && data.append("image2" , Image2);
      Image3 && data.append("image3" , Image3);
      Image4 && data.append("image4" , Image4);

      const response = await axios.post(backendUrl + "/api/products/add" , data , {headers : {token}});
      if(response.data.success){
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setCategory("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
      }else{
        toast.error(response.data.message)
      }
      console.log(response)
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='w-full flex flex-col items-start gap-3'>
      <div>
        <p className='mb-2'>Upload Image</p>
        <div className='flex gap-2'>
          <label htmlFor='image1'>
            <img className='w-20' src={!Image1 ? assets.upload_area : URL.createObjectURL(Image1)} alt="" />
            <input onChange={(e)=> setImage1(e.target.files[0])} type="file" id='image1' hidden/>
          </label>
          <label htmlFor='image2'>
            <img className='w-20' src={!Image2 ? assets.upload_area : URL.createObjectURL(Image2)} alt="" />
            <input onChange={(e)=> setImage2(e.target.files[0])} type="file" id='image2' hidden/>
          </label>
          <label htmlFor='image3'>
            <img className='w-20' src={!Image3 ? assets.upload_area : URL.createObjectURL(Image3)} alt="" />
            <input onChange={(e)=> setImage3(e.target.files[0])} type="file" id='image3' hidden/>
          </label>
          <label htmlFor='image4'>
            <img className='w-20' src={!Image4 ? assets.upload_area : URL.createObjectURL(Image4)} alt="" />
            <input onChange={(e)=> setImage4(e.target.files[0])} type="file" id='image4' hidden/>
          </label>
        </div>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product name</p>
        <input onChange={(e)=>setName(e.target.value)} value={Name} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Type here' required/>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product description</p>
        <textarea onChange={(e)=>setDescription(e.target.value)} value={Description} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='write content here' required/>
      </div>

      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Product category</p>
          <select onChange={(e)=>setCategory(e.target.value)} className='w-full px-3 py-2' name="" id="">
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Subcategory</p>
          <select onChange={(e)=>setSubcategory(e.target.value)} className='w-full px-3 py-2' name="" id="">
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Product price</p>
          <input onChange={(e)=>setPrice(e.target.value)} value={Price} className='w-full px-3 py-2 sm:w-[120px]' type="Number" placeholder='25'/>
        </div>
      </div>

      <div>
        <p className='mb-2'>Product sizes</p>
        <div className='flex gap-3'>
          <div onClick={()=>setSizes(prev => prev.includes("S") ? prev.filter((item)=> item !== "S") : [...prev , "S"])}>
            <p className={`px-3 py-1 cursor-pointer ${Sizes.includes("S") ? "bg-pink-100" : "bg-slate-200"}`}>S</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("M") ? prev.filter((item)=> item !== "M") : [...prev , "M"])}>
            <p className={`px-3 py-1 cursor-pointer ${Sizes.includes("M") ? "bg-pink-100" : "bg-slate-200"}`}>M</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("L") ? prev.filter((item)=> item !== "L") : [...prev , "L"])}>
            <p className={`px-3 py-1 cursor-pointer ${Sizes.includes("L") ? "bg-pink-100" : "bg-slate-200"}`}>L</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("XL") ? prev.filter((item)=> item !== "XL") : [...prev , "XL"])}>
            <p className={`px-3 py-1 cursor-pointer ${Sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200"}`}>XL</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("XXL") ? prev.filter((item)=> item !== "XXL") : [...prev , "XXL"])}>
            <p className={`px-3 py-1 cursor-pointer ${Sizes.includes("XXL") ? "bg-pink-100" : "bg-slate-200"}`}>XXL</p>
          </div>
        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input onChange={()=> setBestSeller(!BestSeller)} checked={BestSeller} type="checkbox" name="" id="bestseller"/>
        <label className='' htmlFor="bestseller">Add to bestseller</label>
      </div>

      <button type='submit' className='w-28 py-3 mt-4 bg-black text-white cursor-pointer hover:opacity-90'>Add</button>
    </form>
  )
}

export default Add