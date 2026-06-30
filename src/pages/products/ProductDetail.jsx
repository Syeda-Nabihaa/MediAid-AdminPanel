import React from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Heading2 } from "../../components/Typography";
import { Button } from "../../components/Button";

export default function ProductDetail() {
  // Dummy data
  const product = {
    name: "Wireless Mouse",
    image:
      "https://via.placeholder.com/400x300.png?text=Product+Image",
    description:
      "A high-quality ergonomic wireless mouse designed for comfort and productivity.",
    quantity: 20,
    stock: "In Stock",
    price: "$20",
    category: "Electronics",
    sku: "WM-1001",
    createdAt: "25 June 2026",
  };

  return (
    <div className="p-6">
      <Heading2 text="PRODUCT DETAILS" />

      <div className="bg-white rounded-2xl shadow-lg mt-6 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 p-8">
          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[420px] object-cover rounded-xl border"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {product.name}
              </h1>

              <p className="text-2xl font-semibold text-blue-600 mt-3">
                {product.price}
              </p>

              <span
                className={`inline-block mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
                  product.stock === "In Stock"
                    ? "bg-green-100 text-green-700"
                    : product.stock === "Low Stock"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {product.stock}
              </span>

              <div className="mt-8 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <InfoCard title="Quantity" value={product.quantity} />
                  <InfoCard title="Category" value={product.category} />
                  <InfoCard title="SKU" value={product.sku} />
                  <InfoCard title="Created" value={product.createdAt} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Description
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">
              <Button
                title={
                  <span className="flex items-center gap-2">
                    <FiEdit />
                    Edit Product
                  </span>
                }
              />

              <button className="px-6 py-3 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition flex items-center gap-2">
                <FiTrash2 />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-lg font-semibold text-gray-800 mt-1">
        {value}
      </p>
    </div>
  );
}