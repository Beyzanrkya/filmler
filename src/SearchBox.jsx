export default function SearchBox({ dispatch }) {
  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.query.value.trim();
    if (query) {
      dispatch({ type: "SET_QUERY", payload: query });
    }
  };

  return (
    <form onSubmit={handleSearch} style={{ marginBottom: "10px" }}>
      <input name="query" placeholder="Dizi ara..." />
      <button type="submit">Ara</button>
    </form>
  );
}
