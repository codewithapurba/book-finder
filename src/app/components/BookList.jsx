import React from "react";
import BookCard from "./BookCard";

const BookList = ({ books, onSelect, onFavorite, favorites }) => {
  if (books.length === 0) {
    return <p className="text-center mt-6 text-gray-600">No books found.</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          onSelect={onSelect}
          onFavorite={onFavorite}
          isFavorite={favorites.some((fav) => fav.key === book.key)}
        />
      ))}
    </div>
  );
};

export default BookList;
