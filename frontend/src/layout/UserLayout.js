import React from 'react';
import { Outlet } from 'react-router-dom';
import UserHeader from '../components/user/UserHeader';

const UserLayout = () => {
  return (
    <>
      <UserHeader />
      <Outlet />
    </>
  );
};

export default UserLayout;
