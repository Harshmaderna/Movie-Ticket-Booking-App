import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/admin",
});

export const getShows = () => API.get("/get-show");

export const getShowById = (id) =>
  API.get(`/get-show/${id}`);

export const bookSeat = (data) =>
  API.post("/book-seat", data);

export const getBookedSeats = (showId) =>
  API.get(`/booked-seats/${showId}`);

export const deleteShow = async (id) => {
  return API.delete(`/delete-show/${id}`);
};

export const createShow = async (data) => {
  return API.post("/create-show", data);
};