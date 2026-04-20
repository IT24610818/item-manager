import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchItem, updateItem } from "../api/items";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
    // TODO (Lab Task): Add your new field here
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const { data } = await fetchItem(id);
        setFormData({
          name: data.name,
          description: data.description,
          price: data.price,
          quantity: data.quantity,
          category: data.category,
          // TODO (Lab Task): Set your new field value here
        });
      } catch (err) {
        setError("Failed to load item.");
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.description || !formData.price) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSaving(true);
      await updateItem(id, formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update item.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading">Loading item...</div>;

  return (
    <div>
      <h2 className="page-title">Edit Item</h2>
      <div className="form-card">
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter item name"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
            />
          </div>

          <div className="form-group">
            <label>Price (Rs.) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>

          <div class = "form-group">
              <label>Category* </label>
              <input type="String"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Electronics"
              />
          </div>

          {/* TODO (Lab Task): Add input for your new field here */}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Update Item"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditItem;
