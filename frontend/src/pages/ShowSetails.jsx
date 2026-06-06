import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getShowById, bookSeat, getBookedSeats } from "../api/AdminApi";
import SeatGrid from "../components/SeatGrid";

const ShowDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const fetchShow = async () => {
    try {
      const res = await getShowById(id);

      console.log(res.data);

      setShow(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookedSeats = async () => {
    try {
      const res = await getBookedSeats(id);
  console.log("BOOKED SEATS =>", res.data);
      setBookedSeats(res.data.bookedSeats);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchShow();
    fetchBookedSeats();
  }, [id]);

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }
    try {
      setBooking(true);

      const payload = {
        showId: Number(id),
        seats: selectedSeats.length,
        selectedSeats,
      };

      const res = await bookSeat(payload);

      console.log(res.data);
      await fetchBookedSeats();

      navigate("/success", {
        state: {
          title: show.title,
          seats: selectedSeats,
        },
      });
    } catch (error) {
      console.log(error);

      alert(error?.response?.data?.message || "Booking Failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!show) {
    return <div className="p-10 text-center">Show Not Found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto p-6">
        {/* Movie Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold">{show.title}</h1>

          <p className="text-gray-400 mt-3">⭐ 4.5 • Action • 2h 30m</p>

          <p className="text-gray-400">
            {new Date(show.time).toLocaleString()}
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-900 rounded-2xl shadow-xl p-6">
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <p className="text-lg">
              Total Seats:
              <span className="font-bold ml-2">{show.totalSeats}</span>
            </p>

            <p className="text-lg text-green-400">
              Available Seats:
              <span className="font-bold ml-2">{show.availableSeats}</span>
            </p>
          </div>

          {/* Seat Selection */}
          <h2 className="text-2xl font-bold mt-8 mb-4">Select Your Seats</h2>

          <SeatGrid
            selectedSeats={selectedSeats}
            setSelectedSeats={setSelectedSeats}
            bookedSeats={bookedSeats}
          />

          {/* Selected Seats */}
          <div className="mt-6 text-center">
            <p className="text-lg">Selected Seats:</p>

            <p className="text-green-400 font-bold mt-2">
              {selectedSeats.length
                ? selectedSeats.join(", ")
                : "No Seat Selected"}
            </p>
          </div>

          {/* Booking Summary */}
          <div className="bg-slate-800 rounded-xl p-5 mt-8">
            <h3 className="text-2xl font-bold mb-4">Booking Summary</h3>

            <div className="space-y-2">
              <p>
                🎬 Movie:
                <span className="ml-2 font-semibold">{show.title}</span>
              </p>

              <p>
                🎟 Seats:
                <span className="ml-2 font-semibold">
                  {selectedSeats.length ? selectedSeats.join(", ") : "None"}
                </span>
              </p>

              <p>
                👥 Total Seats:
                <span className="ml-2 font-semibold">
                  {selectedSeats.length}
                </span>
              </p>

              <p className="text-green-400 text-xl font-bold">
                ₹ {selectedSeats.length * 200}
              </p>
            </div>

            <button
              onClick={handleBooking}
              disabled={booking}
              className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold text-lg transition"
            >
              {booking ? "Processing..." : "Proceed To Pay"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowDetails;
