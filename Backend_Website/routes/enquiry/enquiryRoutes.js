const express = require("express");
const router = express.Router();

const enquiryController = require("./enquiryController");

router.post("/", enquiryController.createEnquiry);

module.exports = router;