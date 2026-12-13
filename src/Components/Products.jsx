
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Products = () => {

  const [products, setproducts] = useState([]);

  const getProducts = async () => {
    try {

      const response = await axios.get(
        "https://dummyjson.com/products"
      );

      setproducts(response.data.products);

      console.log("API Response:", response.data);

    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {products.map((val) => (

        <div key={val.id} className="bg-white rounded-xl shadow-md p-4">

          <img
            src={val.thumbnail}
            alt={val.title}
            className="w-full h-48 object-contain"
          />

          <h2 className="text-lg font-bold mt-3">
            {val.title}
          </h2>

          <p className="text-gray-500">
            {val.category}
          </p>

          <h3 className="text-xl font-bold mt-3">
            ${val.price}
          </h3>

          <button className="bg-black text-white w-full py-2 rounded-lg mt-4 hover:bg-lime-500 hover:text-black">
            Add to Cart
          </button>

        </div>

      ))}

    </div>
  );
};

export default Products;
