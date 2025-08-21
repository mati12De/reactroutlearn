import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h2>404 Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <br />
      <button onClick={() => navigate("/")}>go to Homepage</button>
    </div>
  );
};

export default NotFound;
