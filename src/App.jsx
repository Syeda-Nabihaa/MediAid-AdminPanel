import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import app from "./firebase/firebase";
import { AdminSidebar } from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
import Products from "./pages/Products";

function App() {
  const [count, setCount] = useState(0);
  console.log("Firebase Connected:", app);
  return (
    <>
      <Routes>
        <Route element={<AdminSidebar />}>
        <Route path='/' element={<Products />} />
        <Route path='/products' element={<Products />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
