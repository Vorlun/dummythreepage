import axios from "axios";
import React, { useEffect, useState } from "react";
import { Atom } from "react-loading-indicators";
import { useNavigate } from "react-router-dom";

const User = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/users");
        setUsers(data.users);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Atom color="#3155cc" size="large" text="" textColor="" />
      </div>
    );

  if (error)
    return <p className="text-center mt-10 text-red-500">Error: {error}</p>;

  return (
    <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {users.map((user) => (
        <div key={user.id} className="border rounded-xl bg-white shadow-md">
          <img
            src={user.image}
            alt={user.firstName}
            className="w-full h-48 object-cover rounded-t-xl"
          />

          <div className="p-4">
            <h2 className="font-semibold text-lg text-gray-800">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-sm text-gray-500 mb-2">@{user.username}</p>

            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-600 mb-3">{user.phone}</p>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm bg-green-100 text-green-600 px-2 py-1 rounded-lg">
                Age: {user.age}
              </span>
              <span className="text-sm bg-purple-100 text-purple-600 px-2 py-1 rounded-lg">
                {user.gender}
              </span>
            </div>

            <p className="text-sm text-gray-700 mb-3">
              {user.address.city}, {user.address.country}
            </p>

            <button
              onClick={() => navigate(`/user/${user.id}`)}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              View Profile
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default User;
