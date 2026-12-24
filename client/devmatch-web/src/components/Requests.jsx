import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { addRequests, removeRequest } from '../utils/requestSlice';

const MAX_SKILLS_SHOWN = 3;

const RequestRow = ({ request, onReview, busy }) => {
  const { firstName, lastName, photoUrl, age, gender, about, skills = [] } = request.fromUserId;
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

      <div className="flex gap-2">
        <button className="btn btn-sm btn-outline btn-error" disabled={busy} onClick={() => onReview("rejected", request._id)}>
          Reject
        </button>
        <button className="btn btn-sm btn-success" disabled={busy} onClick={() => onReview("accepted", request._id)}>
          {busy ? <span className="loading loading-spinner loading-xs"></span> : "Accept"}
        </button>
      </div>
    </li>
  )
}

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector(store => store.requests);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState("");

  const fetchRequests = () => {
    axios.get(BASE_URL + "/user/requests/received", { withCredentials: true })
      .then((res) => {
        dispatch(addRequests(res?.data?.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load your requests. Please try again.");
      });
  }

  const reviewRequest = async (status, requestId) => {
    try {
      setBusyId(requestId);
      await axios.post(BASE_URL + "/request/review/" + status + "/" + requestId, {}, { withCredentials: true });
      dispatch(removeRequest(requestId));
      setToast(status === "accepted" ? "Request accepted. You are now connected!" : "Request rejected.");
      setTimeout(() => setToast(""), 3000);
    }
    catch (err) {
      console.error(err);
      setToast("");
      setError(err?.response?.data || "Something went wrong!");
    }
    finally {
      setBusyId(null);
    }
  }

  useEffect(() => {
    fetchRequests();
  }, []);

  if (error) {
    return (
      <div className='flex justify-center my-20'>
        <div role="alert" className="alert alert-error w-96">
          <span>{error}</span>
          <button className="btn btn-sm" onClick={() => { setError(""); fetchRequests(); }}>Retry</button>
        </div>
      </div>
    )
  }

  // loading skeleton
  if (!requests) {
    return (
      <div className='max-w-3xl mx-auto px-6 my-10'>
        <div className="skeleton h-8 w-48 mb-8"></div>
        <div className='flex flex-col gap-3'>
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-24 w-full"></div>)}
        </div>
      </div>
    )
  }

  return (
    <>
      {requests.length === 0 ? (
        <div className='flex justify-center my-20'>
          <div className="card w-96 bg-base-300 shadow-sm">
            <div className="card-body items-center text-center">
              <div className="text-5xl">📭</div>
              <h2 className="text-2xl font-bold mt-2">No pending requests</h2>
              <p className="opacity-70">When another developer is interested in you, their request will show up here.</p>
              <Link to="/" className="btn btn-primary mt-4">Explore the feed</Link>
            </div>
          </div>
        </div>
      ) : (
        <div className='max-w-3xl mx-auto px-6 my-10'>
          <h1 className='text-3xl font-bold flex items-center gap-3 mb-8'>
            Requests
            <span className="badge badge-primary">{requests.length}</span>
          </h1>

          <ul className="list bg-base-300 rounded-box shadow-md">
            {requests.map((request) => (
              <RequestRow
                key={request._id}
                request={request}
                busy={busyId === request._id}
                onReview={reviewRequest}
              />
            ))}
          </ul>
        </div>
      )}

      {toast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>{toast}</span>
          </div>
        </div>
      )}
    </>
  )
}

export default Requests
