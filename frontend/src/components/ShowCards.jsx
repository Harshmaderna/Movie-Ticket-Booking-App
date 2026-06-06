import { useNavigate } from "react-router-dom";

const ShowCard = ({ show }) => {
  const navigate = useNavigate();

  const posters = [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1",
    "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
  ];

  const poster =
    posters[show.id % posters.length];

  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300">

      <img
        src={poster}
        alt={show.title}
        className="h-64 w-full object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl text-white font-bold">
          {show.title}
        </h2>

        <p className="text-gray-400 mt-2">
          🎥 {new Date(show.time).toLocaleString()}
        </p>

        <div className="mt-4 flex justify-between">
          <span className="text-green-400">
            Seats: {show.availableSeats}
          </span>

          <span className="text-yellow-400">
            ⭐ 4.5
          </span>
        </div>

        <button
          onClick={() =>
            navigate(`/show/${show.id}`)
          }
          className="w-full mt-5 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold"
        >
          Book Tickets
        </button>
      </div>
    </div>
  );
};

export default ShowCard;