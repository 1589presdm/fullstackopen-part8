import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { ALL_BOOKS } from "../queries";

const Books = ({ show, books }) => {
  const [genre, setGenre] = useState(null);
  const booksByGenre = useQuery(ALL_BOOKS, {
    variables: { genre },
  });
  const allGenres = [...new Set(books.flatMap((book) => book.genres))];

  if (!show) {
    return null;
  }

  if (booksByGenre.loading) {
    return <div>loading books...</div>;
  }

  const filteredBooks = booksByGenre.data.allBooks;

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
        </tbody>
      </table>
      <div>
        {allGenres.map((genre) => (
          <button
            key={genre}
            onClick={() => {
              setGenre(genre);
              booksByGenre.refetch({ genre });
            }}
          >
            {genre}
          </button>
        ))}
        <button
          onClick={() => {
            setGenre(null);
            booksByGenre.refetch({ genre: null });
          }}
        >
          all genres
        </button>
      </div>
    </div>
  );
};

export default Books;
