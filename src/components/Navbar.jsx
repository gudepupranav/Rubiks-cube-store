import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <h2
        style={{
          color: "white",
          marginRight: "30px",
        }}
      >
        CubeVerse
      </h2>

      <Link to="/">Home</Link>

      <Link to="/products">Products</Link>

      <Link to="/cart">
        Cart ({cart.length})
      </Link>

      {user ? (
        <>
          <span
            style={{
              color: "white",
              marginLeft: "20px",
            }}
          >
            Welcome, {user.name}
          </span>

          <Link to="/admin">Admin</Link>

          <button onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}

export default Navbar;