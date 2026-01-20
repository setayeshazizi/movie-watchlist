import React from "react";

export default function AddMovieForm({ title, setTitle, genre, setGenre, addMovie }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    addMovie();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Movie title" required />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
      </select>
      <button type="submit">Add Movie</button>
    </form>
  );
}