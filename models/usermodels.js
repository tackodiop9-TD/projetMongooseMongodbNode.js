const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, min: 0 },
  favoriteFoods: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);