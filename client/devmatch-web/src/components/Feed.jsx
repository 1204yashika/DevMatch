import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { addFeed } from '../utils/FeedSlice';
import UserCard from './UserCard';

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector(store => store.feed);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const getFeed = () => {
    return axios.get(BASE_URL + "/feed", { withCredentials: true })
      .then((res) => {
        dispatch(addFeed(res?.data?.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load your feed. Please try again.");
      });
  }

  // the server never returns people you already sent/received a request from,
  // so fetching again gives the next batch of new developers
  const refreshFeed = () => {
    setRefreshing(true);
    getFeed().finally(() => setRefreshing(false));
  }

  useEffect(() => {
    if (!feed) getFeed();
  }, []);

  if (error) {
    return (
      <div className='flex justify-center my-20'>
        <div role="alert" className="alert alert-error w-96">
          <span>{error}</span>
          <button className="btn btn-sm" onClick={() => { setError(""); refreshFeed(); }}>Retry</button>
        </div>
      </div>
    )
  }

  // loading skeleton shaped like a user card
  if (!feed) {
    return (
      <div className='flex justify-center my-10'>
        <div className="flex w-96 flex-col gap-4">
          <div className="skeleton h-96 w-full"></div>
          <div className="skeleton h-6 w-40"></div>
          <div className="skeleton h-4 w-24"></div>
          <div className="skeleton h-4 w-full"></div>
        </div>
      </div>
    )
  }

  if (feed.length === 0) {
    return (
      <div className='flex justify-center my-20'>
        <div className="card w-96 bg-base-300 shadow-sm">
          <div className="card-body items-center text-center">
            <div className="text-5xl">🎉</div>
            <h2 className="text-2xl font-bold mt-2">You're all caught up!</h2>
            <p className="opacity-70">
              There are no new developers to show right now. Check back later, or see who you've already matched with.
            </p>
            <div className="flex gap-2 mt-4">
              <button className="btn btn-primary" onClick={refreshFeed} disabled={refreshing}>
                {refreshing ? <span className="loading loading-spinner loading-sm"></span> : "Refresh"}
              </button>
              <Link to="/connections" className="btn btn-outline">My connections</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='flex flex-col items-center my-10 gap-3'>
      <UserCard key={feed[0]._id} user={feed[0]} />
      <p className="text-sm opacity-60">
        {feed.length === 1 ? "Last profile in this batch" : feed.length - 1 + " more developers waiting"}
      </p>
    </div>
  )
}

export default Feed
