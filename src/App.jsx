import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import app from "./firebase/firebase";
import { AdminSidebar } from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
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

function App() {
  const [count, setCount] = useState(0);
  console.log("Firebase Connected:", app);
  return (
    <>
      <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route element={<AdminSidebar />}>
        <Route path='/dashboard' element={<DashBoard />} />
        <Route path='/products' element={<Products />} />
        <Route path='/addproduct' element={<AddProducts />} />
        <Route path='/editproduct/:id' element={<AddProducts />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/orders' element={<OrderTable />} />
        <Route path='/order/:id' element={<OrderDetails />} />
        </Route>
      </Routes>
       <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />
    </>
  );
}

export default App;
