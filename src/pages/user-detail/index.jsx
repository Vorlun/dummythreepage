import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Atom } from "react-loading-indicators";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`https://dummyjson.com/users/${id}`);
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Atom color="#3155cc" size="large" text="" textColor="" />
      </div>
    );

  if (error)
    return <p className="text-center mt-10 text-red-500">Error: {error}</p>;

  if (!user) return null;

  return (
    <div className="container mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-200 px-4 py-2 rounded-lg"
      >
       Back
      </button>

      <div className="bg-white rounded-2xl p-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-6">
          <img
            src={user.image}
            alt={user.firstName}
            className="w-32 h-32 object-cover rounded-full border"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-gray-600">@{user.username}</p>
            <p className="text-gray-500">{user.email}</p>
            <p className="text-gray-500">{user.phone}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Personal Info</h3>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
            <p>Birth Date: {user.birthDate}</p>
            <p>Eye Color: {user.eyeColor}</p>
            <p>Height: {user.height} cm</p>
            <p>Weight: {user.weight} kg</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Address</h3>
            <p>{user.address.address}</p>
            <p>
              {user.address.city}, {user.address.state}
            </p>
            <p>{user.address.country}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Company</h3>
            <p>{user.company.name}</p>
            <p>{user.company.department}</p>
            <p>{user.company.title}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Education</h3>
            <p>{user.university}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Bank</h3>
            <p>{user.bank.cardType}</p>
            <p>{user.bank.cardNumber}</p>
            <p>Expires: {user.bank.cardExpire}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold">Crypto</h3>
            <p>{user.crypto.coin}</p>
            <p>{user.crypto.wallet}</p>
            <p>{user.crypto.network}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
