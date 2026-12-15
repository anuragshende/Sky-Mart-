
import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Products from '../Components/products'
import { Mystore } from '../Context/Authstore'

const Shoppage = () => {

          let { search, setsearch,category, setCategory,sortBy,setSortBy,addToCart} = useContext(Mystore)
            
          const showReset = category !== "all" || sortBy !== "featured";

          const resetFilters = () => {
  setCategory("all");
  setSortBy("featured");
  setsearch("");
};
 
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



          <div className='mb-11 border border-black p-4 px-10 rounded-3xl'>
                
                <div>
                         <div className='flex justify-between items-center'>
                            <div className='flex mr-3'>
                                 <input
                                     value={search}
                                         onChange={(e) => setsearch(e.target.value)}
                                 className='w-[50rem] border py-1 rounded-xl text-black outline-none  focus:outline-2 focus:outline-[#C8F400]' type="text" placeholder='Search the Products' />
                            </div>

                            <div className=' flex  gap-7'>
                               
                                 <div>
                                <select 
                                
                                  name="category"
                                     id="category"
                                      value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                className='text-black border py-1 px-3 rounded-xl outline-none  focus:outline-2 focus:outline-[#C8F400]'>
                                   <option  value="all">All categories</option>
                                   <option value="beauty">Beauty</option>
                                   <option value="groceries">Groceries</option>
                                   <option value="furniture">Furniture</option>
                                </select>
                            </div>
                            <div>
                                  <select
                                     value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
                                  className='text-black border py-1 px-2 outline-none rounded-xl'>
                                   <option value="feacture">Feacture</option>
                                   <option value="low-high">Price:Low - High</option>
                                   <option value="high-low">Price:High-Low</option>
                                   <option value="top rated">Top Rated</option>
                                   <option value="lowest rated">Lowest Rated</option>
                                 
                                </select>
                            </div>


                            </div>

                            {showReset && (
  <button
    onClick={resetFilters}
    className="bg-[#C8F400] text-black px-4 py-2 rounded-xl font-semibold hover:bg-lime-500 transition"
  >
    Reset Filters
  </button>
)}

                          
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
