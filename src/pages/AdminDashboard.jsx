import { useEffect, useState } from "react";
import API from "../api/api";

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showAddBook, setShowAddBook] = useState(false);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    isbn: "",
    image: "",
  });

  // ================= LOAD BOOKS =================
  const loadBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Error loading books:", err);
      alert("Failed to load books");
    }
  };

  // ================= LOAD USERS =================
  const loadUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error loading users:", err);
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    loadBooks();
    loadUsers();
  }, []);

  // ================= TOGGLE BLOCK USER =================
  const toggleBlock = async (id) => {
    try {
      await API.put(`/admin/users/toggle-block/${id}`);
      loadUsers();
    } catch (err) {
      console.error("Error toggling user block:", err);
      alert("Failed to update user status");
    }
  };

  // ================= TOGGLE BOOK AVAILABILITY =================
  const toggleBookStatus = async (id) => {
    try {
      await API.put(`/admin/books/toggle/${id}`);
      loadBooks();
    } catch (err) {
      console.error("Error toggling book status:", err);
      alert("Failed to update book status");
    }
  };

  // ================= ADD NEW BOOK =================
  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/books/add", newBook);
      setShowAddBook(false);
      setNewBook({
        title: "",
        author: "",
        genre: "",
        year: "",
        isbn: "",
        image: "",
      });
      loadBooks();
      alert("Book added successfully!");
    } catch (err) {
      console.error("Error adding book:", err);
      alert(err.response?.data?.message || "Failed to add book");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700">Admin Dashboard</h2>

      {/* ================= USERS SECTION ================= */}
      <section className="mb-12">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Users Management</h3>
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full table-auto border-collapse">
            <thead className="bg-indigo-200 text-gray-800">
              <tr>
                <th className="border p-3 text-left">Name</th>
                <th className="border p-3 text-left">Email</th>
                <th className="border p-3 text-left">Role</th>
                <th className="border p-3 text-left">Status</th>
                <th className="border p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-100">
                  <td className="border p-3">{u.name}</td>
                  <td className="border p-3">{u.email}</td>
                  <td className="border p-3 capitalize">{u.role}</td>
                  <td className="border p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-white text-sm ${
                        u.blocked ? "bg-red-600" : "bg-green-600"
                      }`}
                    >
                      {u.blocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="border p-3">
                    <button
                      onClick={() => toggleBlock(u._id)}
                      className={`px-4 py-1 rounded-md text-white font-medium transition-colors duration-200 ${
                        u.blocked ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      {u.blocked ? "Unblock" : "Block"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= BOOKS SECTION ================= */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-semibold text-gray-800">Books Management</h3>
          <button
            onClick={() => setShowAddBook(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            + Add Book
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((b) => (
            <div
              key={b._id}
              className="bg-white p-4 rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition"
            >
              <div>
                <img src={b.image} alt={b.title} className="w-full h-40 object-cover rounded mb-2" />
                <h4 className="font-semibold text-lg mb-1">{b.title}</h4>
                <p className="text-gray-600">Author: {b.author}</p>
                <p className="text-gray-600">Genre: {b.genre}</p>
                <p className="text-gray-600">Year: {b.year}</p>
                <p className="text-gray-600 mb-2">ISBN: {b.isbn}</p>
                <p>
                  Status:{" "}
                  <span className={`font-medium ${b.available ? "text-green-600" : "text-red-600"}`}>
                    {b.available ? "Available" : "Rented"}
                  </span>
                </p>
              </div>
              <button
                onClick={() => toggleBookStatus(b._id)}
                className="mt-4 bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-colors duration-200"
              >
                Toggle Status
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ADD BOOK MODAL ================= */}
      {showAddBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form
            onSubmit={handleAddBook}
            className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg relative"
          >
            <h3 className="text-xl font-semibold mb-4">Add New Book</h3>
            <input
              type="text"
              placeholder="Title"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.title}
              onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Author"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.author}
              onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Genre"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.genre}
              onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Year"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.year}
              onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.isbn}
              onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              className="w-full mb-3 p-2 border rounded"
              value={newBook.image}
              onChange={(e) => setNewBook({ ...newBook, image: e.target.value })}
              required
            />

            <div className="flex justify-end gap-2 mt-3">
              <button
                type="button"
                onClick={() => setShowAddBook(false)}
                className="px-4 py-2 rounded bg-gray-400 text-white hover:bg-gray-500 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 transition"
              >
                Add Book
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
