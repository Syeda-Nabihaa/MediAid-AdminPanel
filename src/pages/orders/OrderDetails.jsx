import { doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiPackage,
  FiCreditCard,
} from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../firebase/firebase";
import { Heading2 } from "../../components/Typography";
import Loader from "../../components/Loader";
import emailjs from "@emailjs/browser";

const STATUS_STYLES = {
  Pending: "bg-yellow-100 text-yellow-700",

  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, "Orders", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setOrder({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log("Order not found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setUpdatingStatus(true);

    try {
      await updateDoc(doc(db, "Orders", id), {
        status: newStatus,
      });

      setOrder((prev) => ({
        ...prev,
        status: newStatus,
      }));

      await emailjs.send(
        "service_wyopbg1",
        "template_iuw4kqr",
        {
          from_name: "TheMediAid AI",
          user_name: order.userName,
          email: order.userEmail,
          order_id: order.id,
          order_status: newStatus,
          total: order.totalAmount,
          payment: order.paymentMethod,
        },
        "CedsCIrMQJFSc2IWw",
      );

      alert("Status updated and email sent!");
    } catch (error) {
      console.error(error);
    } finally {
      setUpdatingStatus(false);
    }
  };
  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <p className="text-gray-500">Order not found.</p>
      </div>
    );
  }

  const items = order.items || [];
  const statusStyle =
    STATUS_STYLES[order.status] || "bg-gray-100 text-gray-700";
  const createdDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "-";
  const createdTime = order.createdAt
    ? new Date(order.createdAt).toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <div className="p-6">
      <Heading2 text="ORDER DETAILS" />

      <div className="bg-white rounded-2xl shadow-lg mt-6 overflow-hidden">
        {/* Header bar: order id, date, status */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-border">
          <div>
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="font-mono text-sm text-gray-800">{order.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Placed on</p>
            <p className="font-semibold text-gray-800">
              {createdDate} {createdTime && `· ${createdTime}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusStyle}`}
            >
              {order.status}
            </span>
            <select
              value={order.status}
              disabled={updatingStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="border border-gray-300 rounded-lg text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {["Pending", "Delivered", "Cancelled"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 p-8">
          {/* Left: items list */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <FiPackage />
              Items ({items.length})
            </h3>

            {items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-gray-50 rounded-xl p-4"
              >
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-20 h-20 object-contain rounded-lg bg-white border border-border p-2 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 truncate">
                    {item.productName}
                  </p>
                  {item.variantName && (
                    <p className="text-sm text-gray-500 mt-0.5">
                      Variant: {item.variantName}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 mt-0.5">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-gray-800">Rs {item.price}</p>
                  <p className="text-xs text-gray-500">
                    Rs {item.price * item.quantity} total
                  </p>
                </div>
              </div>
            ))}

            {/* Total */}
            <div className="flex justify-between items-center pt-4 mt-4 border-t border-border">
              <span className="text-lg font-semibold text-gray-700">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-blue-600">
                Rs {order.totalAmount}
              </span>
            </div>
          </div>

          {/* Right: customer + delivery + payment */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-700 mb-3">Customer</h3>
              <p className="font-medium text-gray-800">{order.userName}</p>
              <p className="text-sm text-gray-500 flex items-center gap-2 mt-2">
                <FiMail /> {order.userEmail}
              </p>
              <p className="text-sm text-gray-500 flex items-center gap-2 mt-2">
                <FiPhone /> {order.phone}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <FiMapPin /> Delivery Address
              </h3>
              <p className="text-sm text-gray-600 leading-6">
                {order.deliveryAddress}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <FiCreditCard /> Payment
              </h3>
              <p className="text-sm text-gray-600">
                Method:{" "}
                <span className="font-medium">{order.paymentMethod}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
