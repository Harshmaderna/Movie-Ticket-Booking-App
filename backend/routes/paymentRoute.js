import express from "express"
import { createOrder, paymentFailed, verifyPayment } from "../controllers/paymentController.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-order", createOrder);
paymentRouter.post("/verify-payment", verifyPayment)
paymentRouter.post("/payment-failed", paymentFailed)

export default paymentRouter;