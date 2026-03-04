import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/pages/Login";
import SignUp from "./components/pages/SignUp";
import ProtectedRoute from "./components/individualcomp/ProtectedRoute";
import HomePage from "./components/pages/HomePage";
import About from "./components/pages/About";
import Admin from "./components/pages/Admin";
import Contact from "./components/pages/Contact";
import Cart from "./components/pages/Cart";
import Products from "./components/pages/Products";
import ProductDetail from "./components/pages/ProductDetail";
import Checkout from "./components/pages/Checkout";
import Profile from "./components/pages/Profile";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <div>
      <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="/createaccount" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
      </Router>      
    </div>
  );
}

export default App;
