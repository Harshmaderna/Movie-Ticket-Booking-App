import { useEffect, useState } from "react";
import { getShows } from "../api/AdminApi";
import ShowCard from "../components/ShowCards";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Home = () => {
  const [shows, setShows] = useState([]);

  const fetchShows = async () => {
    try {
      const res = await getShows();
      setShows(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchShows();
  }, []);

  return (
    <>
      <div className="bg-gradient-to-r from-red-600 to-pink-600 py-8 ">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-bold">🎬 Movie Booking</h1>

            <p className="mt-2 text-lg text-white/90">
              Book your favorite movies instantly
            </p>
          </div>

          <Link to="/admin">
            <button class="btn btn-active btn-success text-lg">⚙️ Admin</button>
          </Link>
        </div>
      </div>

      {/* Movies */}
      <div className="max-w-7xl mx-auto px-5 py-10">
        <h2 className="text-3xl font-bold mb-8">Now Showing</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {shows.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
