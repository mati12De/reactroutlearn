import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import { Routes, Route } from "react-router-dom";
import ContactLayout from "./Layout/ContactLayout";

import Contactinfo from "./components/Contactinfo";
import ContactForm from "./components/ContactForm";
import NotFound from "./components/NotFound";

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          {/* 👇 nested contact routes */}
          <Route path="/contact" element={<ContactLayout />}>
            <Route path="info" element={<Contactinfo />} />
            <Route path="form" element={<ContactForm />} />
          </Route>
          <Route path="*" element={<NotFound />} />{" "}
          {/* Catch-all route for 404 Not Found */}
        </Routes>
      </div>
    </div>
  );
};

export default App;
