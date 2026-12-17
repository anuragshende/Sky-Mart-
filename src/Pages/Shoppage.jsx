
import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Products from '../Components/Products'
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
            <h2 className="text-3xl font-bold text-white  font-syne">
              All Products
            </h2>   
          </div>
        </div>



      
<div className="mb-11 rounded-3xl border border-white/10 bg-[#151515] p-5 shadow-xl">

  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

    {/* Search Bar */}
    <div className="relative flex-1">
      <input
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        type="text"
        placeholder="Search products..."
        className="w-full bg-[#222222] text-white border border-white/10 py-3 pl-5 pr-4 rounded-2xl outline-none transition-all duration-300 focus:border-[#C8F400] focus:ring-2 focus:ring-[#C8F400]/20 placeholder:text-gray-500"
      />
    </div>

    {/* Filters */}
    <div className="flex flex-wrap items-center gap-3">

      {/* Category */}
      <select 
        name="category"
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="bg-[#222222] text-white border border-white/10 py-3 px-4 rounded-2xl outline-none cursor-pointer hover:border-[#C8F400] focus:border-[#C8F400] transition-all"
      >
        <option value="all" className='font-syne'>All Categories</option>
        <option value="beauty"className='font-syne'>Beauty</option>
        <option value="groceries" className='font-syne'>Groceries</option>
        <option value="furniture" className='font-syne'>Furniture</option>
      </select>

      {/* Sorting */}
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="bg-[#222222] text-white border border-white/10 py-3 px-4 rounded-2xl outline-none cursor-pointer hover:border-[#C8F400] focus:border-[#C8F400] transition-all"
      >
        <option value="featured" className='font-syne'>Featured</option>
        <option value="low-high" className='font-syne'>Price: Low - High</option>
        <option value="high-low" className='font-syne'>Price: High - Low</option>
        <option value="top rated" className='font-syne'>Top Rated</option>
        <option value="lowest rated" className='font-syne'>Lowest Rated</option>
      </select>

      {/* Reset Button */}
      {showReset && (
        <button
          onClick={resetFilters}
          className="bg-[#C8F400] text-black px-5 py-3 rounded-2xl font-bold hover:bg-white hover:scale-105 transition-all duration-300"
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
