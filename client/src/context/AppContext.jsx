import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";
import {toast} from "react-toastify";
import { useNavigate } from "react-router-dom";


export const AppContext = createContext();
const AppContextProvider = (props) => {

    const [user, setuser] = useState(null);
    const [ShowLogin, setShowLogin] = useState(false)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [credit, setcredit] = useState(false)
    const [loading, setLoading] = useState(true) 

    const navigate = useNavigate()

    const BackendUrl = import.meta.env.VITE_BACKEND_URL;

      useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
    } else {
      delete axios.defaults.headers.common["token"];
    }
  }, [token]);


       const generateImage = async (prompt)=>{
        try {
         const response = await axios.post(BackendUrl + '/api/image/generate-image', {prompt}, {headers:{token}})
         const data = response.data;
         if(data.success){
            LoadCreditData()
            return data.resultImage
         }else{
            toast.error(data.message || "Error generating image")
            LoadCreditData()
            if(data && typeof data.creditBalance !== 'undefined' && data.creditBalance === 0){
                navigate('/buy')
            }
         }
        } catch (error) {
            toast.error(error.message || error.response?.data?.message || "Error generating image")
        }

       }


        const LoadCreditData = async ()=>{
        try {
            const {data} = await axios.get(BackendUrl + '/api/user/credits' ,{headers:{token}})
            if(data.success){
                setcredit(data.credits)  
                setuser(data.user)
            }
        } catch (error) {
            console.log(error)
            
            if (error.response && (error.response.status === 401 || (error.response.data && !error.response.data.success))) {
                LogOut();
            }
            toast.error(error.message || error.response?.data?.message || "Error loading user data")
        }
    }

    const LogOut = ()=>{
        localStorage.removeItem('token');
        setToken(null)
        setuser(null)
        setcredit(false)
    }

    
    useEffect(() => {
        const verifyToken = async () => {
            if (token) {
                try {
                    await LoadCreditData(); 
                } catch (error) {
                    console.error("Token verification failed:", error);
                    
                    if (error.response && (error.response.status === 401 || (error.response.data && !error.response.data.success))) {
                        LogOut();
                    }
                }
            }
            setLoading(false); 
        };

        verifyToken();
    }, [token]); 

    useEffect(() => {
       if(token){
        LoadCreditData()
        
       }
    
      
    }, [token])
    

    const value = {
        user, setuser,
        ShowLogin, setShowLogin,
        BackendUrl,
        token, setToken,
        credit, setcredit,
        loading, 
        LoadCreditData,
        LogOut,
        generateImage
    }



    return (
        <AppContext.Provider value={value}>
            {props.children}

        </AppContext.Provider>
    )
}

export default AppContextProvider