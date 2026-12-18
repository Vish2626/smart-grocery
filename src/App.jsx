// Main component: holds all the state and talks to the backend using axios
import { useState, useEffect } from "react";
import axios from "axios";
import GroceryForm from "./components/GroceryForm";
import GroceryList from "./components/GroceryList";
import SearchBar from "./components/SearchBar";
import TotalBox from "./components/TotalBox";
import "./App.css";

// Base URL of our backend API
const API_URL = "http://localhost:5000/api/groceries";

function App() {
  const [items, setItems] = useState([]);       // all grocery items
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState("");       // error message
  const [search, setSearch] = useState("");     // search text
  const [editItem, setEditItem] = useState(null); // item currently being edited

  // Fetch all items when the page loads
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setItems(res.data);
      setError("");
    } catch (err) {
      setError("Could not load items. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  // Add a new item (POST) or update existing (PUT)
  // Returns true if it worked, otherwise returns an error message
  const saveItem = async (itemData) => {
    try {
      if (editItem) {
        await axios.put(`${API_URL}/${editItem._id}`, itemData);
        setEditItem(null);
      } else {
        await axios.post(API_URL, itemData);
      }
      await fetchItems();
      return true;
    } catch (err) {
      return err.response?.data?.message || "Something went wrong. Try again.";
    }
  };

  // Delete an item (DELETE)
  const deleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      if (editItem && editItem._id === id) setEditItem(null);
      await fetchItems();
    } catch (err) {
      setError("Could not delete the item.");
    }
  };

  // Search: filter items by name while typing
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Total = sum of (price x quantity) for all items
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container">
      <h1 className="title">🛒 Smart Grocery Shopping List</h1>

      <TotalBox total={total} count={items.length} />

      <GroceryForm
        onSave={saveItem}
        editItem={editItem}
        onCancel={() => setEditItem(null)}
      />

      <SearchBar search={search} setSearch={setSearch} />

      {error && <p className="error-box">{error}</p>}

      <GroceryList
        items={filteredItems}
        loading={loading}
        onEdit={setEditItem}
        onDelete={deleteItem}
      />
    </div>
  );
}

export default App;
