const mongoose = require('mongoose');
const Model = mongoose.model('trips');

// GET /api/trips
const tripsList = async (req, res) => {
    try {
        const trips = await Model.find().exec();

        res
            .status(200)
            .json(trips);
    } catch (err) {
        res
            .status(500)
            .json(err);
    }
};

// GET /api/trips/:tripCode
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Model.findOne({
            code: req.params.tripCode
        }).exec();

        if (!trip) {
            return res
                .status(404)
                .json({
                    message: "Trip not found"
                });
        }

        res
            .status(200)
            .json(trip);

    } catch (err) {
        res
            .status(500)
            .json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};