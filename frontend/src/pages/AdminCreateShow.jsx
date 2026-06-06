import { useState } from "react";
import { createShow } from "../api/AdminApi";
import { useNavigate } from "react-router-dom";

const AdminCreateShow = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    time: "",
    totalSeats: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const payload = {
      ...form,
      totalSeats: Number(form.totalSeats),
    };

    const res = await createShow(payload);

    alert("Show Created Successfully 🎬");

    setForm({
      title: "",
      time: "",
      totalSeats: "",
    });

    navigate("/admin"); // ya navigate("/")

    console.log(res.data);
  } catch (error) {
    console.log(error);
    alert(
      error?.response?.data?.message ||
      "Error creating show"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">

      <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-md shadow-xl">

        <h1 className="text-3xl font-bold mb-6 text-center">
          🎬 Create New Show
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <label className="text-sm text-gray-400">
              Movie Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 text-white outline-none"
              placeholder="Batman, Avengers..."
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="text-sm text-gray-400">
              Show Time
            </label>
            <input
              type="datetime-local"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 text-white outline-none"
              required
            />
          </div>

          {/* Seats */}
          <div>
            <label className="text-sm text-gray-400">
              Total Seats
            </label>
            <input
              type="number"
              name="totalSeats"
              value={form.totalSeats}
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 text-white outline-none"
              placeholder="100"
              min="1"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-bold"
          >
            {loading ? "Creating..." : "Create Show"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AdminCreateShow;