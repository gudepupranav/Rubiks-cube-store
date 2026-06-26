import React from "react";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";

import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

describe("Add To Cart Integration", () => {
  test("button click works", () => {
    const cube = {
      id: 1,
      name: "GAN 356 M",
      price: 25,
      category: "3x3",
      image: "test.jpg",
    };

    const addToCart = vi.fn();

    render(
      <BrowserRouter>
        <CartContext.Provider
          value={{ addToCart }}
        >
          <ProductCard cube={cube} />
        </CartContext.Provider>
      </BrowserRouter>
    );

    const button =
      screen.getByText("Add To Cart");

    fireEvent.click(button);

    expect(addToCart).toHaveBeenCalled();
  });
});