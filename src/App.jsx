import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Piano", price: 1200 },
    { id: 2, name: "Keyboard", price: 300 },
    { id: 3, name: "Guitar", price: 450 }
  ]);

  const [filter, setFilter] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Working With Lists in React</h2>

      {/* Filter Input */}
      <input
        type="text"
        placeholder="Search item..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: 10 }}
      />

      {/* Display List */}
      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>
            {item.name} — ₹{item.price}
          </li>
        ))}
      </ul>

      {/* Add a New Item */}
      <button
        onClick={() =>
          setItems([
            ...items,
            { id: items.length + 1, name: "New Item", price: 500 }
          ])
        }
      >
        Add Item
      </button>
    </div>
  );
}
