const mongoose = require("mongoose");

// 👇 File load hone ka log
console.log("DB connection file loaded");

const connectDB = async () => {
  try {
    console.log("Trying to connect MongoDB..."); 

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log("MongoDB Error:", err);
  }
};

module.exports = connectDB;
