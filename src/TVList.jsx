import TVCard from "./TVCard";

export default function TVList({ state, dispatch }) {
  const { shows, loading, error, page, pageSize, filters } = state;

  const filteredShows = shows
    .filter((show) =>
      filters.genre ? show.genres.includes(filters.genre) : true
    )
    .filter((show) =>
      filters.language ? show.language === filters.language : true
    )
    .filter((show) =>
      filters.minRating ? (show.rating?.average || 0) >= filters.minRating : true
    );

  const totalPages = Math.ceil(filteredShows.length / pageSize);
  const paginatedShows = filteredShows.slice((page - 1) * pageSize, page * pageSize);

  if (loading) return <div>Yükleniyor...</div>;
  if (error)
    return (
      <div>
        Hata: {error} <button onClick={() => dispatch({ type: "SET_QUERY", payload: state.query })}>Tekrar dene</button>
      </div>
    );
  if (!paginatedShows.length) return <div>Sonuç bulunamadı</div>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {paginatedShows.map((show) => (
        <TVCard key={show.id} show={show} dispatch={dispatch} />
      ))}
    </div>
  );
}
