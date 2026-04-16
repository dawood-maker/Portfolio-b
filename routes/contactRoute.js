const express = require("express");
const router = express.Router();
const { sendContactMessage } = require("../controllers/contactController");

//  Route hit hote hi log show hoga
console.log("Contact route loaded");

router.post("/contact", (req, res, next) => {
  //  request aate hi log
  console.log("POST /contact hit hua");
  console.log("Request body:", req.body);

  // original controller call
  sendContactMessage(req, res, next);
});

module.exports = router;
