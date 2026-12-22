import { useSelector } from 'react-redux'
import EditProfile from './EditProfile'

const Profile = () => {
  const user = useSelector(store => store.user);

  // Body fetches the user on page load; wait until it is in the store
  if (!user) {
    return (
      <div className='flex justify-center my-20'>
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  return <EditProfile user={user} />
}

export default Profile
