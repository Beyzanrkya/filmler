export default function Pagination({ state, dispatch }) {
  const { page, pageSize, shows, filters } = state;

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

  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={() => dispatch({ type: "SET_PAGE", payload: 1 })} disabled={page === 1}>
        İlk
      </button>
      <button
        onClick={() => dispatch({ type: "SET_PAGE", payload: page - 1 })}
        disabled={page === 1}
      >
        Geri
      </button>
      <span>
        {" "}
        {page} / {totalPages}{" "}
      </span>
      <button
        onClick={() => dispatch({ type: "SET_PAGE", payload: page + 1 })}
        disabled={page === totalPages}
      >
        İleri
      </button>
      <button
        onClick={() => dispatch({ type: "SET_PAGE", payload: totalPages })}
        disabled={page === totalPages}
      >
        Son
      </button>
    </div>
  );
}
