import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';

const Login = () => {
  const [emailId, setEmailId] = useState("radha@rani.com");
  const [password, setPassword] = useState("radha@1234");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async ()=>{
    try{
        setError("");
        const res = await axios.post(BASE_URL+"/login",{
            emailId: emailId,
            password: password,
        },
        {withCredentials: true}
    )
        console.log(res.data.user);
        dispatch(addUser(res.data.user));
        return navigate("/")
    }
    catch(err){
        console.log(err.response.data);
        setError(err?.response?.data || "Something went wrong!");
    }
    
  }
  return (
    <div className='flex justify-center my-20'>
        <div className="card w-96 bg-base-300 shadow-sm ">
            <div className="card-body">
                <div className='flex justify-center'>
                    <h2 className="text-2xl font-bold">Login</h2>
                </div>
                

                <div>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email Id</legend>
                        <input type="text" className="input" placeholder="Type here" onChange={(e)=>setEmailId(e.target.value)} value={emailId} />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">password</legend>
                        <input type="text" className="input" placeholder="Type here" onChange={(e)=>setPassword(e.target.value)} value={password}/>
                    </fieldset>
                </div>

                {error &&  <p className='text-red-500 mt-5'>{error}</p>}

                <div className="mt-6">
                <button className="btn btn-primary btn-block" onClick={handleLogin}>Login</button>
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default Login