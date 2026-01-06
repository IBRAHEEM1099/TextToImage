import React, { useContext } from 'react'
import { assets } from '../assets/assets';
import {delay, motion} from "motion/react"
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {

   const {user,setShowLogin} = useContext(AppContext)

   const navigate = useNavigate()
  const onClickHandler = ()=>{

    if(user){
      navigate('/result')
    }else{
      setShowLogin(true)
    }
  }


  return (
    <motion.div 
    className="flex flex-col justify-center items-center text-center my-20" 
    initial={{opacity:0.2,y:100}} transition={{duration:1}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <motion.div className="text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:1}}>
            <p>Best Text To Image Generator</p>
            <img src={assets.star} alt="" className="w-4" />
        </motion.div>
        <motion.h1 
        className="text-black text-4xl max-w-[300px] sm:text-6xl sm:max-w-[590px] mx-auto mt-10 text-center" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4,duration:2}}>Turn Text To 
            <span className="text-blue-600" > 
              Image</span>, In Seconds</motion.h1>

            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} 
            transition={{delay:0.6,duration:1}} 
            className="text-center mx-auto max-w-xl mt-5">Unleash Your captivity with AI. Turn Your Imagination into visual Art in seconds.
                 Just type - and watch the magic
                 </motion.p>
            
            <motion.button onClick={onClickHandler}
             className="sm:text-lg w-auto btn btn-dark mt-8 px-12 flex items-center gap-2 rounded-full"
              initial={{opacity:0}} animate={{opacity:1}} transition={{default:{duration:0.5},opacity:{delay:0.8,duration:1}}} whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
              generate image 
              <img src={assets.star} alt="" className='h-6'/>
              </motion.button>

            <motion.div className="flex mt-16 flex-wrap justify-center gap-3" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1,duration:1}}>
                {Array(6).fill('').map((items,index)=>(
                    <motion.img whileHover={{scale:1.05,duration:0.1}} className="rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10" src={index % 2 ===0 ? assets.sample1:assets.sample2} alt="" key={index} width={80} />
                ))}
            </motion.div>
            <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2,duration:0.8}} className="mt-4">Generated images from Botimages</motion.p>
    </motion.div>
  )
}

export default Header