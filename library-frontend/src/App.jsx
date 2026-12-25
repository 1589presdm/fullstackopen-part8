import { useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import LoginForm from "./components/Login";
import Notify from "./components/Notify";
import Recommend from "./components/Recommend";
import {
  useApolloClient,
  useQuery,
  useSubscription,
} from "@apollo/client/react";
import { ALL_AUTHORS, ALL_BOOKS, ME, BOOK_ADDED } from "./queries";

const App = () => {
  const [token, setToken] = useState(null);
  const [page, setPage] = useState("authors");
  const [errorMessage, setErrorMessage] = useState(null);
  const authors = useQuery(ALL_AUTHORS);
  const books = useQuery(ALL_BOOKS);
  const genres = useQuery(ME, {
    skip: !token,
  });
  const client = useApolloClient();

  useSubscription(BOOK_ADDED, {
    onData: ({ data }) => {
      const book = data.data?.bookAdded;

      if (book) {
        window.alert(`new book added ${book.title}`);

        client.refetchQueries({
          include: [ALL_BOOKS],
        });
      }
    },
  });

  if (authors.loading) {
    return <div>loading authors...</div>;
  }

  if (books.loading) {
    return <div>loading books...</div>;
  }

  const onLogin = (token) => {
    setToken(token);
    setPage("authors");
  };

  const onLogout = () => {
    setToken(null);
    localStorage.clear();
    client.resetStore();
  };

  const notify = (message) => {
    setErrorMessage(message);
    setTimeout(() => {
      setErrorMessage(null);
    }, 10000);
  };

  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        {token && <button onClick={() => setPage("add")}>add book</button>}
        {!token && <button onClick={() => setPage("login")}>login</button>}
        {token && (
          <button onClick={() => setPage("recommend")}>recommend</button>
        )}
        {token && <button onClick={onLogout}>logout</button>}
      </div>

      <Notify errorMessage={errorMessage} />

      <Authors
        show={page === "authors"}
        authors={authors.data.allAuthors}
        isLoggedIn={Boolean(token)}
      />

      <Books show={page === "books"} books={books.data.allBooks} />

      <NewBook show={page === "add"} />

      <LoginForm show={page === "login"} setToken={onLogin} setError={notify} />

      <Recommend
        show={page === "recommend"}
        favoriteGenre={genres.data?.me?.favoriteGenre}
        books={books.data.allBooks}
      />
    </div>
  );
};

export default App;
