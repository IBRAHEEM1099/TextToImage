import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from 'motion/react'
import axios from "axios";
import {toast} from "react-toastify"


const Login = () => {

    const [state, setstate] = useState('token');
    const { setShowLogin, BackendUrl, setToken, setuser } = useContext(AppContext);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const onSubmithandler = async (e) => {
        e.preventDefault();
        try {
            if (state === 'Login') {
                const { data } = await axios.post(BackendUrl + "/api/user/login", { email, password })

                if (data.success) {
                    setToken(data.token);
                    setuser(data.user);
                    localStorage.setItem('token', data.token);
                    setShowLogin(false);
                } else {
                    toast.error("getting an error")
                }
            } else {
                const { data } = await axios.post(BackendUrl + "/api/user/register", { name, email, password })

                if (data.success) {
                    setToken(data.token)
                    setuser(data.user)
                    localStorage.setItem('token', data.token)
                    setShowLogin(false)
                } else {
                    toast.error("Getting an error")
                }
            }
        } catch (error) {
            toast.error("Getting an error")
        }
    }

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = 'unset';
        }
    }, [])


    return (
        <motion.div
            className="fixed top-0 left-0 right-0 bottom-0 backdrop-blur-sm bg-black/30 flex justify-center items-center z-10"
            initial={{ opacity: 0.2, y: 50 }} transition={{ duration: 0.3 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <motion.form onSubmit={onSubmithandler}
                className="relative bg-white p-10 rounded-xl text-slate-500"
                initial={{ opacity: 0.2, y: 50 }} transition={{ duration: 0.3 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h1 className="text-center text-2xl text-neutral-700 font-medium">{state}</h1>
                <p className="text-sm">Welcome back! Please sign in to continue</p>

                {state !== 'Login' &&
                    <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
                        <img src={assets.name_icon} alt="" width={20}/>
                        <input onChange={(e) => setName(e.target.value)} value={name} type="text" className="outline-none text-sm bg-transparent" placeholder="Full name" required />
                    </div>
                }


                <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-4">
                    <img src={assets.email_icon} width={20} alt="" />
                    <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" className="outline-none text-sm bg-transparent" placeholder="Email ID" required />
                </div>


                <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-4">
                    <img src={assets.lock_icon} alt="" width={20}/>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" className="outline-none text-sm bg-transparent" placeholder="Password" required />
                </div>
                <p className="text-sm text-blue-600 my-4 cursor-pointer">forgot password?</p>

                <button className="btn btn-primary w-full text-white py-2 rounded-full">{state === 'Login' ? 'Login' : 'Create account'}</button>
                {state === 'Login' ?
                    <p className="mt-5 text-center">Don't have an account? <span className="text-blue-600 cursor-pointer" onClick={() => setstate('Sign Up')}> Sign up</span></p>
                    :
                    <p className="mt-5 text-center">Already have an account? <span className="text-blue-600 cursor-pointer" onClick={() => setstate('Login')}>Login</span></p>
                }
                <img onClick={() => setShowLogin(false)} src={assets.cross_icon} width={20} alt="" className="absolute top-5 right-5 cursor-pointer" />

            </motion.form>
        </motion.div>
    )
}

export default Login