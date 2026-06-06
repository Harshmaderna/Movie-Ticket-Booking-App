import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ShowDetails from "../pages/ShowSetails";
import BookingSuccess from "../pages/BookingSuccess";
import AdminDashboard from "../pages/AdminDashboard";
import AdminCreateShow from "../pages/AdminCreateShow";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/show/:id" element={<ShowDetails />} />
      <Route path="/success" element={<BookingSuccess />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/create" element={<AdminCreateShow />} />
    </Routes>
  );
};

export default AppRoutes;
