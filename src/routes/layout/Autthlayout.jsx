import React from 'react'
import { Outlet } from 'react-router-dom'

const Autthlayout = () => {
  return (
    <div className='bg-black h min-h-screen text-white'>
        <Outlet></Outlet>
    </div>
  )
}

export default Autthlayout