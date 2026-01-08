import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const loadBook = async () => {
    const res = await API.get(`/books/${id}`);
    setBook(res.data);
  };

  useEffect(() => {
    loadBook();
  }, [id]);

  /* ===== LIKE BOOK ===== */
  const likeBook = async () => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const res = await API.post(`/books/like/${id}`);
      // res.data.likes is a number (count)
      setBook(prev => ({
        ...prev,
        likes: Array(res.data.likes).fill("x"), // only for rendering count
      }));
    } catch (err) {
      alert(err.response?.data?.message || "Like failed");
    }
  };

  /* ===== ADD COMMENT ===== */
  const addComment = async () => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (!commentText.trim()) return;

    try {
      const res = await API.post(`/books/comment/${id}`, { text: commentText });
      setBook(prev => ({ ...prev, comments: res.data }));
      setCommentText("");
    } catch (err) {
      alert(err.response?.data?.message || "Comment failed");
    }
  };

  /* ===== RENT BOOK ===== */
  const rentBook = async () => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    setLoading(true);
    await API.post(`/rentals/rent/${id}`);
    await loadBook();
    setLoading(false);
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
      <img src={book.image} alt={book.title} className="w-full h-64 object-cover rounded mb-4" />

      <h2 className="text-3xl font-bold">{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Year: {book.year}</p>
      <p>ISBN: {book.isbn}</p>

      <p className="mt-2 font-semibold">👍 Likes: {book.likes.length}</p>

      <div className="flex gap-2 mt-3">
        <button onClick={likeBook} className="bg-blue-600 text-white px-4 py-2 rounded">Like</button>
        {book.available && (
          <button onClick={rentBook} disabled={loading} className="bg-amber-800 text-white px-4 py-2 rounded">
            {loading ? "Renting..." : "Rent"}
          </button>
        )}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Comments</h3>

        {book.comments.map((c, i) => (
          <div key={i} className="border p-2 rounded mb-2">
            <p>{c.text}</p>
            <small>- {c.user?.name}</small>
          </div>
        ))}

        <div className="flex gap-2 mt-2">
          <input
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            className="flex-1 border p-2 rounded"
            placeholder="Write a comment..."
          />
          <button onClick={addComment} className="bg-green-600 text-white px-4 py-2 rounded">Comment</button>
        </div>
      </div>
    </div>
  );
}
