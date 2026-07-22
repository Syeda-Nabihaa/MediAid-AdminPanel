import React from "react";

export function DashboardCards({ title, quantity, icon }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h2 className="text-3xl font-bold mt-2">{quantity}</h2>
        </div>

        <div className="rounded-full bg-blue-100 p-3">{icon}</div>
      </div>
    </div>
  );
}

export function UserCard({ title, name }) {
  return (
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="font-medium">{name}</p>
    </div>
  );
}
