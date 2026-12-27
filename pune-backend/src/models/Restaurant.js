const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: String,
  locality: String,
  rating: Number,
  votes: Number,
  cuisines: String,
  costForTwo: Number,
  phone: String,
  webLink: String
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
