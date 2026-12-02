function Stats({ items }) {
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage =
    numItems === 0 ? 0 : Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats" aria-live="polite">
      {percentage === 100 && numItems > 0 ? (
        <p>You got everything!</p>
      ) : (
        <>
          <p>{numPacked} of {numItems} items packed</p>
          <p><strong>{percentage}%</strong> complete</p>
        </>
      )}
    </footer>
  );
}

export default Stats;
