"use client"
import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import BookModal from "./components/BookModal";
import Favorites from "./components/Favorites";
import { searchBooks } from "./services/api";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const handleSearch = async (title) => {
    const results = await searchBooks(title);
    setBooks(results);
  };

  const toggleFavorite = (book) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.key === book.key)
        ? prev.filter((fav) => fav.key !== book.key)
        : [...prev, book]
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Header />
      <div className="container mx-auto p-4">
        <SearchBar onSearch={handleSearch} />
        <Favorites favorites={favorites} onSelect={setSelectedBook} />
        <BookList
          books={books}
          onSelect={setSelectedBook}
          onFavorite={toggleFavorite}
          favorites={favorites}
        />
      </div>

      {selectedBook && (
        <BookModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}

export default App;
