// Form to add a new item or edit an existing one
import { useState, useEffect } from "react";

const categories = ["Fruits", "Vegetables", "Dairy", "Snacks", "Beverages", "Grains", "Other"];

const emptyForm = { name: "", quantity: "", price: "", category: "" };

function GroceryForm({ onSave, editItem, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // When user clicks "Edit", fill the form with that item's data
  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name,
        quantity: editItem.quantity,
        price: editItem.price,
        category: editItem.category,
      });
      setError("");
    } else {
      setForm(emptyForm);
    }
  }, [editItem]);

  // Update the form state when the user types
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation on the frontend
    if (form.name.trim() === "") return setError("Item name cannot be empty");
    if (!form.quantity || Number(form.quantity) <= 0)
      return setError("Quantity must be a positive number");
    if (!form.price || Number(form.price) <= 0)
      return setError("Price must be a positive number");
    if (!form.category) return setError("Please select a category");

    const result = await onSave({
      name: form.name.trim(),
      quantity: Number(form.quantity),
      price: Number(form.price),
      category: form.category,
    });

    if (result === true) {
      setForm(emptyForm);
      setError("");
    } else {
      setError(result); // error message from the backend
    }
  };

  return (
    <div className="card">
      <h2>{editItem ? "✏️ Edit Item" : "➕ Add New Item"}</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Item name (e.g. Apple)"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          min="1"
          value={form.quantity}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">
            {editItem ? "Update Item" : "Add Item"}
          </button>
          {editItem && (
            <button type="button" className="btn btn-grey" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <p className="error-box">{error}</p>}
    </div>
  );
}

export default GroceryForm;
