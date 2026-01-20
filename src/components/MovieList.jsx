import React from "react";

export default function MovieList({ movies, toggleWatched, deleteMovie }) {
  if (movies.length === 0) {
    return <p className="empty-message">No movies found. Add one!</p>;
  }

  return (
    <div>
      {movies.map((movie) => (
        <div className="movie-item" key={movie.id}>
          <div>
            <span className="movie-title">{movie.title}</span>
            <span className="movie-genre">({movie.genre})</span>
            <span
              className={`movie-status ${
                movie.watched ? "watched" : "unwatched"
              }`}
            >
              {movie.watched ? "Watched" : "Unwatched"}
            </span>
          </div>

          <div>
            <button onClick={() => toggleWatched(movie.id)}>Toggle</button>
            <button onClick={() => deleteMovie(movie.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
