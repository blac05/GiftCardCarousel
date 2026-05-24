const mongoose = require("mongoose");

const GiftCardSchema = new mongoose.Schema({
  brand: String,
  image: String,
  price: Number
});

module.exports = mongoose.model(
  "GiftCard",
  GiftCardSchema
);