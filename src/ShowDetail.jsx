import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowDetail({ show }) {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://api.tvmaze.com/shows/${show.id}/episodes`);
        setEpisodes(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodes();
  }, [show]);

  if (loading) return <div>Bölümler yükleniyor...</div>;

  return (
    <div style={{ border: "1px solid blue", padding: "10px", marginTop: "10px" }}>
      <h2>{show.name}</h2>
      <p dangerouslySetInnerHTML={{ __html: show.summary }} />
      <h3>Bölümler:</h3>
      <ul>
        {episodes.map((ep) => (
          <li key={ep.id}>
            {ep.name} (S{ep.season}E{ep.number})
          </li>
        ))}
      </ul>
    </div>
  );
}
