import React, { useState } from "react";

import cubes from "../data/cubes";

import ProductCard from "../components/ProductCard";

function Products() {
  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const filteredCubes =
    cubes.filter((cube) => {
      const matchesSearch =
        cube.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All"
          ? true
          : cube.category ===
            category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <div className="products-page">
      <h1>All Cubes</h1>

      <div
        style={{
          margin: "20px 0",
          display: "flex",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Search cubes..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        >
          <option value="All">
            All Categories
          </option>

          <option value="3x3">
            3x3
          </option>

          <option value="4x4">
            4x4
          </option>

          <option value="Pyraminx">
            Pyraminx
          </option>

          <option value="Megaminx">
            Megaminx
          </option>
        </select>
      </div>

      <div className="products-grid">
        {filteredCubes.map(
          (cube) => (
            <ProductCard
              key={cube.id}
              cube={cube}
            />
          )
        )}
      </div>
    </div>
  );
}

export default Products;