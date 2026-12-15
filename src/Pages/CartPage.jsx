import React from 'react'

const Cart = () => {
  return (
    <div className='min-h-screen bg-[#111] text-white p-8'>

      <div className='animate-[slideRight_0.5s_ease-out]'>

        <h1 className='text-3xl font-bold mb-8'>
          Shopping Cart
        </h1>

        <div className='grid grid-cols-3 gap-8'>

          {/* Cart Products */}
          <div className='col-span-2 bg-[#1e1e1e] rounded-xl p-6'>

            <h2 className='text-xl font-semibold mb-5'>
              Your Products
            </h2>

            <p className='text-gray-400'>
              Your cart is empty.
            </p>

          </div>

          {/* Order Summary */}
          <div className='bg-[#1e1e1e] rounded-xl p-6 h-fit'>

            <h2 className='text-xl font-bold mb-6'>
              Order Summary
            </h2>

            <div className='flex justify-between mb-4'>
              <span>Total Items</span>
              <span>0</span>
            </div>

            <div className='flex justify-between mb-4'>
              <span>Subtotal</span>
              <span>₹0</span>
            </div>

            <div className='flex justify-between mb-4'>
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr className='border-gray-700 my-5' />

            <div className='flex justify-between font-bold text-xl'>
              <span>Total</span>
              <span>₹0</span>
            </div>

            <button className='w-full bg-[#B8E001] text-black font-bold p-3 rounded-lg mt-6'>
              Checkout
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Cart