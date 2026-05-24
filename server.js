const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const paymentRoutes =
    require("./routes/payment.routes");


app.use(cors());
app.use(express.json());
app.use(
    "/api/payments",
    paymentRoutes
);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"));

app.get("/", (req, res) => {
  res.send("Gift Card API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});