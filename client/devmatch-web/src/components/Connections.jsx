import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BASE_URL } from '../utils/constants'
import { addConnections } from '../utils/connectionSlice';

const MAX_SKILLS_SHOWN = 3;

const ConnectionRow = ({ connection }) => {
  const { firstName, lastName, photoUrl, age, gender, about, skills = [] } = connection;
  const extraSkills = skills.length - MAX_SKILLS_SHOWN;

  return (
    <li className="list-row items-center hover:bg-base-200 transition-colors">
      <div className="avatar">
        <div className="w-16 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-300">
          <img src={photoUrl} alt={firstName + " " + lastName} />
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 className="text-lg font-bold">{firstName + " " + lastName}</h2>
          {age && gender && (
            <span className="text-xs uppercase font-semibold opacity-60">{age + " · " + gender}</span>
          )}
        </div>

        {about && <p className="text-sm opacity-80 line-clamp-1 mt-1">{about}</p>}

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.slice(0, MAX_SKILLS_SHOWN).map((skill) => (
              <span key={skill} className="badge badge-sm badge-outline badge-accent">{skill}</span>
            ))}
            {extraSkills > 0 && <span className="badge badge-sm badge-ghost">+{extraSkills}</span>}
          </div>
        )}
      </div>
    </li>
  )
}

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector(store => store.connections);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchConnections = () => {
    axios.get(BASE_URL + "/user/connections", { withCredentials: true })
      .then((res) => {
        dispatch(addConnections(res?.data?.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load your connections. Please try again.");
      });
  }

  useEffect(() => {
    fetchConnections();
  }, []);

  if (error) {
    return (
      <div className='flex justify-center my-20'>
        <div role="alert" className="alert alert-error w-96">
          <span>{error}</span>
          <button className="btn btn-sm" onClick={() => { setError(""); fetchConnections(); }}>Retry</button>
        </div>
      </div>
    )
  }

  // loading skeleton
  if (!connections) {
    return (
      <div className='max-w-3xl mx-auto px-6 my-10'>
        <div className="skeleton h-8 w-48 mb-8"></div>
        <div className='flex flex-col gap-3'>
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-24 w-full"></div>)}
        </div>
      </div>
    )
  }

  if (connections.length === 0) {
    return (
      <div className='flex justify-center my-20'>
        <div className="card w-96 bg-base-300 shadow-sm">
          <div className="card-body items-center text-center">
            <div className="text-5xl">🤝</div>
            <h2 className="text-2xl font-bold mt-2">No connections yet</h2>
            <p className="opacity-70">When someone accepts your request, or you accept theirs, they'll show up here.</p>
            <Link to="/" className="btn btn-primary mt-4">Explore the feed</Link>
          </div>
        </div>
      </div>
    )
  }

  const query = search.trim().toLowerCase();
  const filtered = connections.filter((c) => {
    if (!query) return true;
    const name = ((c.firstName || "") + " " + (c.lastName || "")).toLowerCase();
    const skills = (c.skills || []).join(" ").toLowerCase();
    return name.includes(query) || skills.includes(query);
  });

  return (
    <div className='max-w-3xl mx-auto px-6 my-10'>
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8'>
        <h1 className='text-3xl font-bold flex items-center gap-3'>
          Connections
          <span className="badge badge-primary">{connections.length}</span>
        </h1>

        <label className="input w-full sm:w-72">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" placeholder="Search by name or skill" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className='text-center opacity-70 my-20'>No connections match "{search}".</p>
      ) : (
        <ul className="list bg-base-300 rounded-box shadow-md">
          {filtered.map((connection) => (
            <ConnectionRow key={connection._id} connection={connection} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default Connections
