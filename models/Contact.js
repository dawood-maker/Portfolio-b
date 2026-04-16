const mongoose = require("mongoose");

//  Schema create hone ka log
console.log("Contact schema file loaded");

const contactSchema = new mongoose.Schema({
  username: String,
  Email: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});


console.log("Contact schema defined:", contactSchema);

module.exports = mongoose.model("Contact", contactSchema);
