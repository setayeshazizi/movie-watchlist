import React, { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import FilterControls from "./components/FilterControls";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [filter, setFilter] = useState("All");

  const addMovie = () => {
    if (!title.trim()) return;

    setMovies([
      ...movies,
      {
        id: Date.now().toString(),
        title,
        genre,
        watched: false,
      },
    ]);

    setTitle("");
    setGenre("Action");
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = totalMovies - watchedCount;

  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  return (
    <div>
      <h1>Movie Watchlist</h1>

      <AddMovieForm
        title={title}
        setTitle={setTitle}
        genre={genre}
        setGenre={setGenre}
        addMovie={addMovie}
      />

      <FilterControls filter={filter} setFilter={setFilter} />

      
      <MovieList
        movies={filteredMovies}
        toggleWatched={toggleWatched}
        deleteMovie={deleteMovie}
      />

      <div className="summary">
        <p>Total: {totalMovies}</p>
        <p>Watched: {watchedCount}</p>
        <p>Unwatched: {unwatchedCount}</p>

        {watchedCount === totalMovies && totalMovies > 0 && (
          <p className="special-message">You watched everything!</p>
        )}
      </div>
    </div>
  );
}

export default App;