import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import {motion} from "motion/react"
import { useNavigate } from 'react-router-dom'
import {toast} from 'react-toastify'

const BuyCredit = () => {


  const {user , BackendUrl, LoadCreditData, token, setShowLogin} = useContext(AppContext)

  const navigate = useNavigate()

  const initPay = async (order)=>{
const options = {
  key:import.meta.env.VITE_RAZORPAY_KEY_ID,
  amount:order.amount,
  currency:order.currency,
  name:'Credits payment',
  description: 'Credits payment',
  order_id:order.id,
  receipt:order.receipt,
  handler:async (response)=>{
    try {
      const {data} = await axios.post(BackendUrl + '/api/user/verify-razor',response,{headers:{token}})
      if(data.success){
        LoadCreditData();
        navigate('/');
        toast.success("Credits added")
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
}
const rzp = new window.Razorpay(options);
rzp.open()
  }

  const paymentRazorpay = async (planId)=>{
    try {
      if(!user){
        setShowLogin(true)
      }

      const {data} = await axios.post(BackendUrl + '/api/user/pay-razor',{planId},{headers :{token}})
      if(data.success){
        initPay(data.order)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }



  return (
    <motion.div className="min-h-[80vh] text-center pt-14 mb-10"
      initial={{opacity:0.2,y:100}} transition={{duration:1}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
      <button className="text-black btn btn-ghost border-blue-900 px-10 py-2 rounded-full mb-6">Our Plan</button>
      <h1 className="text-center text-3xl font-medium mb-6 sm:mb-10 text-black">Choose your plan</h1>



      <div className="flex flex-wrap justify-center gap-6 text-left">
        {plans.map((items,index)=>(
          <div className="bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500" key={index}>
            <img src={assets.Navig} alt="" width={40}/>
            <p className="mt-3 mb-1 font-semibold">{items.id}</p>
            <p className="text-sm">{items.desc}</p>
            <p className="mt-6"><span className="text-3xl font-medium"><span className='text-5xl text-black'>${items.price}</span> / {items.credits} credits</span></p>

            <button onClick={()=>paymentRazorpay(items.id)} className="btn btn-dark w-full mt-8 text-sm rounded-md py-2.5 min-w-52 text-white">{user ? 'Purchase' : 'Get Started'}</button>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default BuyCredit