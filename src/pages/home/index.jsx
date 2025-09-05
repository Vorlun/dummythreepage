import React, { useState, useEffect } from "react";
import axios from "axios";
import { Atom } from "react-loading-indicators";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/products");
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Atom color="#3155cc" size="large" text="" textColor="" />
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-2xl font-semibold text-red-600 bg-red-100 px-6 py-3 rounded-lg">
          Error: {error.message || error}
        </p>
      </div>
    );

  return (
    <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="border rounded-xl bg-white shadow-md">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover rounded-t-xl"
          />

          <div className="p-4">
            <h2 className="font-semibold text-lg text-gray-800">
              {product.title}
            </h2>
            <p className="text-sm text-gray-500 mb-2">{product.brand}</p>

            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {product.description}
            </p>

            <div className="flex items-center justify-between text-sm mb-3">
              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-lg">
                {product.category}
              </span>
              <span className="text-yellow-500 font-medium">
                ⭐ {product.rating}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-lg font-bold text-green-600">
                  ${product.price}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="ml-2 text-sm text-red-500">
                    -{product.discountPercentage}%
                  </span>
                )}
              </div>
              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                View Detail
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
