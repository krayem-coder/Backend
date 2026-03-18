const Reservation = require("../models/Reservate");
exports.create = async (req, res) => {
    const reservation = await Reservation.create(req.body);
    res.status(201).json(reservation); // 201 Created    
};
exports.getAll = async (req, res) => {
    const reservations = await Reservation.find().populate("user").populate("table");
    res.json(reservations);
};