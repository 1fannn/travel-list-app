import { useState } from "react";
import Item from "./Item";

function PackingList({ items, onUpdateItem, onDeleteItem }) {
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
            onUpdateItem={onUpdateItem}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </ul>
    </main>
  );
}

export default PackingList;
