import { Routes, Route } from "react-router-dom";
import "./App.css";
import Rootlayout from "./components/layout/Rootlayout";
import Home from "./components/pages/Home";
import Login from "./components/pages/LogIn";
import SignUp from "./components/pages/SignUp";
import Product from "./components/pages/Product";
import Wishlist from "./components/pages/Wishlist";
import Cart from "./components/pages/Cart";
import Contact from "./components/pages/Contact";
import NotFound from "./components/pages/NotFound";
import ProductDetails from "./components/pages/ProductDetails";
import CheckOut from "./components/pages/CheckOut";
import Account from "./components/pages/Account";
import About from "./components/pages/About";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Rootlayout />}>
        <Route index element={<Home />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="login" element={<Login />} />
        <Route path="product" element={<Product />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="cart" element={<Cart />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
        <Route path="productDetail" element={<ProductDetails />} />
        <Route path="checkOut" element={<CheckOut/>} />
        <Route path="account" element={<Account />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;