import { useState } from "react";

function ProductForm() {
  const [name, setName] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      setError(
        "Cube name is required"
      );
      return;
    }

    if (price <= 0) {
      setError(
        "Price must be greater than 0"
      );
      return;
    }

    alert("Product Added");

    setError("");

    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Cube</h2>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="Cube Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <br />
      <br />

      <button>
        Add Product
      </button>
    </form>
  );
}

export default ProductForm;