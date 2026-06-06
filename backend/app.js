import express from "express";
import dotenv from "dotenv";
import { sequelize } from "./config/db.js";
import cors from "cors";
import adminRoutes from "./routes/adminRoutes.js";
import { limiter } from "./middleware/rateLimiter.js";
import paymentRouter from "./routes/paymentRoute.js";
import { connectRedis } from "./config/redis.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(limiter);
app.use("/api/admin", adminRoutes);
app.use("/payment", paymentRouter)

const dbConnect = async () => {
  try {
    await sequelize.authenticate(); 
    await sequelize.sync();

    console.log("database connected successfully");
    // connect redis
    await connectRedis();

  } catch (error) {
    console.log("unable to connect database", error.message);
  }
  app.get("/", (req, res) => {
    res.send("welcome to ticket booking app");
  });
  app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
  });
};

dbConnect();
