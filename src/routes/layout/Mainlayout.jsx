import React from 'react'
import { Outlet } from 'react-router-dom'

const Mainlayout = () => {
  return (
    <div className='bg-black min-h-screen text-white p-3'>
          <Outlet></Outlet>
      </div>
  )
}

export default Mainlayout