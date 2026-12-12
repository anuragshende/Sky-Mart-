import React from 'react'
import { NavLink } from 'react-router-dom'
import { LogOut, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='flex justify-between p-3'>
         <div>
                 <h1>Sky <span>Mart</span></h1>
         </div>

         <div className='flex gap-5'>
              <NavLink   className={({ isActive }) =>
          isActive ? "text-[#E2FF66] font-bold" : "text-white"
        }
          end
        to={"/main"}>Home</NavLink>
               <NavLink 
                 className={({ isActive }) =>
          isActive ? "text-[#E2FF66] font-bold" : "text-white"
        }
               to={"/main/shop"}>Shop</NavLink>


              <NavLink  className={({ isActive }) =>
          isActive ? "text-[#E2FF66] font-bold" : "text-white"
        } to={"/main/about"}>About</NavLink>
         </div>


         <div className='flex gap-6'>
                   <div>
                      <h3>Anurag Shende</h3>
                   </div>

                   <div className='cursor-pointer'>
                    <ShoppingCart />
                   </div>

                   <div className='cursor-pointer'>
                    <LogOut></LogOut>
                   </div>
         </div>
    </div>
  )
}

export default Navbar