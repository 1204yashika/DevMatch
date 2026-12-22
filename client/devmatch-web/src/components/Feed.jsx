import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { addFeed } from '../utils/FeedSlice';
import { useEffect } from 'react';
import UserCard from './UserCard';

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector(store=>store.feed);
  const getFeed = async ()=>{
    try{
      if(feed) return;
      const res = await axios.get(BASE_URL+"/feed",{withCredentials: true});
      dispatch(addFeed(res.data.data));
    }
    catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{
    getFeed();
  },[]);
  return (
    feed && 
    <div className='flex justify-center my-10'>
      <UserCard user={feed[0]}/>
    </div>
  )
}

export default Feed