import axios from 'axios';
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addUser } from '../utils/userSlice';
import { BASE_URL } from '../utils/constants';

const getErrorMessage = (err) => {
  const data = err?.response?.data;
  if (typeof data === "string") return data;
  return data?.message || "Something went wrong!";
}

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);

      await axios.post(BASE_URL + "/signup", { firstName, lastName, emailId, password }, { withCredentials: true });

      // log the new user straight in, then send them to fill in their profile
      const res = await axios.post(BASE_URL + "/login", { emailId, password }, { withCredentials: true });
      dispatch(addUser(res.data.user));
      navigate("/profile");
    }
    catch (err) {
      setError(getErrorMessage(err));
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <div className='flex justify-center my-20'>
      <div className="card w-96 bg-base-300 shadow-sm">
        <form className="card-body" onSubmit={handleSignup}>
          <div className='flex flex-col items-center'>
            <h2 className="text-2xl font-bold">Create account</h2>
            <p className="text-sm opacity-70 mt-1">Join DevMatch and meet other developers</p>
          </div>

          <div>
            <div className='flex gap-2'>
              <fieldset className="fieldset flex-1">
                <legend className="fieldset-legend">First Name</legend>
                <input type="text" className="input" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </fieldset>

              <fieldset className="fieldset flex-1">
                <legend className="fieldset-legend">Last Name</legend>
                <input type="text" className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </fieldset>
            </div>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email Id</legend>
              <input type="email" className="input w-full" required placeholder="you@example.com" value={emailId} onChange={(e) => setEmailId(e.target.value)} />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <div className="join w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input join-item w-full"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="btn join-item" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <p className="label whitespace-normal">At least 8 characters, with an uppercase letter, a lowercase letter, a number and a symbol.</p>
            </fieldset>
          </div>

          {error && <p className='text-red-500 mt-5'>{error}</p>}

          <div className="mt-6">
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? <span className="loading loading-spinner"></span> : "Sign up"}
            </button>
          </div>

          <p className="text-sm text-center mt-4">
            Already have an account? <Link to="/login" className="link link-primary">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup
