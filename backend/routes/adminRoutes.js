import express from "express";
import {
    bookSeat,
  createShow,
  deleteShow,
  getBookedSeats,
  getShow,
  getShowById,
  updateShow,
} from "../controllers/showControllers.js";

const router = express.Router();

router.post("/create-show", createShow);
router.get("/get-show", getShow);
router.get("/get-show/:id", getShowById);
router.put("/update-show/:id", updateShow);
router.delete("/delete-show/:id", deleteShow);
router.post("/book-seat", bookSeat)
router.get("/booked-seats/:showId", getBookedSeats)

export default router;
