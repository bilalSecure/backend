const express = require("express");

const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const requestRoutes = require("./routes/RequestRoutes");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
// connecting to our mongodb
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });

app.use("/", requestRoutes);
// Make sure you have this route set up
app.post('/request', (req, res) => {
  const { name, email, password } = req.body;
  // Your registration logic here
});

app.listen(PORT, () => {
  console.log(`My server is running on port ${PORT}`);
});

// http://localhost:3000/
// http://localhost:3000/greet?name=Blessing
// http://localhost:3000/user/767
