import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

import AddProductForm from "./components/AddProduct";
import { Routes, Route } from "react-router-dom";
import Products from "./components/Productpage";
import Register from "./components/Register";
import Login from "./components/login";
import UserView from "./components/userviewproducts";
import ProductDetails from "./components/productdetails";
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/manageproducts" element={<Products />}></Route>
        <Route path="/addproducts" element={<AddProductForm />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/viewproducts" element={<UserView />}></Route>
        <Route path="/productDetails/:id" element={<ProductDetails />}></Route>
        <Route path="/adminDashBoard" element={<AdminDashboard />}></Route>
      </Routes>
    </>
  );
}

export default App;
