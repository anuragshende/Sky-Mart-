
import React from 'react'
import Navbar from '../Components/Navbar'
import Products from '../Components/products'

const Shoppage = () => {
  return (
    <div >

      <Navbar />

      {/* Shop Content */}
      <section className="px-6 md:px-16 py-12">

        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">

          <div>
            <h2 className="text-3xl font-bold text-white">
              All Products
            </h2>   
          </div>
        </div>



          <div className='mb-11 border border-white p-4 px-10 rounded-3xl'>
                
                <div>
                         <div className='flex justify-between items-center'>
                            <div className='flex mr-3'>
                                 <input className='w-[50rem] border py-1 rounded-xl text-black outline-none  focus:outline-2 focus:outline-[#C8F400]' type="text" placeholder='Search the Products' />
                            </div>

                            <div className=' flex  gap-7'>
                               
                                 <div>
                                <select name="" id="" className='text-black border py-1 px-3 rounded-xl outline-none  focus:outline-2 focus:outline-[#C8F400]'>
                                   <option  value="">All categories</option>
                                   <option value="">Electronics</option>
                                   <option value="">clothing</option>
                                   <option value="">Furniture</option>
                                   <option value="">Home</option>
                                   <option value="">Sports</option>
                                   <option value="">Accessories</option>
                                </select>
                            </div>
                            <div>
                                  <select name="" id="" className='text-black border py-1 px-2 outline-none rounded-xl'>
                                   <option value="">Feacture</option>
                                   <option value="">Price:Low - High</option>
                                   <option value="">Price:High-Low</option>
                                   <option value="">Top Rated</option>
                                   <option value="">Lowest Rated</option>
                                 
                                </select>
                            </div>


                            </div>

                          
                         </div>
                </div>
                
          </div>

        {/* API Products */}
        <Products />

      </section>

    </div>
  )
}

export default Shoppage
