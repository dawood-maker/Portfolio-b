const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const contactRoute = require("./routes/contactRoute");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database
connectDB();

// Routes
app.use("/", contactRoute);

app.listen(5000, () => console.log("Server running on port 5000"));