import { Link, useLocation } from "react-router-dom";

const BookingSuccess = () => {
    const { state } = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-4">
          ✅ Booking Successful
        </h1>

        <p className="text-gray-600 mb-2">
           Movie: {state?.title}
        </p>
        <p className="text-gray-600 mb-6">
             Seats: {state?.seats?.join(", ")}
        </p>

        <Link
          to="/"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
};

export default BookingSuccess;