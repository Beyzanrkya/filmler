export default function WatchlistPanel({ watchlist, dispatch }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <h3>Gösterime Girecekler</h3>
      {watchlist.length === 0 && <p>Kısa liste boş</p>}
      {watchlist.map((show) => (
        <div key={show.id} style={{ marginBottom: "5px" }}>
          {show.name}{" "}
          <button onClick={() => dispatch({ type: "REMOVE_WATCHLIST", payload: show.id })}>
            Çıkar
          </button>
        </div>
      ))}
      {watchlist.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR_WATCHLIST" })}>Temizle</button>
      )}
    </div>
  );
}
