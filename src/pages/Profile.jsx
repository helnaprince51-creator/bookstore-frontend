import { useEffect, useState } from "react";
import API from "../api/api";

export default function Profile() {
  const [user, setUser] = useState({});
  const [rentedCount, setRentedCount] = useState(0);
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    API.get("/user/profile").then((res) => {
      setUser(res.data.user);
      setRentedCount(res.data.rentedCount);
    });
  }, []);

  const update = async () => {
    const res = await API.put("/user/profile", user);
    setUser(res.data);
    setEdit(false);
  };

  return (
    <div className="min-h-screen bg-yellow-50 flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
        {/* Title */}
        <h2 className="text-3xl font-bold text-blue-950 mb-6 text-center">
          My Profile
        </h2>

        {/* Rented Count */}
        <p className="mb-6 text-blue-900 text-center">
          <span className="font-semibold">Books Rented:</span>{" "}
          <span className="text-blue-950 font-bold">{rentedCount}</span>
        </p>

        {/* Profile Fields */}
        {["name", "email", "phone", "place", "education"].map((f) => (
          <input
            key={f}
            className={`w-full p-3 mb-3 rounded-lg border transition 
              ${
                edit
                  ? "border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  : "border-gray-200 bg-gray-100 text-gray-600 cursor-not-allowed"
              }`}
            disabled={!edit}
            value={user[f] || ""}
            placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
            onChange={(e) =>
              setUser({ ...user, [f]: e.target.value })
            }
          />
        ))}

        {/* Action Buttons */}
        {!edit ? (
          <button
            onClick={() => setEdit(true)}
            className="w-full mt-4 bg-blue-950 hover:bg-blue-900 text-yellow-50 py-3 rounded-lg font-semibold transition duration-300"
          >
            Edit Profile
          </button>
        ) : (
          <button
            onClick={update}
            className="w-full mt-4 bg-blue-900 hover:bg-blue-800 text-yellow-50 py-3 rounded-lg font-semibold transition duration-300"
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
}
