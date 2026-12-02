import { useState } from "react";

function Form({ onAddItem }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!description.trim()) return;

    onAddItem({ id: Date.now(), description, quantity, packed: false });
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select aria-label="Quantity" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
        <option value={1}>1</option><option value={2}>2</option><option value={3}>3</option>
      </select>
      <input aria-label="Item description" placeholder="Item..." value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">add</button>
    </form>
  );
}

export default Form;
