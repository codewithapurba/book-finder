import React from "react";

const BookModal = ({ book, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg w-96 shadow-lg relative">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-600 hover:text-black"
      >
        ✖
      </button>
      <h2 className="text-xl font-bold">{book.title}</h2>
      <p className="text-gray-700">
        Author: {book.author_name?.join(", ") || "Unknown"}
      </p>
      <p>First published: {book.first_publish_year || "N/A"}</p>
    </div>
  </div>
);

export default BookModal;
