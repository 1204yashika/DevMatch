import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/FeedSlice";

const UserCard = ({ user, isPreview = false, className = "" }) => {
  const { _id, firstName, lastName, photoUrl, age, gender, about, skills = [] } = user;
  const dispatch = useDispatch();
  const handleSendRequest = async (status, userId)=>{
    try{
        await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,{},{withCredentials: true});
        dispatch(removeFeed(userId));
    }
    catch(err){
        console.error(err);
    }
  }
  return (
    <div className={`card bg-base-300 w-96 shadow-lg ${className}`}>
        <figure className="relative">
            <img
            className="h-96 w-full object-cover"
            src={photoUrl}
            alt={firstName + " " + lastName} />
            {isPreview && <span className="badge badge-neutral absolute top-3 left-3">Preview</span>}
        </figure>
        <div className="card-body">
            <h2 className="card-title">{firstName + " " + lastName}</h2>
            {age && gender && <p className="flex-none">{age + ", " + gender}</p>}
            <p className="flex-none">{about}</p>

            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill) => (
                  <span key={skill} className="badge badge-outline badge-accent">{skill}</span>
                ))}
              </div>
            )}

            <div className="card-actions justify-between mt-auto pt-6">
            <button className="btn btn-primary" disabled={isPreview} onClick={()=>handleSendRequest("ignored", _id)}>Ignore</button>
            <button className="btn btn-secondary" disabled={isPreview} onClick={()=>handleSendRequest("interested", _id)}>Interested</button>
            </div>
        </div>
    </div>
  )
}

export default UserCard
