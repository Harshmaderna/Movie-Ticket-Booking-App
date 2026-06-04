import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize("Booking-tickets",
    process.env.root,
    process.env.password,
     {
  host: process.env.host,
  dialect: process.env.dialect,
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
testConnection();

export { sequelize, testConnection };
