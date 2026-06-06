import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Booking = sequelize.define(
  "Booking",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    showId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    seats: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    selectedSeats: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },

    status: {
      type: DataTypes.ENUM(
        "PENDING",
        "CONFIRMED",
        "FAILED",
        "CANCELLED"
      ),
      defaultValue: "PENDING",
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  { timestamps: true }
);

export default Booking;