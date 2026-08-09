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
          message: 'Trip not found'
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

// POST /api/trips
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = await Model.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    res
      .status(201)
      .json(newTrip);

  } catch (err) {
    res
      .status(400)
      .json(err);
  }
};

// PUT /api/trips/:tripCode
const tripsUpdateTrip = async (req, res) => {
  try {
    const trip = await Model
      .findOneAndUpdate(
        { code: req.params.tripCode },
        {
          code: req.body.code,
          name: req.body.name,
          length: req.body.length,
          start: req.body.start,
          resort: req.body.resort,
          perPerson: req.body.perPerson,
          image: req.body.image,
          description: req.body.description
        },
        { new: true }
      )
      .exec();

    if (!trip) {
      return res
        .status(404)
        .json({
          message: 'Trip not found'
        });
    }

    res
      .status(200)
      .json(trip);

  } catch (err) {
    res
      .status(400)
      .json(err);
  }
};

// DELETE /api/trips/:tripCode
const tripsDeleteTrip = async (req, res) => {
  try {
    const trip = await Model
      .findOneAndDelete({
        code: req.params.tripCode
      })
      .exec();

    if (!trip) {
      return res
        .status(404)
        .json({
          message: 'Trip not found'
        });
    }

    res
      .status(200)
      .json({
        message: 'Trip deleted successfully',
        trip: trip
      });

  } catch (err) {
    res
      .status(500)
      .json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};