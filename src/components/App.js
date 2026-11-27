import { useState } from "react";

function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({ onAddItem }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!description.trim()) return;

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };

    onAddItem(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select
        aria-label="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>
      <input
        aria-label="Item description"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">add</button>
    </form>
  );
}

function PackingList({ items, onToggleItem, onDeleteItem }) {
  const [search, setSearch] = useState("");
  const matchingItems = items.filter((item) =>
    item.description.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main className="list">
      <div className="list-heading">
        <h2>Packing list</h2>
        <label>
          Search
          <input
            type="search"
            placeholder="Find an item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      {items.length === 0 && <p className="empty">Add your first item above.</p>}
      {items.length > 0 && matchingItems.length === 0 && (
        <p className="empty">No items match your search.</p>
      )}
      <ul>
        {matchingItems.map((item) => (
          <Item
            key={item.id}
            item={item}
            onToggleItem={onToggleItem}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </ul>
    </main>
  );
}

function Item({ item, onToggleItem, onDeleteItem }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={item.packed}
          onChange={() => onToggleItem(item.id)}
        />
        <span style={{ textDecoration: item.packed ? "line-through" : "none" }}>
          {item.description} ({item.quantity})
        </span>
      </label>
      <button
        type="button"
        aria-label={`Delete ${item.description}`}
        onClick={() => onDeleteItem(item.id)}
      >
        Delete
      </button>
    </li>
  );
}

function Stats({ items }) {
  const total = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percentage = total === 0 ? 0 : Math.round((packed / total) * 100);

  return (
    <footer className="stats" aria-live="polite">
      <p>{packed} of {total} items packed</p>
      <p><strong>{percentage}%</strong> complete</p>
    </footer>
  );
}

function App() {
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((currentItems) => [...currentItems, item]);
  }

  function handleToggleItem(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleDeleteItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem} />
      <PackingList
        items={items}
        onToggleItem={handleToggleItem}
        onDeleteItem={handleDeleteItem}
      />
      <Stats items={items} />
    </div>
  );
}

export default App;
