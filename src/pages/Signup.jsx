import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Signup({ setToken }) {
  const [formData, setFormData] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    phone: "",
    password: "",
  });

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!acceptTerms) {
      alert("Please accept Terms & Conditions");
      return;
    }

    setLoading(true);

    try {
      const res = await API.post("/auth/signup", {
        ...formData,
        age: Number(formData.age),
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (setToken) {
        setToken(res.data.token);
      }

      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-6">
      <form
        className="w-full max-w-md bg-white/80 p-8 rounded-2xl shadow-lg border border-gray-200 backdrop-blur-sm"
        onSubmit={submit}
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-cyan-950 mb-4">
          Create Your Account
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Join our library and explore thousands of books!
        </p>

        {/* Inputs */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="place"
          placeholder="Place"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.place}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email address"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="education"
          placeholder="Education"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.education}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          className="w-full mb-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {/* Terms & Conditions */}
        <label className="flex items-start gap-2 mb-6 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-1 accent-green-700"
          />
          <span>
            I agree to the{" "}
            <span className="text-green-700 font-medium cursor-pointer hover:underline">
              Terms & Conditions
            </span>
          </span>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !acceptTerms}
          className="w-full py-3 bg-blue-950 hover:bg-green-800 disabled:opacity-50 text-white font-semibold rounded-lg transition shadow-md"
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}
