import React from 'react';

export default function MovieCard({ show, getShowDetails }) {
  return (
    <div
      className="movie-card"
      onClick={() => getShowDetails(show.id)}
    >
      <img
        src={show.image?.medium}
        alt={show.name}
      />

      <h3>{show.name}</h3>

      <p>⭐ {show.rating?.average ?? "N/A"}</p>

      <p>{show.premiered ?? "Unknown"}</p>
    </div>
  );
}