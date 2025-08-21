const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  age: Number,
  address: String,
  phone: String
});

module.exports = mongoose.model("Profile", ProfileSchema);
