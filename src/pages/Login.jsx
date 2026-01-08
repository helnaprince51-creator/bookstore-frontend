import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      // ✅ Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // ✅ VERY IMPORTANT: attach token to axios immediately
      API.defaults.headers.common["Authorization"] =
        `Bearer ${res.data.token}`;

      setToken(res.data.token);

      navigate(res.data.role === "admin" ? "/admin" : "/home");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR76qcl9lpQbx-chr6YCinrqO6mmIkuF5ewwg&s')",
      }}
    >
      <div className="absolute inset-0 bg-blue-950/70"></div>

      <form
        onSubmit={submit}
        className="relative w-full max-w-md bg-yellow-50/95 p-10 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center mb-8">
          Library Login
        </h2>

        <input
          type="email"
          placeholder="Email address"
          className="w-full mb-5 px-4 py-3 rounded-xl border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 px-4 py-3 rounded-xl border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-blue-950 text-white py-3 rounded-xl">
          Login
        </button>

        <p className="text-sm text-center mt-6">
          No account? <Link to="/signup" className="font-semibold">Signup</Link>
        </p>
      </form>
    </div>
  );
}
