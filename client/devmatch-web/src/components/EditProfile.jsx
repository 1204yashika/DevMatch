import axios from 'axios';
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { BASE_URL } from '../utils/constants';
import UserCard from './UserCard';

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl || "");
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [skills, setSkills] = useState((user.skills || []).join(", "));
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [saving, setSaving] = useState(false);
  const dispatch = useDispatch();

  const skillsList = skills.split(",").map(s => s.trim()).filter(Boolean);

  const handleSave = async () => {
    try {
      setError("");
      setSaving(true);

      const data = { firstName, lastName, photoUrl, about, skills: skillsList };
      if (age !== "") data.age = Number(age);
      if (gender) data.gender = gender;

      const res = await axios.patch(BASE_URL + "/profile/edit", data, { withCredentials: true });
      dispatch(addUser(res.data));

      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    catch (err) {
      setError(err?.response?.data || "Something went wrong!");
    }
    finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className='flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-10 my-10'>
        <div className="card w-96 bg-base-300 shadow-sm">
          <div className="card-body">
            <div className='flex justify-center'>
              <h2 className="text-2xl font-bold">Edit Profile</h2>
            </div>

            <div>
              <div className='flex gap-2'>
                <fieldset className="fieldset flex-1">
                  <legend className="fieldset-legend">First Name</legend>
                  <input type="text" className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </fieldset>

                <fieldset className="fieldset flex-1">
                  <legend className="fieldset-legend">Last Name</legend>
                  <input type="text" className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </fieldset>
              </div>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Photo URL</legend>
                <input type="text" className="input w-full" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />
              </fieldset>

              <div className='flex gap-2'>
                <fieldset className="fieldset flex-1">
                  <legend className="fieldset-legend">Age</legend>
                  <input type="number" min="18" className="input" value={age} onChange={(e) => setAge(e.target.value)} />
                </fieldset>

                <fieldset className="fieldset flex-1">
                  <legend className="fieldset-legend">Gender</legend>
                  <select className="select" value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="" disabled>Pick one</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="others">Others</option>
                  </select>
                </fieldset>
              </div>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">About</legend>
                <textarea className="textarea w-full" rows={3} value={about} onChange={(e) => setAbout(e.target.value)}></textarea>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Skills</legend>
                <input type="text" className="input w-full" placeholder="react, node, mongodb" value={skills} onChange={(e) => setSkills(e.target.value)} />
                <p className="label">Separate skills with commas</p>
              </fieldset>
            </div>

            {error && <p className='text-red-500 mt-5'>{error}</p>}

            <div className="mt-6">
              <button className="btn btn-primary btn-block" onClick={handleSave} disabled={saving}>
                {saving ? <span className="loading loading-spinner"></span> : "Save Profile"}
              </button>
            </div>
          </div>
        </div>

        {/* live preview of how other developers see you in their feed */}
        <UserCard
          user={{ firstName, lastName, photoUrl, age, gender, about, skills: skillsList }}
          isPreview
        />
      </div>

      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  )
}

export default EditProfile
