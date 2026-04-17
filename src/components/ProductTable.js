import React, { useState } from "react";

function ProductTable({ products, onDelete, onStockChange, onSaveEdit }) {
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState("");

  const saveEdit = () => {
    const nextName = (editData.name || "").trim();
    const nextQuantity = Number(editData.quantity);
    const nextPrice = Number(editData.price);

    if (!nextName || Number.isNaN(nextQuantity) || nextQuantity < 0) {
      setError("Enter a valid product name and non-negative quantity.");
      return;
    }
    if (Number.isNaN(nextPrice) || nextPrice < 0) {
      setError("Price must be a valid non-negative number.");
      return;
    }

    onSaveEdit(editId, {
      ...editData,
      name: nextName,
      quantity: nextQuantity,
      price: nextPrice,
    });
    setError("");
    setEditId(null);
  };

  return (
    <div className="table-responsive">
      {error && <p className="text-danger small mb-2">{error}</p>}
      <table className="table table-bordered table-hover align-middle mb-0">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id} className={p.quantity < 5 ? "table-danger" : ""}>
              {editId === p.id ? (
                <>
                  <td>
                    <input
                      className="form-control form-control-sm"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                    />
                  </td>

                  <td>{p.id}</td>

                  <td>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min="0"
                      value={editData.quantity}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          quantity: e.target.value,
                        })
                      }
                    />
                  </td>

                  <td>
                    <input
                      className="form-control form-control-sm"
                      type="number"
                      min="0"
                      step="0.01"
                      value={editData.price}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          price: e.target.value,
                        })
                      }
                    />
                  </td>

                  <td>
                    <button className="btn btn-success btn-sm me-1" onClick={saveEdit}>
                      Save
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setEditId(null);
                        setError("");
                      }}
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td>
                    {p.name}
                    {p.quantity < 5 && (
                      <span className="badge bg-danger ms-2">Low</span>
                    )}
                  </td>

                  <td>{p.id}</td>
                  <td>{p.quantity}</td>
                  <td>${Number(p.price).toFixed(2)}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-primary me-1"
                      onClick={() => {
                        setEditId(p.id);
                        setEditData({
                          ...p,
                          quantity: p.quantity,
                          price: p.price,
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-success me-1"
                      onClick={() => onStockChange(p.id, "inc")}
                    >
                      +
                    </button>

                    <button
                      className="btn btn-sm btn-warning me-1"
                      onClick={() => onStockChange(p.id, "dec")}
                    >
                      -
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td className="text-center text-muted" colSpan={5}>
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;