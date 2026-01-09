import { useEffect, useState } from "react";
import API from "../api/api";

export default function Rentals() {
  const [rentals, setRentals] = useState([]);

  const loadRentals = async () => {
    try {
      const res = await API.get("/rentals/my");
      setRentals(res.data);
    } catch (err) {
      console.error("Failed to load rentals:", err);
    }
  };

  useEffect(() => {
    loadRentals();
  }, []);

  const returnBook = async (id) => {
    try {
      await API.put(`/rentals/return/${id}`);
      loadRentals();
    } catch (err) {
      console.error("Return failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-50 p-6">
      {/* Page Title */}
      <h2 className="text-3xl font-bold text-blue-950 mb-10 text-center">
        My Rented Books
      </h2>

      {/* Empty State */}
      {rentals.length === 0 && (
        <p className="text-center text-blue-900/70 mt-12 text-lg">
          You have no rented books.
        </p>
      )}

      {/* Rentals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {rentals.map((r) => (
          r.book ? (
            <div
              key={r._id}
              className="group bg-white rounded-3xl shadow-lg border border-blue-100 
                         hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Card Header */}
              <div className="px-6 pt-6 pb-4 border-b border-blue-100">
                <h3 className="font-semibold text-xl text-blue-950 line-clamp-2">
                  {r.book.title}
                </h3>
                <p className="text-sm text-blue-900 mt-1">
                  by <span className="font-medium">{r.book.author}</span>
                </p>
              </div>

              {/* Card Body */}
              <div className="px-6 py-4">
                <p className="text-blue-900 text-sm mb-1">
                  <span className="font-medium">Rented On:</span>{" "}
                  {new Date(r.rentedAt).toLocaleDateString()}
                </p>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6">
                <button
                  onClick={() => returnBook(r._id)}
                  className="w-full bg-blue-950 hover:bg-blue-900 text-yellow-50 
                             py-2.5 rounded-xl font-semibold transition duration-300"
                >
                  Return Book
                </button>
              </div>
            </div>
          ) : (
            // Fallback card for rentals with missing books
            <div
              key={r._id}
              className="bg-red-100 rounded-3xl shadow-lg border border-red-200 
                         px-6 py-8 text-center text-red-800 font-medium"
            >
              <p>Book removed from library</p>
              <button
                onClick={() => returnBook(r._id)}
                className="mt-4 w-full bg-red-600 hover:bg-red-500 text-yellow-50 
                           py-2.5 rounded-xl font-semibold transition duration-300"
              >
                Mark as Returned
              </button>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
