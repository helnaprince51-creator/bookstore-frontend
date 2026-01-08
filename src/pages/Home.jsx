import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rentingId, setRentingId] = useState(null);

  const loadBooks = async () => {
    try {
      const res = await API.get("/books");
      const booksData = Array.isArray(res.data) ? res.data : [];
      // SHUFFLE BOOKS
      const shuffledBooks = booksData.sort(() => Math.random() - 0.5);
      setBooks(shuffledBooks);
    } catch (err) {
      console.error("Failed to load books", err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const rentBook = async (id) => {
    try {
      setRentingId(id);
      await API.post(`/rentals/rent/${id}`);
      alert("Book rented successfully! 📚");
      loadBooks(); // Reload and reshuffle
    } catch (err) {
      alert(err.response?.data?.message || "Rent failed");
    } finally {
      setRentingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
        <p className="text-slate-800 text-xl font-semibold animate-pulse">Loading books...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* LIBRARY HEADING */}
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-6 drop-shadow-2xl leading-tight">
            📚 Our Library
          </h1>
          <div className="bg-gradient-to-r from-indigo-500/20 to-blue-500/20 border-4 border-indigo-200/50 rounded-3xl p-8 mx-8 backdrop-blur-sm shadow-2xl">
            <p className="text-2xl md:text-3xl font-bold text-slate-800 drop-shadow-lg mb-4 leading-relaxed">
              Discover Your Next Favorite Book
            </p>
            
          </div>
        </div>

        {/* Featured Collection Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-slate-700 bg-clip-text text-transparent mb-4 drop-shadow-lg">
            Featured Collection
          </h2>
         
        </div>

        {/* SHUFFLED BOOKS - 5 PER ROW */}
        <div className="grid grid-cols-5 gap-4 px-2">
          {books.map((book) => (
            <div 
              key={book._id} 
              className="group w-full h-[400px] bg-white shadow-2xl rounded-3xl border border-gray-200/60 hover:border-indigo-400/80 hover:shadow-3xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-2"
              style={{ minWidth: '200px' }}
            >
              {/* IMAGE SECTION */}
              <div className="w-full h-[55%] rounded-t-3xl overflow-hidden relative flex-shrink-0 bg-gray-100">
                <Link to={`/books/${book._id}`}>
                  <img
                    src={book.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=300&q=80"}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                {!book.available && (
                  <div className="absolute inset-0 bg-red-500/90 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white font-bold text-lg px-4 py-2 bg-red-600 rounded-xl shadow-2xl">RENTED</span>
                  </div>
                )}
              </div>

              {/* CONTENT SECTION */}
              <div className="p-5 flex flex-col h-[45%] justify-between bg-gradient-to-b from-white to-gray-50">
                {/* Title & Author */}
                <div className="mb-6">
                  <Link to={`/books/${book._id}`} className="hover:text-indigo-600 transition-all">
                    <h3 className="font-bold text-xl leading-tight line-clamp-2 mb-2 text-gray-900 shadow-sm group-hover:text-indigo-700">
                      {book.title}
                    </h3>
                  </Link>
                  <p className="text-gray-700 text-base font-semibold shadow-sm truncate">
                    {book.author}
                  </p>
                </div>

                {/* Status & Price */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-4 py-2 rounded-2xl font-bold text-sm shadow-lg ${
                    book.available 
                      ? "bg-green-500/90 text-white border-2 border-green-400" 
                      : "bg-red-500/90 text-white border-2 border-red-400"
                  }`}>
                    {book.available ? "AVAILABLE" : "RENTED"}
                  </span>
                  <span className="text-green-600 font-black text-2xl shadow-lg bg-white/80 px-3 py-2 rounded-2xl border-2 border-green-400/50">
                    ${book.price || "9.99"}
                  </span>
                </div>

                {/* RENT BUTTON */}
                {book.available ? (
                  <button
                    onClick={() => rentBook(book._id)}
                    disabled={rentingId === book._id}
                    className="w-full h-16 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-black text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:from-indigo-600 hover:to-blue-700 active:scale-95 transition-all duration-300 border-2 border-indigo-400/60 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-1"
                  >
                    {rentingId === book._id ? "RENTING..." : "RENT NOW"}
                  </button>
                ) : (
                  <div className="w-full h-16 bg-gray-200/60 rounded-3xl flex items-center justify-center">
                    <span className="text-gray-500 font-semibold text-lg">Not Available</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
