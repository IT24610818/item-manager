import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchItems, deleteItem } from "../api/items";

function ItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const { data } = await fetchItems();
      setItems(data);
    } catch (err) {
      setError("Failed to load items. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await deleteItem(id);
      setItems(items.filter((item) => item._id !== id));
    } catch (err) {
      setError("Failed to delete item.");
    }
  };

  if (loading) return <div className="loading">Loading items...</div>;

  return (
    <div>
      <h2 className="page-title">All Items</h2>
      {error && <div className="error-msg">{error}</div>}

      {items.length === 0 ? (
        <div className="empty-state">
          <p>No items found.</p>
          <Link to="/add">
            <button className="btn btn-primary" style={{ marginTop: "1rem" }}>
              Add Your First Item
            </button>
          </Link>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div key={item._id} className="item-card">
              <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Category: {item.category}</p>
                {/* TODO (Lab Task): Display your new field here */}
                <p className="item-price">Rs. {item.price.toFixed(2)}</p>
              </div>
              <div className="item-actions">
                <Link to={`/edit/${item._id}`}>
                  <button className="btn btn-primary">Edit</button>
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;
