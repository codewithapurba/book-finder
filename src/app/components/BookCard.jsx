import React from "react";

const BookCard = ({ book, onSelect, onFavorite, isFavorite }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      {book.cover_i ? (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
          alt={book.title}
          className="w-full h-48 object-cover rounded"
        />
      ) : (
        <div className="w-full h-48 bg-gray-300 flex items-center justify-center rounded">
          No Image
        </div>
      )}
      <h3 className="mt-2 font-bold">{book.title}</h3>
      <p className="text-sm text-gray-600">
        {book.author_name?.join(", ") || "Unknown Author"}
      </p>
      <div className="flex justify-between mt-2">
        <button
          onClick={() => onSelect(book)}
          className="text-blue-500 hover:underline"
        >
          Details
        </button>
        <button
          onClick={() => onFavorite(book)}
          className={`${
            isFavorite ? "text-red-500" : "text-gray-500"
          } hover:underline`}
        >
          {isFavorite ? "★ Favorite" : "☆ Add"}
        </button>
      </div>
    </div>
  );
};

export default BookCard;
