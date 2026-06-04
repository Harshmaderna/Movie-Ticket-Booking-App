import Show from "../model/showModel.js";
import { sequelize } from "../config/db.js";
import { razorpay } from "../config/razorpay.js";
import crypto from "crypto";
import Booking from "../model/showBookModel.js";

export const createOrder = async (req, res) => {
  try {
    const { amount, bookingId } = req.body;
    if (!amount || !bookingId) {
      return res.status(400).json({ success: false, message: "Invalid Input" });
    }
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${bookingId}`,
    };
    const order = await razorpay.orders.create(options);
    return res.status(200).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "order creation failed",   
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
    } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // payment verified booking confirmed
    const booking = await Booking.findByPk(bookingId);
    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Bokking not found" });
    }

    booking.status = "CONFIRMED";
    booking.expiresAt = null;
    await booking.save();
    return res
      .status(200)
      .json({
        success: true,
        message: "payment successfull booking confirmed",
      });
  } catch (error) {
    console.log(error.message);
    return res
      .status(500)
      .json({ success: false, message: "Payment verification failed" });
  }
};


export const paymentFailed = async (req, res) => {

  const t = await sequelize.transaction();

  try {

    const { bookingId } = req.body;

    if (!bookingId) {

      await t.rollback();

      return res.status(400).json({
        success: false,
        message: "Booking ID required",
      });
    }

    const booking = await Booking.findByPk(
      bookingId,
      {
        transaction: t,
        lock: t.LOCK.UPDATE,
      }
    );

    if (!booking) {

      await t.rollback();

      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status !== "PENDING") {

      await t.rollback();

      return res.status(400).json({
        success: false,
        message: "Booking already processed",
      });
    }

    const show = await Show.findByPk(
      booking.showId,
      {
        transaction: t,
        lock: t.LOCK.UPDATE,
      }
    );

    if (!show) {

      await t.rollback();

      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }

    // RESTORE SEATS
    show.availableSeats += booking.seats;

    await show.save({ transaction: t });

    booking.status = "FAILED";

    await booking.save({ transaction: t });

    await t.commit();

    return res.status(200).json({
      success: true,
      message: "Payment failed seats restored",
    });

  } catch (error) {

    await t.rollback();

    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};