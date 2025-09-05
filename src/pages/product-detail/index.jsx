import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Atom } from "react-loading-indicators";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `https://dummyjson.com/products/${id}`
        );
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Atom color="#3155cc" size="large" text="" textColor="" />
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-10 text-red-500 text-xl">
        Error: {error}
      </div>
    );

  if (!product) return null;

  return (
    <div className="container mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-200 px-4 py-2 rounded-lg"
      >
        Back
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
        <div className="flex flex-col gap-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-64 h-64 object-cover rounded-lg"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {product.title}
            </h2>
            <p className="text-gray-600 mb-2">{product.brand}</p>
            <p className="text-gray-700 mb-4">{product.description}</p>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-green-600 text-xl font-semibold">
                ${product.price}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-red-500">
                  -{product.discountPercentage}%
                </span>
              )}
              <span className="text-yellow-500">⭐ {product.rating}</span>
            </div>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            <p className="text-sm text-gray-500">
              Category: {product.category}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Dimensions</h3>
            <p>Width: {product.dimensions.width}</p>
            <p>Height: {product.dimensions.height}</p>
            <p>Depth: {product.dimensions.depth}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Shipping & Warranty</h3>
            <p>{product.warrantyInformation}</p>
            <p>{product.shippingInformation}</p>
            <p>Status: {product.availabilityStatus}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Order Info</h3>
            <p>Return Policy: {product.returnPolicy}</p>
            <p>Min Order Qty: {product.minimumOrderQuantity}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Meta</h3>
            <p>Barcode: {product.meta?.barcode}</p>
            <img
              src={product.meta?.qrCode}
              alt="QR Code"
              className="w-24 mt-2"
            />
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-lg mb-2">Reviews</h3>
          <div className="space-y-3">
            {product.reviews?.map((review, idx) => (
              <div key={idx} className="p-3 border rounded-lg bg-gray-50">
                <p className="font-semibold">{review.reviewerName}</p>
                <p className="text-yellow-500">⭐ {review.rating}</p>
                <p className="text-gray-700">{review.comment}</p>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
