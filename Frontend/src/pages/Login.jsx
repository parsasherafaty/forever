import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { backendUrl } from '../App';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [CurrentState, setCurrentState] = useState("Login");
  const {token , setToken , navigate} = useContext(ShopContext);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("")

  const SubmitHandler = async (e)=>{
    e.preventDefault();
    try {
      if(CurrentState === "Sign up"){
        const response = await axios.post(backendUrl + "/api/user/register" , {name , email , password});
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem("token" , response.data.token);
        }else{
          toast.error(response.data.message)
        }
      }else{
        const response = await axios.post(backendUrl + "/api/user/login" , {email , password});
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem("token" , response.data.token)
        }else{
          toast.error(response.data.message)
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(localStorage.getItem("token")){
      navigate("/");
    }
  },[token])

  return (
    <form onSubmit={SubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='text-3xl prata-regular'>{CurrentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
      </div>
      {
        CurrentState === "Sign up" ? (
          <input onChange={(e)=>setName(e.target.value)} value={name} className='w-full px-3 py-2 border border-gray-800' placeholder='Name' type="text" name="" required />
        ) : (
          null
        )
      }
      <input onChange={(e)=>setEmail(e.target.value)} value={email} className='w-full px-3 py-2 border border-gray-800' placeholder='Email' type="email" name="" required />
      <input onChange={(e)=>setPassword(e.target.value)} value={password} className='w-full px-3 py-2 border border-gray-800' placeholder='Password' type="password" name="" required />

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot you password?</p>
        {
          CurrentState === "Login" ? (
            <p className='cursor-pointer' onClick={()=>setCurrentState("Sign up")}>Create account</p>
          ) : (
            <p className='cursor-pointer' onClick={()=>setCurrentState("Login")}>Login here</p>
          )
        }
      </div>
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{CurrentState === "Login" ? "Sign in" : "Sign up"}</button>
    </form>
  )
}

export default Login