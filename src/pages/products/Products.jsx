import React from "react";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
// import Table from "../components/Table";
import { Heading2 } from "../../components/Typography";
import Table from "../../components/TableComponents";
import { Button } from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      quantity: 20,
      description: "Ergonomic Mouse",
      stock: "In Stock",
      price: "$20",
    },
    {
      id: 2,
      name: "Keyboard",
      quantity: 5,
      description: "Mechanical Keyboard",
      stock: "Low Stock",
      price: "$60",
    },
  ];

  const columns = [
    {
      key: "name",
      label: "Product Name",
    },
    {
      key: "quantity",
      label: "Quantity",
    },
    {
      key: "description",
      label: "Description",
    },
    {
      key: "stock",
      label: "Stock",
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.stock === "In Stock"
              ? "bg-green-100 text-green-700"
              : row.stock === "Low Stock"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
          }`}
        >
          {row.stock}
        </span>
      ),
    },
    {
      key: "price",
      label: "Price",
    },
  ];
  const navigate = useNavigate();
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <Heading2 text="PRODUCTS" />

        <Link to="/addproduct">
          <Button title="Add Product" />
        </Link>
      </div>

      <Table
        Link={`/product/${products.id}`}
        columns={columns}
        data={products}
        renderActions={(row) => (
          <>
            <button
              onClick={() => navigate(`/product/${row.id}`)}
              className="p-2 bg-primary rounded text-white hover:bg-primary-light"
            >
              <FiEye />
            </button>

            <button className="p-2 bg-blue-100 rounded text-blue-600 hover:bg-blue-200">
              <FiEdit />
            </button>

            <button className="p-2 bg-red-100 rounded text-red-600 hover:bg-red-200">
              <FiTrash2 />
            </button>
          </>
        )}
      />
    </div>
  );
}
