export default function Filters({ filters, dispatch }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    if (name === "minRating") val = Number(value);
    dispatch({ type: "SET_FILTERS", payload: { [name]: val } });
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <input
        name="genre"
        placeholder="Tür"
        value={filters.genre}
        onChange={handleChange}
      />
      <input
        name="language"
        placeholder="Dil"
        value={filters.language}
        onChange={handleChange}
      />
      <input
        name="minRating"
        type="number"
        min={0}
        max={10}
        placeholder="Min Puan"
        value={filters.minRating}
        onChange={handleChange}
      />
    </div>
  );
}
