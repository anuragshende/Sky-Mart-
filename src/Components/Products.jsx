
import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { Mystore } from '../Context/Authstore';
import { useNavigate } from "react-router-dom";
const Products = () => {

  const [products, setproducts] = useState([]);
  const [loading, setLoading] = useState(true);
    let { search,setsearch,category,setCategory,sortBy, setSortBy,addToCart,cartOpen,setCartOpen} = useContext(Mystore)

     const navigate = useNavigate();

 const filterProducts = products.filter((product) => {

  const matchSearch = (product.title || "")
    .toLowerCase()
    .includes((search || "").toLowerCase());

  const matchCategory =
    category === "all" || product.category === category;

  return matchSearch && matchCategory;



});



const sortedProducts = [...filterProducts].sort((a, b) => {

  if (sortBy === "low-high") {
    return a.price - b.price;
  }

  if (sortBy === "high-low") {
    return b.price - a.price;
  }

  if (sortBy === "top-rated") {
    return b.rating - a.rating;
  }

  if (sortBy === "lowest-rated") {
    return a.rating - b.rating;
  }

  return 0;
});


console.log("Products:", products.length);
console.log("Search:", search);
console.log("Category:", category);
console.log("Filtered Products:", filterProducts.length);


  const getProducts = async () => {
    try {
        setLoading(true);
        
      const response = await axios.get(
        "https://dummyjson.com/products"
      );

      setproducts(response.data.products);

    } catch (error) {
      console.log("API Error:", error);
    }
    finally {
    setLoading(false);
  }
  };

  useEffect(() => {
    getProducts();
  }, []);

 return (
  <div className="min-h-screen p-6">

    {loading ? (

      // Loading UI
      <div className="min-h-[70vh] flex flex-col justify-center items-center gap-4">

        <div className="w-14 h-14 border-4 border-gray-600 border-t-lime-400 rounded-full animate-spin"></div>

        <h2 className="text-lime-400 text-lg font-semibold animate-pulse">
          Loading Products...
        </h2>

      </div>

    ) : (

      // Products UI
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {sortedProducts.map((val) => (

          <div
            key={val.id}
            className="bg-[#111111] rounded-2xl overflow-hidden border border-gray-700 shadow-lg hover:shadow-xl transition duration-300"
          >

            <div className="bg-black p-5 relative">

              <span className="absolute top-3 left-3 bg-gray-600 font-syne text-white text-xs px-3 py-1 rounded-full capitalize">
                {val.category}
              </span>

              <div className="h-44 overflow-hidden flex items-center justify-center">
                <img
                  src={val.thumbnail}
                  alt={val.title}
                  className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
                />
              </div>

            </div>

            <div className="p-4 text-white">

              <p className="text-gray-500 text-sm mb-2 capitalize font-syne">
                {val.category}
              </p>

              <h2 className="text-base font-bold min-h-12 line-clamp-2 font-syne">
                {val.title}
              </h2>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-gray-500 text-xs font-syne">
                  ({val.rating})
                </span>
              </div>

              <div className="border-t border-gray-600 my-4"></div>

              <div className="flex justify-between items-center">

                <h3 className="text-xl font-bold text-lime-400 font-syne">
                  ${val.price}
                </h3>

                <button
                  onClick={() => {
                    addToCart(val);
                    setCartOpen(true);
                  }}
                  className="bg-lime-400 text-black font-syne font-semibold px-4 py-2 rounded-full hover:bg-lime-500 transition"
                >
                  🛒 Add
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    )}

  </div>
);
};

export default Products;
