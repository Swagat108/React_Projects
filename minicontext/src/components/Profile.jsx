import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {

  const {user} = useContext(UserContext)
  if(!user) return <h1>User not logged in</h1>;
  return (
    <h1>Profile Name : {user.username}</h1>
  )
}

export default Profile