import React, { useEffect, useState } from "react";
import { Package, ShoppingCart, Clock, DollarSign } from "lucide-react";
import { Heading2 } from "../components/Typography";
import {
  getDashboardData,
  getRecentOrders,
} from "../controller/DashboardController";
import { FaShoppingCart } from "react-icons/fa";
import { DashboardCards } from "../components/Cards";

export default function DashBoard() {
  const [dashboard, setDashboard] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadOrders();
  }, []);
  const loadOrders = async () => {
    const data = await getRecentOrders();
    setRecentOrders(data);
  };
  const loadDashboard = async () => {
    const data = await getDashboardData();
    setDashboard(data);
  };
  return (
    <div className="space-y-8">
      <Heading2 text="Dashboard" />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCards
          title="Total Products"
          quantity={dashboard?.totalProducts ?? 0}
          icon={<Package className="text-primary-light" size={28} />}
        />

        <DashboardCards
          title="Total Order"
          quantity={dashboard?.totalOrders ?? 0}
          icon={<FaShoppingCart className="text-primary-light" size={28} />}
        />
             <DashboardCards
          title="Pending Orders"
          quantity={dashboard?.pendingOrders ?? 0}
          icon={<Clock className="text-primary-light" size={28} />}
        />
        <DashboardCards
          title="Revenue"
          quantity={`Rs. ${dashboard?.revenue ?? 0}`}
          icon={<DollarSign className="text-primary-light" size={28} />}
        />
   
      </div>

      {/* Bottom Section */}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}

        <div className="lg:col-span-2 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold">Recent Orders</h2>

          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-sm text-gray-500 border-gray-300">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Amount</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-300">
                    <td className="py-4">#{order.id.slice(0, 6)}</td>

                    <td>{order.userName}</td>

                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium
                  ${
                    order.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : order.status === "Deliverd"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                  }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>Rs. {order.totalAmount}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-6 text-center text-gray-500">
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Quick Summary */}

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold">Quick Summary</h2>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Total Categories</span>
              <span className="font-semibold">
                {dashboard?.totalCategories ?? 0}
              </span>
            </div>

            <div className="flex justify-between">
              <span>In Stock</span>
              <span className="font-semibold text-green-600">
                {dashboard?.inStock ?? 0}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Low Stock</span>
              <span className="font-semibold text-yellow-600">
                {dashboard?.lowStock ?? 0}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Out of Stock</span>
              <span className="font-semibold text-red-600">
                {dashboard?.outOfStock ?? 0}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Completed Orders</span>
              <span className="font-semibold text-blue-600">
                {dashboard?.deliveredOrders ?? 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
