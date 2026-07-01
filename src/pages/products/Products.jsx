import React, { useEffect, useState } from "react";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
// import Table from "../components/Table";
import { Heading2 } from "../../components/Typography";
import Table from "../../components/TableComponents";
import { Button } from "../../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { showError, showSuccess } from "../../components/Toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productList);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "products", id));
      showSuccess("Product deleted successfully!");

      // Refresh products
      fetchProducts();
    } catch (error) {
      console.log(error);
      showError("Failed to delete product.");
    }
  };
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

            <button
              onClick={() =>
                navigate(`/editproduct/${row.id}`, { state: { product: row } })
              }
              className="p-2 bg-blue-100 rounded text-blue-600 hover:bg-blue-200"
            >
              <FiEdit />
            </button>

            <button
              onClick={() => deleteProduct(row.id)}
              className="p-2 bg-red-100 rounded text-red-600 hover:bg-red-200"
            >
              <FiTrash2 />
            </button>
          </>
        )}
      />
    </div>
  );
}
