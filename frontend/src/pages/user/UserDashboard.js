import React from 'react'
import UserBusSearch from '../../components/bus/UserBusSearch'
import UserHeader from '../../components/user/UserHeader'

const UserDashboard = () => {
  return (
    <div>
      <UserHeader />
      <UserBusSearch />
    </div>
  )
}

export default UserDashboard