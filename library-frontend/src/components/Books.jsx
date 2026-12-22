import { useState } from "react";

const Books = ({ show, books }) => {
  const [genre, setGenre] = useState(null);

  if (!show) {
    return null;
  }

  const allGenres = [...new Set(books.flatMap((book) => book.genres))];
  const filteredBooks = books.filter(
    (book) => genre === null || book.genres.includes(genre),
  );

  return (
    <div>
      <h2>books</h2>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {filteredBooks.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author.name}</td>
              <td>{book.published}</td>
            </tr>
          ))}
          {allGenres.map((genre) => (
            <button key={genre} onClick={() => setGenre(genre)}>
              {genre}
            </button>
          ))}
          <button onClick={() => setGenre(null)}>all genres</button>
        </tbody>
      </table>
    </div>
  );
};

export default Books;
