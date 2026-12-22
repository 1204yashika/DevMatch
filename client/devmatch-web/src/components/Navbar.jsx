import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { removeUser } from '../utils/userSlice';

const Navbar = () => {
  const user = useSelector(store=> store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async ()=>{
    try{
      await axios.post(BASE_URL+"/logout", {}, {withCredentials: true})
    }
    catch(err){
      console.error(err);
    }
    finally{
      // clear all Redux data even if the server call failed (e.g. token already expired)
      dispatch(removeUser());
      navigate("/login");
    }
  }
  return (
    <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl">DevMatch</Link>
        </div>
        {user && (
        <div className="flex items-center gap-2">
          {/* main links, visible on wider screens; NavLink adds "active" to the current page */}
          <ul className="menu menu-horizontal px-1 gap-1 hidden md:flex">
            <li><NavLink to="/" end className={({ isActive }) => isActive ? "menu-active" : ""}>Feed</NavLink></li>
            <li><NavLink to="/connections" className={({ isActive }) => isActive ? "menu-active" : ""}>Connections</NavLink></li>
            <li><NavLink to="/requests" className={({ isActive }) => isActive ? "menu-active" : ""}>Requests</NavLink></li>
          </ul>

          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src={user.photoUrl} />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li><Link to="/">Feed</Link></li>
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </Link>
              </li>
              <li><Link to="/connections">Connections</Link></li>
              <li><Link to="/requests">Requests</Link></li>
              <li><a onClick={handleLogout}>Logout</a></li>
            </ul>
          </div>
        </div>
        )}
        
      </div>
  )
}

export default Navbar