import React from 'react'

const UserStatus = ({isLoggedIn , isAdmin}) => {
  return (isLoggedIn && isAdmin ? 
    <h1>Admin Dashboard</h1>
    :<h1>User Dashboard</h1>
  
  )
}

export default UserStatus
