import { useParams } from "react-router-dom";
import { useContext } from "react";

import cubes from "../data/cubes";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const cube = cubes.find(
    (c) => c.id === Number(id)
  );

  if (!cube) {
    return (
      <div className="page">
        <h2>Cube Not Found</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="details-container">
        <div className="details-image">
          <img
            src={cube.image}
            alt={cube.name}
          />
        </div>

        <div className="details-info">
          <h1>{cube.name}</h1>

          <p className="details-category">
            Category: {cube.category}
          </p>

          <h2 className="details-price">
            ${cube.price}
          </h2>

          <p>
            Premium quality speed cube
            designed for smooth turning,
            fast solving, and competition
            performance.
          </p>

          <button
            className="cart-btn"
            onClick={() =>
              addToCart(cube)
            }
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;