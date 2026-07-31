import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import app, { auth } from "./firebase/firebase";
import { AdminSidebar } from "./components/Sidebar";
import { Route, Routes, useNavigate } from "react-router-dom";
import Products from "./pages/products/Products";
import DashBoard from "./pages/Dashboard";
import AddProducts from "./pages/products/AddProducts";
import ProductDetail from "./pages/products/ProductDetail";
import LoginPage from "./pages/auth/LoginPage";
import Profile from "./pages/profile/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OrderTable from "./pages/orders/OrderTable";
import OrderDetails from "./pages/orders/OrderDetails";
import { signOut } from "firebase/auth";
import ProtectedRoute from "./service/ProtectedRoute";
import UserTable from "./pages/users/UserTable";
import Userdetails from "./pages/users/Userdetails";
import Events from "./pages/events/Events";
import AddEvents from "./pages/events/AddEvents";
import EventsDetails from "./pages/events/EventsDetails";

function App() {
  console.log("Firebase Connected:", app);

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <AdminSidebar />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/users" element={<UserTable />} />
          <Route path="/user/:id" element={<Userdetails />} />
          <Route path="/addproduct" element={<AddProducts />} />
          <Route path="/editproduct/:id" element={<AddProducts />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<OrderTable />} />
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="/events" element={<Events />} />
          <Route path="/addevents" element={<AddEvents />} />
          <Route path="/editevent/:id" element={<AddEvents />} />
          <Route path="/event/:id" element={<EventsDetails />} />
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
    </>
  );
}

export default App;
