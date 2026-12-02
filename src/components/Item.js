function Item({ item, onUpdateItem, onDeleteItem }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={item.packed}
          onChange={() => onUpdateItem(item.id)}
        />
        <span style={{ textDecoration: item.packed ? "line-through" : "none" }}>
          {item.description} ({item.quantity})
        </span>
      </label>
      <button type="button" onClick={() => onDeleteItem(item.id)}>
        Delete
      </button>
    </li>
  );
}

export default Item;
