import React, { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AddProduct from "./AddProduct";
import ProductTable from "./ProductTable";
import Navbar from "./Navbar";

function Dashboard({ products, setProducts, onLogout, popupMessage, onClosePopup }) {
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!popupMessage) return undefined;
    const timer = setTimeout(() => {
      onClosePopup();
    }, 5000);
    return () => clearTimeout(timer);
  }, [popupMessage, onClosePopup]);

  const addProduct = (newProduct) => {
    const exists = products.some(
      (product) => product.id.toLowerCase() === newProduct.id.toLowerCase()
    );
    if (exists) return false;
    setProducts((prev) => [...prev, newProduct]);
    setMessage(`Product ${newProduct.name} added.`);
    setError("");
    return true;
  };

  const deleteProduct = (id) => {
    const exists = products.some((product) => product.id === id);
    if (!exists) {
      setError("Product ID not found.");
      setMessage("");
      return false;
    }
    setProducts((prev) => prev.filter((product) => product.id !== id));
    setMessage(`Product ${id} removed.`);
    setError("");
    return true;
  };

  const updateStock = (id, type) => {
    let updatedProduct = "";
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id !== id) return product;
        const nextQty =
          type === "inc"
            ? product.quantity + 1
            : Math.max(0, product.quantity - 1);
        updatedProduct = product.name;
        return { ...product, quantity: nextQty };
      })
    );
    if (updatedProduct) {
      setMessage(`Stock updated for ${updatedProduct}.`);
      setError("");
    }
  };

  const saveEdit = (id, editData) => {
    setProducts((prev) =>
      prev.map((product) => (product.id === id ? { ...product, ...editData } : product))
    );
    setMessage(`Product ${id} updated.`);
    setError("");
  };

  const exportCSV = () => {
    if (products.length === 0) {
      setError("No data available to export.");
      setMessage("");
      return;
    }
    const rows = ["Name,ID,Quantity,Price"];
    products.forEach((p) => {
      rows.push(`${p.name},${p.id},${p.quantity},${p.price}`);
    });

    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "inventory.csv";
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Inventory exported to CSV.");
    setError("");
  };

  const handleDeleteById = (event) => {
    event.preventDefault();
    if (!deleteId.trim()) {
      setError("Enter Product ID to delete.");
      setMessage("");
      return;
    }
    const deleted = deleteProduct(deleteId.trim());
    if (deleted) setDeleteId("");
  };

  const lowStockItems = useMemo(
    () => products.filter((product) => product.quantity < 5),
    [products]
  );

  const filtered = useMemo(() => {
    const list = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sortType === "price") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortType === "quantity") {
      list.sort((a, b) => Number(a.quantity) - Number(b.quantity));
    }
    return list;
  }, [products, search, sortType]);

  return (
    <>
      <Navbar onLogout={onLogout} />

      <div className="container page-container mt-4">
        {popupMessage && (
          <div className="login-popup shadow-sm">
            <span>{popupMessage}</span>
            <button className="btn btn-sm btn-light ms-2" onClick={onClosePopup}>
              Close
            </button>
          </div>
        )}

        {message && <div className="alert alert-success py-2">{message}</div>}
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <Routes>
          <Route
            path="/home"
            element={
              <div className="card p-4 shadow-sm mb-4 section-card">
                <h4 className="mb-2">Add Product</h4>
                <p className="text-muted small mb-3">
                  Quickly add realistic inventory details for a new product.
                </p>
                <AddProduct onAddProduct={addProduct} />
              </div>
            }
          />
          <Route
            path="/dashboard"
            element={
              <div className="card p-4 shadow-sm mb-4 section-card">
                <h4 className="mb-3">Inventory Dashboard</h4>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="metric-box">
                      <span>Total Products</span>
                      <h3>{products.length}</h3>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="metric-box">
                      <span>Low Stock Items</span>
                      <h3>{lowStockItems.length}</h3>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="metric-box">
                      <span>Total Stock Units</span>
                      <h3>{products.reduce((sum, product) => sum + Number(product.quantity), 0)}</h3>
                    </div>
                  </div>
                </div>
              </div>
            }
          />
          <Route
            path="/low-stock"
            element={
              <div className="card p-4 shadow-sm mb-4 section-card">
                <h4 className="mb-3">Low Stock Alert (Quantity below 5)</h4>
                {lowStockItems.length > 0 ? (
                  <div className="d-flex flex-wrap gap-2">
                    {lowStockItems.map((item) => (
                      <span key={item.id} className="badge rounded-pill text-bg-danger p-2">
                        {item.name} ({item.quantity})
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted mb-0">No low stock items.</p>
                )}
              </div>
            }
          />
          <Route
            path="/delete-product"
            element={
              <div className="card p-4 shadow-sm mb-4 section-card">
                <h4 className="mb-2">Delete Product By ID</h4>
                <p className="text-muted small mb-3">
                  Enter the exact product ID to permanently remove it.
                </p>
                <form className="row g-2" onSubmit={handleDeleteById}>
                  <div className="col-md-8">
                    <input
                      className="form-control"
                      placeholder="Enter Product ID"
                      value={deleteId}
                      onChange={(e) => setDeleteId(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4 d-grid">
                    <button className="btn btn-danger" type="submit">
                      Delete Using ID
                    </button>
                  </div>
                </form>
              </div>
            }
          />
          <Route
            path="/inventory"
            element={
              <div className="card p-4 shadow-sm mb-4 section-card">
                <h4 className="mb-3">View Inventory</h4>
                <div className="row g-2 mb-3">
                  <div className="col-md-5">
                    <input
                      className="form-control"
                      placeholder="Search by product name..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={sortType}
                      onChange={(e) => setSortType(e.target.value)}
                    >
                      <option value="">Sort By</option>
                      <option value="price">Price (Low to High)</option>
                      <option value="quantity">Quantity (Low to High)</option>
                    </select>
                  </div>
                  <div className="col-md-2 d-grid">
                    <button className="btn btn-info text-white" onClick={exportCSV}>
                      Export CSV
                    </button>
                  </div>
                  <div className="col-md-2 d-grid">
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => {
                        setSearch("");
                        setSortType("");
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <ProductTable
                  products={filtered}
                  onDelete={deleteProduct}
                  onStockChange={updateStock}
                  onSaveEdit={saveEdit}
                />
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default Dashboard;