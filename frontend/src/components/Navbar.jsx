import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white">
      <Link to="/">
        <h1 className="text-2xl font-bold">🎬 Movie Booking</h1>
      </Link>

      <Link
        to="/admin"
        className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
      >
        Admin Panel
      </Link>
    </nav>
  );
};

export default Navbar;