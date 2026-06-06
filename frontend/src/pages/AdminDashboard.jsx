import { useEffect, useState } from "react";
import { getShows, deleteShow } from "../api/AdminApi.jsx";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [shows, setShows] = useState([]);

  const fetchShows = async () => {
    const res = await getShows();
    setShows(res.data.data);
  };

  useEffect(() => {
    fetchShows();
  }, []);

  const handleDelete = async (id) => {
    await deleteShow(id);
    fetchShows();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>

        <Link
          to="/admin/create"
          className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg font-semibold"
        >
          + Create Show
        </Link>
      </div>

      {/* STATS BAR */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900 p-4 rounded-lg">
          <p className="text-gray-400">Total Shows</p>
          <h2 className="text-2xl font-bold">
            {shows.length}
          </h2>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg">
          <p className="text-gray-400">Active Shows</p>
          <h2 className="text-2xl font-bold">
            {shows.filter(s => s.availableSeats > 0).length}
          </h2>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg">
          <p className="text-gray-400">Total Seats</p>
          <h2 className="text-2xl font-bold">
            {shows.reduce(
              (acc, s) => acc + s.totalSeats,
              0
            )}
          </h2>
        </div>
      </div>

      {/* SHOW CARDS */}
      <div className="grid gap-4">
        {shows.map((show) => (
          <div
            key={show.id}
            className="bg-slate-900 p-5 rounded-xl flex justify-between items-center hover:bg-slate-800 transition"
          >
            <div>
              <h2 className="text-xl font-bold">
                {show.title}
              </h2>

              <p className="text-gray-400">
                🪑 Seats: {show.availableSeats}/
                {show.totalSeats}
              </p>

              <p className="text-gray-500 text-sm">
                🎬 Show ID: {show.id}
              </p>
            </div>

            <div className="flex gap-3">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
                Edit
              </button>

              <button
                onClick={() => handleDelete(show.id)}
                className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;