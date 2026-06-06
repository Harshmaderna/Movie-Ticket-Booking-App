import { Op } from "sequelize";
import { redisClient } from "../config/redis.js";
import Show from "../model/showModel.js";
import { sequelize } from "../config/db.js";
import Booking from "../model/showBookModel.js";

export const createShow = async (req, res) => {
  try {
    const { title, time, totalSeats } = req.body;
    if (!title || !time || !totalSeats) {
      return res.status(400).json({
        success: false,
        message: "title, time and totalSeats are required",
      });
    }
    if (totalSeats <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "totalSeats must be greater than 0" });
    }
    const show = await Show.create({
      title,
      time,
      totalSeats,
      availableSeats: totalSeats,
    });
    await redisClient.flushAll();
    return res.status(200).json({
      success: true,
      message: "show created successfully",
      data: show,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getShow = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 10,
      search,
      startDate,
      endDate,
      sortBy = "time",
      order = "ASC",
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // CACHE KEY
    const cacheKey = `shows:${page}:${limit}:${search || ""}:${startDate || ""}:${endDate || ""}:${sortBy}:${order}`;

    // CHECK CACHE
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log("Serving from Redis cache");

      return res.status(200).json(JSON.parse(cachedData));
    }

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "page and limit must be greater than 0",
      });
    }

    const offset = (page - 1) * limit;

    let whereCondition = {};

    if (search) {
      whereCondition.title = {
        [Op.like]: `%${search}%`,
      };
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (isNaN(start) || isNaN(end)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date format",
        });
      }

      whereCondition.time = {
        [Op.between]: [start, end],
      };
    }

    const validSortFields = ["time", "title", "createdAt"];
    const validOrder = ["ASC", "DESC"];

    if (!validSortFields.includes(sortBy)) sortBy = "time";
    if (!validOrder.includes(order.toUpperCase())) order = "ASC";

    const { count, rows } = await Show.findAndCountAll({
      where: whereCondition,
      limit,
      offset,
      order: [[sortBy, order.toUpperCase()]],
    });

    const responseData = {
      success: true,
      meta: {
        totalRecords: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        limit,
      },
      data: rows,
    };

    // SAVE CACHE FOR 60 SEC
    await redisClient.setEx(cacheKey, 60, JSON.stringify(responseData));

    console.log("Serving from Database");

    return res.status(200).json(responseData);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

export const getShowById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid show ID",
      });
    }
    const show = await Show.findByPk(id);
    if (!show) {
      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }
    return res.status(200).json({ success: true, data: show });
  } catch (error) {
    console.error("GET SHOW BY ID ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateShow = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid show ID",
      });
    }
    const show = await Show.findByPk(id);
    if (!show) {
      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }
    const { title, time, totalSeats, availableSeats } = req.body;
    if (totalSeats && availableSeats > totalSeats) {
      return res.status(400).json({
        success: false,
        message: "Available seats cannot exceed total seats",
      });
    }

    await show.update({
      title: title ?? show.title,
      time: time ?? show.time,
      totalSeats: totalSeats ?? show.totalSeats,
      availableSeats: availableSeats ?? show.availableSeats,
    });
    await redisClient.flushAll();
    return res.status(200).json({
      success: true,
      message: "Show updated successfully",
      data: show,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const deleteShow = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid show ID",
      });
    }
    const show = await Show.findByPk(id);
    if (!show) {
      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }
    await show.destroy();
    await redisClient.flushAll();
    return res.status(200).json({
      success: true,
      message: "Show deleted successfully",
    });
  } catch (error) {
    console.error("DELETE SHOW ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const bookSeat = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { showId, seats, selectedSeats } = req.body;
    if (!showId || !seats || seats <= 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Invalid input",
      });
    }
    const show = await Show.findOne({
      where: { id: showId },
      transaction: t,
      lock: t.LOCK.UPDATE,
      skipLocked: false,
    });

    if (!show) {
      await t.rollback();
      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }

    if (show.availableSeats < seats) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Not enough seats available",
      });
    }

    show.availableSeats -= seats;
    await show.save({ transaction: t });

    const booking = await Booking.create(
      {
        showId,
        seats,
        selectedSeats,
        status: "PENDING",
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
      { transaction: t },
    );

    await t.commit();

    return res.status(200).json({
      success: true,
      message: "Seats booked successfully",
      data: {
        showId: show.id,
        remainingSeats: show.availableSeats,
      },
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


export const getBookedSeats = async (req, res) => {
  try {
    const { showId } = req.params;

    const bookings = await Booking.findAll({
      where: {
        showId,
        status: ["PENDING", "CONFIRMED"],
      },
    });

    const bookedSeats = bookings.flatMap((booking) => {
  try {
    return JSON.parse(booking.selectedSeats || "[]");
  } catch {
    return [];
  }
}); 
const uniqueSeats = [...new Set(bookedSeats)];


    return res.status(200).json({
      success: true,
      bookedSeats: uniqueSeats,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
