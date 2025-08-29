import React from "react";

const Favorites = ({ favorites, onSelect }) => {
  if (favorites.length === 0) return null;

  return (
    <div className="my-6">
      <h2 className="font-bold text-lg mb-2">⭐ Favorites</h2>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {favorites.map((book) => (
          <div
            key={book.key}
            onClick={() => onSelect(book)}
            className="cursor-pointer"
          >
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`}
                alt={book.title}
                className="w-20 h-28 object-cover rounded shadow"
              />
            ) : (
              <div className="w-20 h-28 bg-gray-300 flex items-center justify-center rounded">
                No Image
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
