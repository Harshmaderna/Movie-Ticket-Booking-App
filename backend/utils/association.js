import Booking from "../model/showBookModel.js";
import Show from "../model/showModel.js";


Show.hasMany(Booking,{ foreignKey: "showId" })
Booking.belongsTo(Show, { foreignKey: "showId" })