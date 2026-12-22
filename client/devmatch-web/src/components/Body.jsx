import React from 'react'
import Navbar from './Navbar'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useEffect } from 'react'

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(store=>store.user);
  const fetchUser = async ()=>{
    try{
      const res = await axios.get(BASE_URL+"/profile/view",
        {
        withCredentials: true
      })
      dispatch(addUser(res.data))
    }
    catch(err){
      const onAuthPage = ["/login", "/signup"].includes(location.pathname);
      if(err.status == 401 && !onAuthPage){
        navigate("/login");
      }
      console.log("ERROR: "+err.message);
    }
  }
  
  useEffect(()=>{
    if(!user){
      fetchUser();
    } 
  },[])
  return (
    <div className="pb-24">
      <Navbar/>
      <Outlet />
      <Footer/>
    </div>
  )
}

export default Body