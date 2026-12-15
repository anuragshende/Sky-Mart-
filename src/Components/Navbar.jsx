
import React, { useContext, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LogOut,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2
} from 'lucide-react'

import { Mystore } from '../Context/Authstore'

const Navbar = () => {


  let {cartOpen,setCartOpen} = useContext(Mystore)

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeProduct,
    totalPrice,
    totalItems
  } = useContext(Mystore)

  return (
    <>

      {/* NAVBAR */}
      <div className='flex justify-between items-center p-3'>

        {/* Logo */}
        <div>
          <h1>Sky <span>Mart</span></h1>
        </div>

        {/* Navigation Links */}
        <div className='flex gap-5'>

          <NavLink
            className={({ isActive }) =>
              isActive ? "text-[#E2FF66] font-bold" : "text-white"
            }
            end
            to="/main"
          >
            Home
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              isActive ? "text-[#E2FF66] font-bold" : "text-white"
            }
            to="/main/shop"
          >
            Shop
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              isActive ? "text-[#E2FF66] font-bold" : "text-white"
            }
            to="/main/about"
          >
            About
          </NavLink>

        </div>

        {/* User and Icons */}
        <div className='flex gap-6 items-center'>

          <h3>Anurag Shende</h3>

          {/* Shopping Cart Icon */}
          <div
            className='relative cursor-pointer'
            onClick={() => setCartOpen(true)}
          >

            <ShoppingCart />

            <span className='absolute -top-3 -right-3 bg-[#B8E001] text-black rounded-full text-xs px-2 py-1'>
              {totalItems}
            </span>

          </div>

          <div className='cursor-pointer'>
            <LogOut />
          </div>

        </div>

      </div>


      {/* RIGHT SIDE CART DRAWER */}
      {cartOpen && (

        <div className='fixed inset-0 z-50'>

          {/* Background Overlay */}
          <div
            className='absolute inset-0 bg-black/60'
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <div className='absolute right-0 top-0 h-full w-full sm:w-[450px] bg-[#151515] text-white p-6 shadow-2xl overflow-y-auto animate-slideIn'>

            {/* Header */}
            <div className='flex justify-between items-center mb-8'>

              <h2 className='text-2xl font-bold'>
                Shopping Cart ({totalItems})
              </h2>

              <X
                className='cursor-pointer'
                onClick={() => setCartOpen(false)}
              />

            </div>

            {/* Products */}
            {cart.length === 0 ? (

              <p className='text-gray-400 text-center mt-20'>
                Your Cart is Empty
              </p>

            ) : (

              cart.map((item) => (

                <div
                  key={item.id}
                  className='flex gap-4 border-b border-gray-700 py-5'
                >

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className='w-20 h-20 object-contain bg-white rounded-lg'
                  />

                  <div className='flex-1'>

                    <h3 className='font-semibold'>
                      {item.title}
                    </h3>

                    <p className='text-[#B8E001]'>
                      ₹{item.price}
                    </p>

                    {/* Quantity */}
                    <div className='flex items-center gap-3 mt-3'>

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className='bg-gray-700 p-1 rounded'
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className='bg-gray-700 p-1 rounded'
                      >
                        <Plus size={15} />
                      </button>

                      <button
                        onClick={() => removeProduct(item.id)}
                        className='text-red-500 ml-auto'
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>

                </div>

              ))

            )}

            {/* Order Summary */}
            <div className='mt-8 border-t border-gray-700 pt-5'>

              <div className='flex justify-between text-xl font-bold'>
                <span>Grand Total</span>

                <span>
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                disabled={cart.length === 0}
                className='w-full bg-[#B8E001] text-black font-bold p-3 rounded-lg mt-6 disabled:opacity-40'
              >
                Checkout
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  )
}

export default Navbar
