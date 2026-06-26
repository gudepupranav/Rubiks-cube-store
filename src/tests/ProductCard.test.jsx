import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

describe("ProductCard", () => {
  test("renders cube name", () => {
    const cube = {
      id: 1,
      name: "GAN 356 M",
      price: 25,
      category: "3x3",
      image: "test.jpg",
    };

    render(
      <BrowserRouter>
        <CartContext.Provider
          value={{
            addToCart: () => {},
          }}
        >
          <ProductCard cube={cube} />
        </CartContext.Provider>
      </BrowserRouter>
    );

    expect(
      screen.getByText("GAN 356 M")
    ).toBeInTheDocument();
  });
});