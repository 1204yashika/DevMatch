const UserCard = ({ user, isPreview = false, className = "" }) => {
  const { firstName, lastName, photoUrl, age, gender, about, skills = [] } = user;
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
            <button className="btn btn-primary">Ignore</button>
            <button className="btn btn-secondary">Interested</button>
            </div>
        </div>
    </div>
  )
}

export default UserCard
