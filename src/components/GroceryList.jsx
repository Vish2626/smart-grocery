// Shows all items as cards, with loading and "no items" states
function GroceryList({ items, loading, onEdit, onDelete }) {
  if (loading) {
    return <p className="message">Loading items...</p>;
  }

  if (items.length === 0) {
    return <p className="message">No items found.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <div className="item-card" key={item._id}>
          <span className="badge">{item.category}</span>
          <h3>{item.name}</h3>
          <p>Quantity: {item.quantity}</p>
          <p>Price: ₹{item.price.toFixed(2)}</p>
          <p className="subtotal">
            Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
          </p>

          <div className="card-buttons">
            <button className="btn btn-edit" onClick={() => onEdit(item)}>
              Edit
            </button>
            <button className="btn btn-delete" onClick={() => onDelete(item._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GroceryList;
