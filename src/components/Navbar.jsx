import React from "react";
import logo from "../assets/logo.jpg"; // Assuming you have a logo image in assets folder
import { Link, useNavigate } from "react-router-dom"; // Import Link for navigation
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar">
      <img src={logo} alt="" width="{130px}" />
      <ul>
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="/products">
          <li>Products</li>
        </Link>
        <Link to="/about">
          <li>About</li>
        </Link>
        <Link to="/contact">
          <li>Contact</li>
        </Link>
      </ul>
      <button onClick={() => navigate("/about", { replace: true })}>
        Get Started
      </button>
    </div>
  );
};

export default Navbar;
