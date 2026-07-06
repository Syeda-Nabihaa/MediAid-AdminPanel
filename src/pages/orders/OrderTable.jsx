import React, { useEffect, useState } from "react";
import { Heading2 } from "../../components/Typography";
import { Button } from "../../components/Button";
import Table from "../../components/TableComponents";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { useNavigate } from "react-router-dom";

export default function OrderTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const columns = [
    {
      key: "id",
      label: "Order Id",
      render: (row) => (
        <div className="max-w-xs truncate" title={row.id}>
          {row.id}
        </div>
      ),
    },
    {
      key: "items",
      label: "Total Items",
      render: (row) => row.items?.length || 0,
    },
    {
      key: "deliveryAddress",
      label: "Delivery Address",
      render: (row) => (
        <div className="max-w-xs truncate" title={row.deliveryAddress}>
          {row.deliveryAddress}
        </div>
      ),
    },

    {
      key: "totalAmount",
      label: "Total Price",
    },
      {
    key: "status",
    label: "Status",
       render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.status === "Delivered"
              ? "bg-green-100 text-green-700"
              : row.status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
          }`}
        >
          {row.status}
        </span>
      ),
  },
  ];
  const fetchOrders = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Orders"));

      const orderList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(orderList);
    } catch (error) {
      console.log("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-6">
      {/* Heading & Add Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Heading2 text="Orders" />

        {/* <Link to="/addproduct">
            <Button title="Add Product" color="primary" />
          </Link> */}
      </div>
      <Table
        Link={`/order/${orders.id}`}
        columns={columns}
        data={orders}
        renderActions={(row) => (
          <>
            <button
              onClick={() => navigate(`/order/${row.id}`)}
              className="p-2 bg-primary rounded text-white hover:bg-primary-light"
            >
              <FiEye />
            </button>

            {/* <button
              onClick={() =>
                navigate(`/editproduct/${row.id}`, { state: { product: row } })
              }
              className="p-2 bg-blue-100 rounded text-blue-600 hover:bg-blue-200"
            >
              <FiEdit />
            </button> */}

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
