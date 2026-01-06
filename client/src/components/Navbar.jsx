import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { assets } from "../assets/assets.js"

const Navbar = () => {

    const {user,setShowLogin , LogOut , credit} = useContext(AppContext)
    
    const navigate = useNavigate()
    return (

        <div className="flex items-center justify-between py-4">
            <Link to={"/"}> <img src={assets.Navig} alt="" className="w-20 h-16 sm:w-30 lg:w-40 " /></Link>

            {user ?
                <div className="flex items-center gap-2 sm:gap-3">
                    <button onClick={()=>navigate('/buy')} className="flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700 text-black"><img src={assets.credit_score} alt="" className="w-5" />
                        <p className=" text-sm font-medium text-gray-600">Credits-left : {credit}</p>
                    </button>
                    <p className="pl-4 max-sm:hidden font-medium text-gray-600">Hi! {user.name}</p>
                    <div className="relative group">
                        <img src={assets.profile_icon} alt="" className="w-10 drop-shadow" />
                        <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                            <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                                <li className="py-1 px-2 cursor-pointer pr-10" onClick={LogOut}>Logout</li>
                            </ul>
                        </div>
                    </div>
                </div>
                :
                <div className="flex items-center gap-2 sm:gap-5">
                    <p onClick={() => navigate('/buy')} className="cursor-pointer btn btn-ghost px-6 py-2 sm:px-10 text-black rounded-full">Pricing</p>
                    <button onClick={()=>setShowLogin(true)} className="btn btn-primary px-7 py-2 sm:px-10 rounded-full text-sm">Login</button>
                </div>
            }
        </div>
    )
}

export default Navbar