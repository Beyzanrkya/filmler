import React, { useReducer, useEffect } from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";
import { tvReducer, initialState } from "./tvReducer";
import SearchBox from "./SearchBox";
import Filters from "./Filters";
import TVList from "./TVList";
import WatchlistPanel from "./WatchlistPanel";
import Pagination from "./Pagination";
import ShowDetail from "./ShowDetail";
import Footer from "./Footer";
import "./index.css";

function App() {
  const [state, dispatch] = useReducer(tvReducer, initialState);

  useEffect(() => {
    const fetchShows = async () => {
      dispatch({ type: "FETCH_INIT" });
      try {
        const res = await axios.get(
          `https://api.tvmaze.com/search/shows?q=${state.query}`
        );
        const shows = res.data.map((item) => item.show);
        dispatch({ type: "FETCH_SUCCESS", payload: shows });
        dispatch({ type: "SET_PAGE", payload: 1 }); // sayfa 1'e reset
      } catch (error) {
        dispatch({ type: "FETCH_FAILURE", payload: error.message });
      }
    };

    fetchShows();
  }, [state.query]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kampüs Film Kulübü</h1>
      <SearchBox dispatch={dispatch} />
      <Filters filters={state.filters} dispatch={dispatch} />
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 3 }}>
          <TVList state={state} dispatch={dispatch} />
          <Pagination state={state} dispatch={dispatch} />
          {state.selectedShow && <ShowDetail show={state.selectedShow} />}
        </div>
        <div style={{ flex: 1 }}>
          <WatchlistPanel watchlist={state.watchlist} dispatch={dispatch} />
        </div>
      </div>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
