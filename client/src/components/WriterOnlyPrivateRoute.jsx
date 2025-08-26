import React from 'react'
import { useSelector } from 'react-redux'
import { Outlet, Navigate } from 'react-router-dom';
export default function WriterOnlyPrivateRoute() {
    const {currentUser} = useSelector((state) => state.user);
  return (
    (currentUser && (currentUser.isWriter || currentUser.isAdmin))?<Outlet/>:<Navigate to='sign-in'/>
  )
}
