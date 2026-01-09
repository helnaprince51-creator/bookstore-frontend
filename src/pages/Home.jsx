import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rentingId, setRentingId] = useState(null);

  /* ================= LOAD BOOKS ================= */
  const loadBooks = async () => {
    try {
      // ✅ CORRECT ENDPOINT (baseURL already has /api)
      const res = await API.get("/books");

      const booksData = Array.isArray(res.data) ? res.data : [];
      setBooks(booksData);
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

  /* ================= RENT BOOK ================= */
  const rentBook = async (id) => {
    try {
      setRentingId(id);
      await API.post(`/rentals/rent/${id}`);
      alert("Book rented successfully! 📚");
      loadBooks();
    } catch (err) {
      alert(err.response?.data?.message || "Rent failed");
    } finally {
      setRentingId(null);
    }
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
        <p className="text-slate-800 text-xl font-semibold animate-pulse">
          Loading books...
        </p>
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
            📚 Our Library
          </h1>
          <p className="text-2xl font-bold text-slate-800">
            Discover Your Next Favorite Book
          </p>
        </div>

        {/* BOOK GRID */}
        <div className="grid grid-cols-5 gap-4 px-2">
          {books.map((book) => (
            <div
              key={book._id}
              className="group w-full h-[400px] bg-white shadow-2xl rounded-3xl border border-gray-200 hover:-translate-y-2 transition"
            >
              {/* IMAGE */}
              <Link to={`/books/${book._id}`}>
                <img
                  src={
                    book.image ||
                    "https://images.unsplash.com/photo-1544947950-fa07a98d237f"
                  }
                  alt={book.title}
                  className="w-full h-[55%] object-cover rounded-t-3xl"
                />
              </Link>

              {/* CONTENT */}
              <div className="p-5 flex flex-col justify-between h-[45%]">
                <div>
                  <h3 className="font-bold text-xl">{book.title}</h3>
                  <p className="text-gray-600">{book.author}</p>
                </div>

                {book.available ? (
                  <button
                    onClick={() => rentBook(book._id)}
                    disabled={rentingId === book._id}
                    className="bg-indigo-600 text-white py-3 rounded-xl font-bold disabled:opacity-50"
                  >
                    {rentingId === book._id ? "RENTING..." : "RENT NOW"}
                  </button>
                ) : (
                  <div className="text-center text-red-500 font-bold">
                    RENTED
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
