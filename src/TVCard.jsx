export default function TVCard({ show, dispatch }) {
  return (
    <div className="TvCard">
      <img
        src={show.image?.medium}
        alt={show.name}
        style={{ width: "100%", height: "auto", borderRadius: "8px" }}
      />
      <h3>{show.name}</h3>
      <p>{show.genres.join(", ")}</p>
      <p>{show.language}</p>
      <p>{show.rating?.average || "N/A"}</p>
      <button onClick={() => dispatch({ type: "SELECT_SHOW", payload: show })}>
        Detay
      </button>
      <button onClick={() => dispatch({ type: "ADD_WATCHLIST", payload: show })}>
        Kısa Listeye Ekle
      </button>
    </div>
  );
}
