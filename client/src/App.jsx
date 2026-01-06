import React, { useContext } from 'react';
import {ToastContainer} from "react-toastify";
import Home from "./pages/Home.jsx";
import BuyCredit from "./pages/BuyCredit.jsx";
import Result from "./pages/Result.jsx";
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Login from './components/Login.jsx';
import { AppContext } from './context/AppContext.jsx';

const App = () => {
  const {ShowLogin} = useContext(AppContext)
  return (
    <div className="min-h-screen px-4 sm:px-10 md:px-14 lg:px-28 bg-gradient-to-b from-teal-50 to-blue-50" >
<ToastContainer position='bottom-right'/>
<Navbar />
{ShowLogin  &&  <Login />}
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/buy" element={<BuyCredit />}/>
      <Route path="/result" element={<Result />}/>
    </Routes>
    <Footer />
    </div>
  )
}

export default App