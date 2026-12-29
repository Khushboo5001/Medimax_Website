const express = require("express")
const router = express.Router()
const enquiryController = require("./enquiryController")

router.get("/", enquiryController.createEnquiry)

module.exports = router