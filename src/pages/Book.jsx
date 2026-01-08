import { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    API.get("/books").then(res => setBooks(res.data));
  }, []);

  const like = async (id) => {
    await API.post(`/books/like/${id}`);
    setBooks(prev => prev.map(b => b._id === id ? { ...b, likes: (b.likes || 0) + 1 } : b));
  };

  const comment = (id) => {
    alert(`Comment feature coming soon for book ID: ${id}`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center text-amber-900">All Books</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {books.map(b => (
          <div
            key={b._id}
            className="bg-white border-2 border-amber-900 shadow-lg rounded-lg overflow-hidden flex flex-col"
          >
            <Link to={`/books/${b._id}`}>
              <img
                src={b.image}
                alt={b.title}
                className="h-60 w-full object-cover hover:opacity-90 transition"
              />
            </Link>

            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-semibold text-lg mb-2 text-amber-900">{b.title}</h3>
              <p className="text-gray-600 mb-2">{b.author}</p>

              {/* Buttons + Availability */}
              <div className="mt-auto flex flex-wrap gap-2 justify-between items-center">
                {/* Like Button */}
                <button
                  onClick={() => like(b._id)}
                  className="flex items-center gap-1 bg-amber-900 text-white px-3 py-1 rounded hover:bg-amber-800 transition"
                >
                  ❤️ {b.likes || 0}
                </button>

                {/* Comment Button */}
                <button
                  onClick={() => comment(b._id)}
                  className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-900 px-3 py-1 rounded hover:bg-amber-200 transition"
                >
                  💬 Comment
                </button>

                {/* Availability */}
                <span className={`font-semibold ${b.available ? "text-green-600" : "text-red-600"}`}>
                  {b.available ? "Available" : "Rented"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
