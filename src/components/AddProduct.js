import React, { useState } from "react";

function AddProduct({ onAddProduct }) {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedId = id.trim();
    const parsedQuantity = Number(quantity);
    const parsedPrice = Number(price);

    if (!trimmedName || !trimmedId || quantity === "" || price === "") {
      setError("Please fill all fields.");
      return;
    }
    if (Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      setError("Quantity must be a valid number (0 or more).");
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError("Price must be a valid number (0 or more).");
      return;
    }

    const success = onAddProduct({
      id: trimmedId,
      name: trimmedName,
      quantity: parsedQuantity,
      price: parsedPrice,
    });
    if (!success) {
      setError("Product ID already exists.");
      return;
    }

    setError("");
    setName("");
    setId("");
    setQuantity("");
    setPrice("");
  };

  return (
    <form onSubmit={handleAdd}>
      <h4 className="mb-3">Add Product</h4>

      <input
        className="form-control mb-2"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Product ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <input
        className="form-control mb-2"
        type="number"
        min="0"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <input
        className="form-control mb-2"
        type="number"
        min="0"
        step="0.01"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      {error && <p className="text-danger small mb-2">{error}</p>}

      <button className="btn btn-success" type="submit">
        Add Product
      </button>
    </form>
  );
}

export default AddProduct;