import React, { useContext } from "react";

import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function ProductCard({ cube }) {
  const { addToCart } =
    useContext(CartContext);

  return (
    <div className="card">
      <img
        src={cube.image}
        alt={cube.name}
      />

      <div className="card-content">
        <h3>{cube.name}</h3>

        <p>{cube.category}</p>

        <p className="price">
          ${cube.price}
        </p>

        <button
          onClick={() =>
            addToCart(cube)
          }
        >
          Add To Cart
        </button>

        <br />
        <br />

        <Link
          to={`/products/${cube.id}`}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;